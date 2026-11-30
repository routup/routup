import { describe, expect, it } from 'vitest';
import {
    App,
    AppError,
    AppEvent,
    defineCoreHandler,
    defineErrorHandler,
    isError,
} from '../../../src';
import { createTestRequest } from '../../helpers';

type Observed = {
    before: AppError | undefined,
    after: AppError | undefined,
    response: Response | undefined,
};

/**
 * Middleware that records `event.error` before and after it called
 * `event.next()`.
 */
function observe(observed: Observed[]) {
    return defineCoreHandler(async (event) => {
        const entry: Observed = {
            before: event.error, 
            after: undefined, 
            response: undefined, 
        };

        observed.push(entry);

        entry.response = await event.next();
        entry.after = event.error;

        return entry.response;
    });
}

describe('event.error', () => {
    it('should name the error the fallback reports when no error handler answers', async () => {
        const observed: Observed[] = [];
        const app = new App();

        app.use(observe(observed));
        app.get('/', defineCoreHandler(() => {
            throw new Error('boom');
        }));

        const response = await app.fetch(createTestRequest('/'));

        expect(response.status).toBe(500);
        expect(observed).toHaveLength(1);
        expect(observed[0]!.before).toBeUndefined();
        expect(observed[0]!.response).toBeUndefined();
        expect(isError(observed[0]!.after)).toBe(true);
        expect(observed[0]!.after!.message).toBe('boom');
    });

    it('should carry the status of a thrown AppError', async () => {
        const observed: Observed[] = [];
        const app = new App();

        app.use(observe(observed));
        app.get('/', defineCoreHandler(() => {
            throw new AppError({ status: 403, message: 'nope' });
        }));

        const response = await app.fetch(createTestRequest('/'));

        expect(response.status).toBe(403);
        expect(observed[0]!.after!.status).toBe(403);
    });

    it('should hold an error passed to event.next(error)', async () => {
        const observed: Observed[] = [];
        const app = new App();

        app.use(observe(observed));
        app.use(defineCoreHandler((event) => event.next(new Error('forwarded'))));

        const response = await app.fetch(createTestRequest('/'));

        expect(response.status).toBe(500);
        expect(observed[0]!.after!.message).toBe('forwarded');
    });

    it('should be undefined when an error handler answered', async () => {
        const observed: Observed[] = [];
        const app = new App();

        app.use(observe(observed));
        app.get('/', defineCoreHandler(() => {
            throw new Error('boom');
        }));
        app.use(defineErrorHandler(() => 'handled'));

        const response = await app.fetch(createTestRequest('/'));

        expect(await response.text()).toBe('handled');
        expect(observed[0]!.response).toBeDefined();
        expect(observed[0]!.after).toBeUndefined();
    });

    it('should stay set when a core middleware answers after a downstream failure', async () => {
        const observed: Observed[] = [];
        const app = new App();

        app.use(observe(observed));
        app.use(defineCoreHandler(async (event) => {
            const response = await event.next();

            return response ?? new Response('unavailable', { status: 503 });
        }));
        app.get('/', defineCoreHandler(() => {
            throw new AppError({ status: 418, message: 'teapot' });
        }));

        const response = await app.fetch(createTestRequest('/'));

        expect(response.status).toBe(503);
        expect(observed[0]!.response!.status).toBe(503);
        expect(observed[0]!.after!.status).toBe(418);
    });

    it('should name the error an error handler threw', async () => {
        const observed: Observed[] = [];
        const app = new App();

        app.use(observe(observed));
        app.get('/', defineCoreHandler(() => {
            throw new Error('first');
        }));
        app.use(defineErrorHandler(() => {
            throw new Error('second');
        }));

        const response = await app.fetch(createTestRequest('/'));

        expect(response.status).toBe(500);
        expect(observed[0]!.after!.message).toBe('second');
    });

    it('should be undefined when nothing matched (404)', async () => {
        const observed: Observed[] = [];
        const app = new App();

        app.use(observe(observed));
        app.get('/', defineCoreHandler(() => 'ok'));

        const response = await app.fetch(createTestRequest('/nope'));

        expect(response.status).toBe(404);
        expect(observed[0]!.response).toBeUndefined();
        expect(observed[0]!.after).toBeUndefined();
    });

    it('should be the pending error inside an error handler', async () => {
        const app = new App();
        let seen: [AppError | undefined, AppError] | undefined;

        app.get('/', defineCoreHandler(() => {
            throw new Error('boom');
        }));
        app.use(defineErrorHandler((error, event) => {
            seen = [event.error, error];

            return null;
        }));

        await app.fetch(createTestRequest('/'));

        expect(seen![0]).toBe(seen![1]);
    });

    it('should be undefined on an event built without the accessor', () => {
        const event = new AppEvent({
            request: createTestRequest('/'),
            params: {},
            path: '/',
            method: 'GET',
            mountPath: '/',
            headers: new Headers(),
            response: { status: 200, headers: new Headers() },
            store: {},
            signal: new AbortController().signal,
            appOptions: {},
            next: async () => undefined,
        });

        expect(event.error).toBeUndefined();
    });
});
