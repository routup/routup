# Architecture

## Core Concepts

Routup's architecture centers on a **dispatch pipeline** that processes HTTP requests through the handlers matched by a pluggable router. It uses **srvx** as the universal HTTP server layer, providing a consistent `ServerRequest` interface across all runtimes.

### Request Flow

```text
HTTP Request → srvx → ServerRequest (AppRequest) → App.fetch() → IRouter.lookup() → walkMatches() → Handler.dispatch() → Response
```

1. **srvx** receives the raw HTTP request and normalizes it into a `ServerRequest`
2. **`App.fetch()`**, the only entry point, creates the request-scoped `PipelineState` (internal, `src/app/pipeline/state/`) and asks the active `IRouter` for the matches of the path and method
3. It applies the global timeout around the walk
4. **`walkMatches()`** (internal, `src/app/pipeline/`) walks the matches in order; matched **Handlers** run, returning response values or calling `event.next()`
5. Return values are converted to a Web `Response` via `toResponse()`
6. With no response, `App.fetch()` builds a fallback: the pending error's status (default 500), or 404. The body is JSON when the request accepts JSON, plain text otherwise

### Pipeline Rules

- CORE handlers run only while no error is pending; ERROR handlers run only while one is.
- `AppEvent.next()` is the only guard of the continuation: the first call starts the walk of the matches after the handler and caches its promise. The walk reads `event.nextCalled`; a handler that consumed its continuation and produced no response ends the walk, a handler that throws lets it move on to later ERROR handlers only (#946). Do not add a second guard in the walk or the state.
- The match list is captured once per request. `IAppEvent.path` is a snapshot on the handler's event, so middleware cannot rewrite the path before `event.next()` (see #913).
- An `OPTIONS` request that no handler answers gets a synthesized `Allow` response, built from the methods of the matched routes.

## Entry Files Pattern

The bare `routup` import works on every runtime through the conditions of `exports["."]` in `package.json`:

```typescript
import { App, defineCoreHandler, serve } from 'routup';

const app = new App();
app.get('/', defineCoreHandler((event) => 'Hello'));
serve(app);
```

A runtime takes the first condition it matches, and `node` is listed first, which Bun and Deno match too. Docs therefore say the bare import "works on every runtime", never that it resolves to a runtime's own entry; `docs/src/guide/runtime-environments.md` owns that wording and the entry table. `routup/node`, `routup/bun`, `routup/deno`, `routup/cloudflare`, `routup/generic` and `routup/service-worker` select an entry explicitly.

Each entry file (`src/_entries/*.ts`) bundles:
- All core exports (App, handlers, helpers, etc.)
- Runtime-specific `serve()` function from srvx
- `toNodeHandler()` where applicable (Node.js entry)

## Handler System

Two handler types, both supporting shorthand and verbose syntax:

```typescript
// Core handler — shorthand (return-based response)
defineCoreHandler((event) => {
    return 'Hello';
});

// Core handler — verbose (with path and method)
defineCoreHandler({
    path: '/users/:id',
    method: 'GET',
    fn: (event) => {
        return { id: event.params.id };
    }
});

// Error handler
defineErrorHandler((error, event) => {
    return { error: error.message };
});
```

Handlers are distinguished by their `type` property (`HandlerType.CORE` or `HandlerType.ERROR`), set by the `defineCoreHandler()` and `defineErrorHandler()` factories. `fromNodeHandler()`, `fromNodeMiddleware()` and `fromWebHandler()` adapt foreign handlers.

### Response Model

Handlers return values directly instead of calling `send()`. The `toResponse()` function converts return values to a Web `Response`:

- **string** → `Response` with `text/plain` content type
- **object/array/number/boolean** → JSON `Response`
- **ArrayBuffer/Uint8Array** → binary `Response` with `application/octet-stream`
- **ReadableStream** → streamed `Response`
- **Generator / async iterable** → streamed `Response` (first chunk awaited, so a throw before the first `yield` is a normal error; no default `Content-Type`); any object or function with a callable `Symbol.asyncIterator`, or `Symbol.iterator` plus `next()`, streams (`isStreamableIterable`); arrays, `Set`, `Map` stay JSON
- **Blob** → `Response` with blob's content type
- **Response** → passed through as-is
- **null** → empty `Response` (status from `event.response`)

A response built by `toResponse()` or an App fallback is a snapshot: copy `event.response.headers` and binary bodies into srvx's `FastResponse` (built only via `createFastResponse()`), which on Node.js holds its init by reference until the socket write and does not validate it, so an init the platform `Response` rejects (status outside 200..599, a body with 204/205/304) must still throw there. Rejected: passing the accumulator or the handler's buffer directly, which lets code running after `event.next()` rewrite a finished response (#993).

### Returning `undefined`

`undefined` is **not** treated as an implicit pass-through. A handler that returns `undefined` is making a contract: it must have either called `event.next()` (forwarding the downstream result) or it must intend `event.next()` to be invoked later from an async callback.

- **`undefined` after `event.next()` was called** → the captured downstream result becomes the response (so `event.next()` and `return event.next()` are equivalent).
- **`undefined` before `event.next()` is called** → the handler is considered unresolved. The pipeline waits until either `event.next()` is invoked (e.g. from a `setTimeout` or other async callback) or `event.signal` aborts. A global or per-handler `timeout` surfaces as a `408 Request Timeout`. With no timeout configured and no eventual `event.next()` call, the request hangs by design — bugs become loud (deadlock) rather than silent (404 / wrong body).

### Middleware and `event.next()`

Middleware handlers call `event.next()` to continue the pipeline (onion model). Always `return` (or `await` and re-return) the result so the response propagates:

```typescript
defineCoreHandler(async (event) => {
    // Before
    const response = await event.next();
    // After
    return response;
});
```

A side-effect middleware that just forwards downstream:

```typescript
defineCoreHandler((event) => {
    event.response.headers.set('x-trace', '...');
    return event.next();
});
```

`event.next(error)` forwards an error instead. Calling `next()` more than once returns the same cached result.

## AppEvent

The `AppEvent` (implementing `IAppEvent`) is the central object passed to every handler:

| Property | Type | Description |
|----------|------|-------------|
| `request` | `AppRequest` | The srvx-normalized request object |
| `params` | `Record<string, string \| undefined>` | Route parameters extracted from path |
| `path` | `string` | Request path (the full pathname, also inside a mounted App) |
| `method` | `MethodNameLike` | HTTP method |
| `mountPath` | `string` | Concrete path prefix the running handler's route consumed (per handler) |
| `route` | `AppEventRoute \| undefined` | Last method-bound route dispatched (`path`, `pathPrefix`, `method`), request-wide; `pathPrefix` is stored on `Route` at registration and composed in `flatten()` |
| `error` | `AppError \| undefined` | Pending error no error handler answered, request-wide; read after `await event.next()` (#1008) |
| `headers` | `Headers` | Request headers |
| `searchParams` | `URLSearchParams` | Query string parameters |
| `response` | `AppResponse` | Response accumulator for status and headers |
| `store` | `Record<string \| symbol, unknown>` | Per-request state store for caching and plugin state |
| `appOptions` | `Readonly<AppOptions>` | Options of the App running the handler |
| `signal` | `AbortSignal` | Abort signal for cooperative cancellation (aborted on timeout) |
| `next(error?)` | `Promise<Response \| undefined>` | Continue with the next handler |
| `nextCalled` | `boolean` | Whether `next()` has been invoked |
| `nextResult` | `Promise<Response \| undefined> \| undefined` | The captured downstream result |

## App.fetch()

The `App` exposes a `fetch()` method as its public entry point, compatible with the Web Fetch API signature:

```typescript
const app = new App();
const response: Response = await app.fetch(request);
```

This is what srvx calls internally when routing requests.

## Routers

`App` delegates route lookup to an `IRouter`: `LinearRouter` (default), `TrieRouter`, or `SmartRouter`. Pass one with `new App({ router })` or `app.setRouter(router)`. Each router owns its lookup cache: `new TrieRouter({ cache: new LruCache() })`. Routers do not cache by default.

## App Nesting

Apps can be mounted for modular route organization:

```typescript
const api = new App();
api.get('/users', handler);

const app = new App();
app.use('/api', api);  // /api/users
```

Mounting **flattens**: `app.use()` copies the child's routes and plugin registry into the parent's router at call time and does not retain the child. Routes added to the child after mounting do not reach the parent.

## Handler Lifecycle Callbacks

Per-handler instrumentation lives on the handler options; there is no App-level hook surface.

```typescript
defineCoreHandler({
    onBefore: (event) => { /* before fn */ },
    onAfter: (event, response) => { /* after the response is built */ },
    onError: (error, event) => { /* fn failed */ },
    fn: () => 'ok',
});
```

## Plugin System

Plugins encapsulate reusable functionality. A plugin has a `name`, an `install(app)` function, and optionally a semver `version` and `singleton` opt-in. By default the same plugin may be installed repeatedly and each install stacks.

```typescript
const myPlugin = {
    name: 'my-plugin',
    install(app: IApp) {
        app.use(defineCoreHandler(async (event) => {
            // plugin logic
            return event.next();
        }));
    }
};

app.use(myPlugin);
```

## Request/Response Helpers

Helpers are standalone, tree-shakeable functions:

```typescript
// Request helpers
getRequestHeader(event, name)            // single header
getRequestHostName(event)                // hostname
getRequestIP(event)                      // client IP (proxy-aware)

// Response helpers
event.response.headers.set(k, v)         // set header on response accumulator
event.response.status = code             // set status code
appendResponseHeader(event, name, value) // append to existing header
setResponseCacheHeaders(event, options)  // set cache headers
```

This design keeps the core lightweight — unused helpers are tree-shaken from the final bundle.

## Timeout

Routup supports two levels of timeout, both returning `408 Request Timeout`:

### Global timeout (`timeout`)

Applied in `App.fetch()` around the entire dispatch pipeline. Uses `AbortController` internally — when the timeout fires, `event.signal` is aborted for cooperative cancellation.

```typescript
const app = new App({ options: { timeout: 5000 } }); // 5s for entire request
```

### Per-handler timeout (`handlerTimeout`)

Applied in `Handler.dispatch()` around each handler's `fn()` execution. Handlers can override this default via their own `timeout` option. When the per-handler timeout fires, a handler-scoped `AbortController` is aborted so that `event.signal` inside the handler reflects the timeout — enabling cooperative cancellation for signal-aware APIs.

```typescript
const app = new App({
    options: {
        handlerTimeout: 2000,              // default: 2s per handler
        handlerTimeoutOverridable: false,  // handlers can only narrow, not extend
    },
});

// This handler gets a shorter timeout (1s)
app.get('/fast', defineCoreHandler({
    timeout: 1000,
    fn: (event) => fetchFastData(),
}));

// With handlerTimeoutOverridable: true, handlers can extend beyond the default
```

The child signal is linked to the parent signal (from the global timeout or request lifecycle), so a parent abort propagates to the handler. After handler execution, the parent→child listener is cleaned up; for a streamed iterable response the timer bounds only the first chunk and the listener stays until the stream completes, errors or is cancelled, so the source still sees the client going away (PR #1011). Rejected: releasing in `dispatch`'s `finally` for every response, which cuts a generator off from the request signal after its first chunk.

### Cooperative cancellation

Both timeout levels abort `event.signal` when the deadline fires. Handlers can use `event.signal` for cooperative cancellation with signal-aware APIs:

```typescript
defineCoreHandler(async (event) => {
    const data = await fetch('https://api.example.com', { signal: event.signal });
    return data.json();
});
```

## Error Handling

Errors thrown in handlers are caught by the pipeline and routed to error handlers:

```typescript
// AppError with HTTP semantics
throw new AppError({ status: 404, message: 'Not Found' });
```

`AppError` extends `@ebec/http`'s `HTTPError`; `createError()` normalizes any thrown value into one. Unhandled errors become the fallback response described under Request Flow.
