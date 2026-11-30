import { HeaderName } from '../../constants.ts';
import type { IAppEvent } from '../../event/index.ts';
import { getRequestHeader } from './header.ts';

/**
 * Whether the request has a body, decided by the message framing
 * (RFC 9112, section 6.3), not by `request.body` alone: behind the
 * Node.js listener every request except GET and HEAD has a body stream.
 *
 * An invalid Content-Length counts as a body, so a validator checks it
 * instead of letting it through. Without Transfer-Encoding and
 * Content-Length (a hand-built Request, HTTP/2, or an HTTP/1.1 request
 * without a body), a Content-Type header marks a body, also an empty one;
 * a body sent with none of the three headers counts as no body.
 */
export function hasRequestBody(event: IAppEvent) : boolean {
    if (event.request.body === null) {
        return false;
    }

    // presence, not truthiness: an empty value is an invalid one
    if (getRequestHeader(event, HeaderName.TRANSFER_ENCODING) !== null) {
        return true;
    }

    const contentLength = getRequestHeader(event, HeaderName.CONTENT_LENGTH);

    if (contentLength !== null) {
        return !(/^\d+$/.test(contentLength) && Number(contentLength) === 0);
    }

    return getRequestHeader(event, HeaderName.CONTENT_TYPE) !== null;
}
