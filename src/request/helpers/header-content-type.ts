import { HeaderName } from '../../constants.ts';
import { AppError } from '../../error/index.ts';
import { getMimeType } from '../../utils/index.ts';
import type { IAppEvent } from '../../event/index.ts';
import { hasRequestBody } from './body.ts';
import { getRequestHeader } from './header.ts';

// RFC 9110 token
const TOKEN = /^[!#$%&'*+.^_`|~0-9a-z-]+$/;

function normalizeMediaType(input: string) : string {
    return input.split(';')[0]!.trim().toLowerCase();
}

function isMediaType(input: string) : boolean {
    const parts = input.split('/');

    return parts.length === 2 && TOKEN.test(parts[0]!) && TOKEN.test(parts[1]!);
}

// both sides normalized, `actual` a valid media type
function matchNormalizedMediaType(actual: string, pattern: string) : boolean {
    if (actual === pattern) {
        return true;
    }

    const [actualType, actualSubtype] = actual.split('/') as [string, string];
    const patternParts = pattern.split('/');
    const [patternType, patternSubtype] = patternParts;

    if (patternParts.length !== 2 || !patternSubtype || patternType !== actualType) {
        return false;
    }

    if (patternSubtype === '*') {
        return true;
    }

    if (patternSubtype.startsWith('*+')) {
        const suffix = patternSubtype.slice(1);

        return actualSubtype.length > suffix.length && actualSubtype.endsWith(suffix);
    }

    return false;
}

/**
 * Whether a media type (e.g. a raw Content-Type header value) matches a pattern:
 * a media type, `type/*` or `type/*+suffix`. Parameters are ignored and
 * matching is case-insensitive. A malformed media type never matches.
 */
export function matchMediaType(mediaType: string, pattern: string) : boolean {
    const actual = normalizeMediaType(mediaType);

    return isMediaType(actual) && matchNormalizedMediaType(actual, normalizeMediaType(pattern));
}

/**
 * Whether the request Content-Type matches the given type: a media type,
 * a pattern (see matchMediaType()) or an extension such as `json`.
 * Returns `true` when the header is missing.
 */
export function matchRequestContentType(event: IAppEvent, contentType: string) : boolean {
    const header = getRequestHeader(event, HeaderName.CONTENT_TYPE);

    if (!header) {
        return true;
    }

    const expected = getMimeType(contentType);

    return !!expected && matchMediaType(header, expected);
}

export type AssertRequestContentTypeOptions = {
    /**
     * Skip a request without a body (see hasRequestBody()) and return `undefined`.
     */
    optional?: boolean,
};

/**
 * Assert that the request Content-Type is one of the given types.
 * Returns the request media type (lowercased, without parameters).
 *
 * Throws 415 for a missing header or an unlisted type, 400 for a malformed header.
 */
export function assertRequestContentType(
    event: IAppEvent,
    types: string | string[],
    options?: AssertRequestContentTypeOptions & { optional?: false },
) : string;
export function assertRequestContentType(
    event: IAppEvent,
    types: string | string[],
    options: AssertRequestContentTypeOptions,
) : string | undefined;
export function assertRequestContentType(
    event: IAppEvent,
    types: string | string[],
    options: AssertRequestContentTypeOptions = {},
) : string | undefined {
    if (options.optional && !hasRequestBody(event)) {
        return undefined;
    }

    const header = getRequestHeader(event, HeaderName.CONTENT_TYPE);

    if (!header) {
        throw new AppError({ status: 415, message: 'The Content-Type header is missing.' });
    }

    const mediaType = normalizeMediaType(header);

    if (!isMediaType(mediaType)) {
        throw new AppError({ status: 400, message: 'The Content-Type header is malformed.' });
    }

    const expected = (Array.isArray(types) ? types : [types]).map(normalizeMediaType);

    const unmatched = expected.every((type) => !matchNormalizedMediaType(mediaType, type));

    if (unmatched) {
        throw new AppError({
            status: 415,
            message: `Unsupported Content-Type. Expected: ${expected.join(', ')}.`,
        });
    }

    return mediaType;
}
