import { describe, expect, it } from 'vitest';
import { hasRequestBody } from '../../../src';
import { createTestEvent } from '../../helpers';

function run(options: RequestInit) {
    return hasRequestBody(createTestEvent('/', { method: 'POST', ...options }));
}

describe('hasRequestBody', () => {
    it('should be false without a body stream', () => {
        expect(hasRequestBody(createTestEvent('/'))).toBe(false);
        expect(run({ headers: { 'content-type': 'application/json' } })).toBe(false);
    });

    it('should be true with a transfer-encoding header', () => {
        expect(run({ body: 'x', headers: { 'transfer-encoding': 'chunked' } })).toBe(true);
    });

    it('should be false for a content-length of zero', () => {
        expect(run({ body: '', headers: { 'content-length': '0', 'content-type': 'application/json' } })).toBe(false);
    });

    it('should be true for a positive content-length', () => {
        expect(run({ body: 'xyz', headers: { 'content-length': '3' } })).toBe(true);
    });

    it('should be true for an invalid content-length', () => {
        expect(run({ body: 'xyz', headers: { 'content-length': 'abc' } })).toBe(true);
        expect(run({ body: 'xyz', headers: { 'content-length': '3, 3' } })).toBe(true);
    });

    it('should treat an empty framing header as present', () => {
        const stream = (headers: Record<string, string>) => hasRequestBody(createTestEvent('/', {
            method: 'POST',
            body: new ReadableStream(),
            duplex: 'half',
            headers,
        } as RequestInit));

        expect(stream({ 'content-length': '' })).toBe(true);
        expect(stream({ 'transfer-encoding': '' })).toBe(true);
    });

    it('should decide by content-type without framing headers', () => {
        expect(run({ body: 'xyz', headers: { 'content-type': 'text/plain' } })).toBe(true);

        const stream = new ReadableStream();
        const event = createTestEvent('/', {
            method: 'POST',
            body: stream,
            duplex: 'half',
        } as RequestInit);

        expect(hasRequestBody(event)).toBe(false);
    });

    it('should treat an empty content-type without framing headers as a body', () => {
        const event = createTestEvent('/', {
            method: 'POST',
            body: new ReadableStream(),
            duplex: 'half',
            headers: { 'content-type': '' },
        } as RequestInit);

        expect(event.headers.has('content-type')).toBe(true);
        expect(hasRequestBody(event)).toBe(true);
    });
});
