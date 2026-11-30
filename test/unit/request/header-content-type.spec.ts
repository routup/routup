import {
    describe,
    expect,
    expectTypeOf,
    it,
} from 'vitest';
import {
    App,
    AppError,
    assertRequestContentType,
    defineCoreHandler,
    matchMediaType,
    matchRequestContentType,
} from '../../../src';
import { createTestEvent, createTestRequest } from '../../helpers';

function run(contentType: string | undefined, types: string | string[]) {
    const event = createTestEvent('/', {
        method: 'POST',
        headers: contentType === undefined ? {} : { 'content-type': contentType },
    });

    return () => assertRequestContentType(event, types);
}

function statusOf(fn: () => unknown) {
    try {
        fn();
    } catch (e) {
        expect(e).toBeInstanceOf(AppError);

        return (e as AppError).status;
    }

    return undefined;
}

describe('assertRequestContentType', () => {
    it('should return the lowercased media type without parameters', () => {
        expect(run('Application/JSON; charset=utf-8', 'application/json')()).toBe('application/json');
    });

    it('should throw 415 for a missing header', () => {
        expect(statusOf(run(undefined, 'application/json'))).toBe(415);
    });

    it('should throw 400 for malformed values', () => {
        expect(statusOf(run('json', 'application/json'))).toBe(400);
        expect(statusOf(run('/json', 'application/json'))).toBe(400);
        expect(statusOf(run('application/', 'application/json'))).toBe(400);
    });

    it('should throw 415 naming the expected types when not listed', () => {
        const fn = run('text/plain', ['application/json', 'text/html']);

        expect(statusOf(fn)).toBe(415);
        expect(() => fn()).toThrow(/application\/json.*text\/html/);
    });

    it('should strip parameters on the expected side', () => {
        expect(run('application/json', 'application/json; charset=utf-8')()).toBe('application/json');
    });

    it('should match case-insensitively on the expected side', () => {
        expect(run('application/json', 'Application/JSON')()).toBe('application/json');
    });

    it('should support type wildcards', () => {
        expect(run('image/png', 'image/*')()).toBe('image/png');
        expect(statusOf(run('text/png', 'image/*'))).toBe(415);
    });

    it('should support +suffix patterns', () => {
        expect(run('application/vnd.api+json', 'application/*+json')()).toBe('application/vnd.api+json');
        expect(statusOf(run('application/vnd.api+xml', 'application/*+json'))).toBe(415);
    });

    it('should not match plain application/json with a +json pattern', () => {
        expect(statusOf(run('application/json', 'application/*+json'))).toBe(415);
    });

    it('should support a wildcard inside an array of types', () => {
        expect(run('image/png', ['application/json', 'image/*'])()).toBe('image/png');
        expect(statusOf(run('text/plain', ['application/json', 'image/*']))).toBe(415);
    });

    it('should accept any of an array of types', () => {
        expect(run('text/html', ['application/json', 'text/html'])()).toBe('text/html');
    });

    it('should answer 415 through app.fetch()', async () => {
        const app = new App();

        app.post('/', defineCoreHandler((event) => assertRequestContentType(event, 'application/json')));

        const bad = await app.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'text/plain' },
        }));

        expect(bad.status).toBe(415);

        const ok = await app.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json; charset=utf-8' },
        }));

        expect(ok.status).toBe(200);
        expect(await ok.text()).toBe('application/json');
    });

    it('should reject media types with invalid token characters', () => {
        expect(statusOf(run('image/png garbage', 'image/png'))).toBe(400);
        expect(statusOf(run('image/png garbage', 'image/*'))).toBe(400);
        expect(statusOf(run('text/ plain', 'text/plain'))).toBe(400);
        expect(run('text/plain;charset=utf-8', 'text/plain')()).toBe('text/plain');
    });
});

describe('assertRequestContentType with { optional: true }', () => {
    it('should return undefined for a request without a body', () => {
        const event = createTestEvent('/', { method: 'POST' });

        expect(assertRequestContentType(event, 'application/json', { optional: true })).toBeUndefined();
    });

    it('should still assert a request with a body', () => {
        const event = createTestEvent('/', {
            method: 'POST',
            body: 'x',
            headers: { 'content-type': 'text/plain' },
        });

        expect(statusOf(() => assertRequestContentType(event, 'application/json', { optional: true }))).toBe(415);
    });

    it('should throw 415 for a body without a content-type', () => {
        // a stream body, since a string body makes Request add a text/plain content-type
        const event = createTestEvent('/', {
            method: 'POST',
            body: new ReadableStream(),
            duplex: 'half',
            headers: { 'content-length': '1' },
        } as RequestInit);

        expect(event.headers.get('content-type')).toBeNull();
        expect(() => assertRequestContentType(event, 'application/json', { optional: true }))
            .toThrow('The Content-Type header is missing.');
    });

    it('should throw 415 for an empty content-type without framing headers', () => {
        const event = createTestEvent('/', {
            method: 'POST',
            body: new ReadableStream(),
            duplex: 'half',
            headers: { 'content-type': '' },
        } as RequestInit);

        expect(() => assertRequestContentType(event, 'application/json', { optional: true }))
            .toThrow('The Content-Type header is missing.');
    });

    it('should return string | undefined only with the option', () => {
        const event = createTestEvent('/', { method: 'POST' });

        expectTypeOf(() => assertRequestContentType(event, 'text/plain')).returns.toEqualTypeOf<string>();
        expectTypeOf(() => assertRequestContentType(event, 'text/plain', { optional: true }))
            .returns.toEqualTypeOf<string | undefined>();
        expectTypeOf(() => assertRequestContentType(event, 'text/plain', { optional: false }))
            .returns.toEqualTypeOf<string>();
    });

    it('should throw 415 for a request without a body when not optional', () => {
        const event = createTestEvent('/', { method: 'POST' });

        expect(statusOf(() => assertRequestContentType(event, 'application/json'))).toBe(415);
    });
});

describe('matchRequestContentType', () => {
    function match(contentType: string | undefined, type: string) {
        const event = createTestEvent('/', {
            method: 'POST',
            headers: contentType === undefined ? {} : { 'content-type': contentType },
        });

        return matchRequestContentType(event, type);
    }

    it('should match without a content-type header', () => {
        expect(match(undefined, 'application/json')).toBe(true);
    });

    it('should resolve an extension', () => {
        expect(match('application/json; charset=utf-8', 'json')).toBe(true);
        expect(match('text/plain', 'json')).toBe(false);
    });

    it('should match type wildcards', () => {
        expect(match('text/csv', 'text/*')).toBe(true);
        expect(match('application/csv', 'text/*')).toBe(false);
    });

    it('should match +suffix patterns', () => {
        expect(match('Application/Vnd.Api+JSON', 'application/*+json')).toBe(true);
        expect(match('application/json', 'application/*+json')).toBe(false);
    });

    it('should not match a malformed header', () => {
        expect(match('application', 'application/*')).toBe(false);
        expect(match('json', 'application/*+json')).toBe(false);
    });
});

describe('matchMediaType', () => {
    it('should match exactly, ignoring case and parameters', () => {
        expect(matchMediaType('Application/JSON; charset=utf-8', 'application/json')).toBe(true);
        expect(matchMediaType('application/json', 'Application/JSON; charset=utf-8')).toBe(true);
        expect(matchMediaType('application/json', 'text/json')).toBe(false);
    });

    it('should match type wildcards', () => {
        expect(matchMediaType('text/csv', 'text/*')).toBe(true);
        expect(matchMediaType('image/png', 'text/*')).toBe(false);
    });

    it('should match +suffix patterns', () => {
        expect(matchMediaType('application/problem+json', 'application/*+json')).toBe(true);
        expect(matchMediaType('application/json', 'application/*+json')).toBe(false);
        expect(matchMediaType('application/problem+xml', 'application/*+json')).toBe(false);
        expect(matchMediaType('application/+json', 'application/*+json')).toBe(false);
    });

    it('should not match a malformed media type', () => {
        expect(matchMediaType('application', 'application/*')).toBe(false);
        expect(matchMediaType('application/', 'application/*')).toBe(false);
        expect(matchMediaType('text/ plain', 'text/*')).toBe(false);
        expect(matchMediaType('', 'text/*')).toBe(false);
    });

    it('should not match a pattern that is not a media type', () => {
        expect(matchMediaType('application/json', 'json')).toBe(false);
        expect(matchMediaType('application/json', '*/*')).toBe(false);
        expect(matchMediaType('text/plain', 'text/*/junk')).toBe(false);
        expect(matchMediaType('text/plain', 'text/plain/junk')).toBe(false);
    });
});
