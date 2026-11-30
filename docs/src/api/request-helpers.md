# Request Helpers

All request helpers take an `IAppEvent` as the first argument, except `matchMediaType`, which works on a plain media type string.

## Headers & Content Negotiation

### `getRequestHeader`

Get a single request header by name.

```typescript
declare function getRequestHeader(
    event: IAppEvent,
    name: string,
): string | null;
```

```typescript
const auth = getRequestHeader(event, 'authorization');
```

### `hasRequestBody`

Check whether the request has a body, decided by the message framing ([RFC 9112, section 6.3](https://www.rfc-editor.org/rfc/rfc9112#section-6.3)) rather than by `request.body`: behind the Node.js listener every request except `GET` and `HEAD` has a body stream, even a `POST` sent without one.

- `request.body` is `null`: no body.
- A `Transfer-Encoding` header: a body.
- A `Content-Length` header: a body unless it is `0`. An invalid value counts as a body, so a validator still checks it.
- Neither header (a hand-built `Request`, HTTP/2, or an HTTP/1.1 request without a body): a body when a `Content-Type` header is sent, also an empty one. A body sent with none of the three headers counts as no body.

```typescript
declare function hasRequestBody(event: IAppEvent): boolean;
```

```typescript
if (hasRequestBody(event)) {
    assertRequestContentType(event, 'application/json');
}
```

### `matchMediaType`

Check whether a media type, such as a raw `Content-Type` header value, matches a pattern: a media type, `type/*` or `type/*+suffix`. Parameters are ignored on both sides and matching is case-insensitive. A malformed media type never matches. Use it where no `IAppEvent` is at hand, e.g. on a plain `Request`.

```typescript
declare function matchMediaType(
    mediaType: string,
    pattern: string,
): boolean;
```

```typescript
const type = request.headers.get('content-type') ?? '';

if (['application/json', 'application/*+json'].some((pattern) => matchMediaType(type, pattern))) {
    // handle JSON
}
```

### `matchRequestContentType`

Check whether the request's `Content-Type` matches the given type: a media type, a pattern by the rules of [`matchMediaType`](#matchmediatype), or an extension such as `'json'`. Parameters are ignored and matching is case-insensitive. Returns `true` when the header is missing.

```typescript
declare function matchRequestContentType(
    event: IAppEvent,
    type: string,
): boolean;
```

```typescript
if (matchRequestContentType(event, 'application/*+json')) {
    // handle a JSON-based type such as application/vnd.api+json
}
```

### `assertRequestContentType`

Assert that the request's `Content-Type` is one of the given types and return the request media type (lowercased, without parameters). Throws an `AppError` with status `415` when the header is missing or the type is not listed, and `400` when the header is malformed. Parameters are ignored on both sides, matching is case-insensitive, and `type/*` and `type/*+suffix` patterns are supported.

With `{ optional: true }`, a request without a body (see [`hasRequestBody`](#hasrequestbody)) passes and returns `undefined`.

```typescript
type AssertRequestContentTypeOptions = {
    optional?: boolean,
};

declare function assertRequestContentType(
    event: IAppEvent,
    types: string | string[],
    options?: AssertRequestContentTypeOptions,
): string; // string | undefined with { optional: true }
```

```typescript
const type = assertRequestContentType(event, ['application/json', 'application/*+json']);

// accept a bodiless request, assert the type of any other
const maybe = assertRequestContentType(event, 'application/json', { optional: true });
```

### `getRequestAcceptableContentTypes`

Return all content types the client accepts, from the `Accept` header.

```typescript
declare function getRequestAcceptableContentTypes(
    event: IAppEvent,
): string[];
```

### `getRequestAcceptableContentType`

Return the best matching content type from the `Accept` header, optionally filtered against a list of candidates.

```typescript
declare function getRequestAcceptableContentType(
    event: IAppEvent,
    input?: string | string[],
): string | undefined;
```

```typescript
const type = getRequestAcceptableContentType(event, [
    'application/json',
    'text/html',
]);
```

### `getRequestAcceptableCharsets`

Return all acceptable charsets from the `Accept-Charset` header.

```typescript
declare function getRequestAcceptableCharsets(
    event: IAppEvent,
): string[];
```

### `getRequestAcceptableCharset`

Return the best matching charset from the `Accept-Charset` header.

```typescript
declare function getRequestAcceptableCharset(
    event: IAppEvent,
    input: string | string[],
): string | undefined;
```

### `getRequestAcceptableEncodings`

Return all acceptable encodings from the `Accept-Encoding` header.

```typescript
declare function getRequestAcceptableEncodings(
    event: IAppEvent,
): string[];
```

### `getRequestAcceptableEncoding`

Return the best matching encoding from the `Accept-Encoding` header.

```typescript
declare function getRequestAcceptableEncoding(
    event: IAppEvent,
    input: string | string[],
): string | undefined;
```

### `getRequestAcceptableLanguages`

Return all acceptable languages from the `Accept-Language` header.

```typescript
declare function getRequestAcceptableLanguages(
    event: IAppEvent,
): string[];
```

### `getRequestAcceptableLanguage`

Return the best matching language from the `Accept-Language` header.

```typescript
declare function getRequestAcceptableLanguage(
    event: IAppEvent,
    input?: string | string[],
): string | undefined;
```

## Network

The options of these helpers (`RequestHostNameOptions`, `RequestIpOptions`, `RequestProtocolOptions`) have a `trustProxy` field that takes the values of the App's [`trustProxy`](/api/app#appoptions) option and replaces it for the call. `RequestProtocolOptions` also has `default`, the fallback protocol when the request URL cannot be parsed.

### `getRequestHostName`

Get the hostname from the request, respecting proxy headers when configured.

```typescript
declare function getRequestHostName(
    event: IAppEvent,
    options?: RequestHostNameOptions,
): string | undefined;
```

```typescript
const host = getRequestHostName(event, { trustProxy: true });
```

### `getRequestIP`

Get the client IP address. Uses the runtime-native value when available, falling back to `X-Forwarded-For` header inspection when `trustProxy` is enabled.

```typescript
declare function getRequestIP(
    event: IAppEvent,
    options?: RequestIpOptions,
): string | undefined;
```

```typescript
const ip = getRequestIP(event, { trustProxy: true });
```

### `getRequestProtocol`

Get the request protocol (`http` or `https`), respecting proxy headers when configured.

```typescript
declare function getRequestProtocol(
    event: IAppEvent,
    options?: RequestProtocolOptions,
): string;
```

```typescript
const proto = getRequestProtocol(event, { trustProxy: true });
```

## Cache

### `isRequestCacheable`

Check the `If-Modified-Since` header against a modification time. Returns `true` if the client's cached version is still valid.

```typescript
declare function isRequestCacheable(
    event: IAppEvent,
    modifiedTime: string | Date,
): boolean;
```

```typescript
if (isRequestCacheable(event, stats.mtime)) {
    return new Response(null, { status: 304 });
}
```

## Per-Request State

Use `event.store` directly to share data between handlers. There are no helper functions for this — it is a plain `Record<string | symbol, unknown>`:

```typescript
// Set a value
event.store.userId = 42;
event.store[Symbol.for('myPlugin:data')] = { role: 'admin' };

// Read a value
const userId = event.store.userId;

// Delete a value
delete event.store.userId;
```

Use symbol keys (e.g., `Symbol.for('routup:body')`) to avoid collisions between plugins.
