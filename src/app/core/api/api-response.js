export function arrayFromApi(response, ...keys) {
    if (Array.isArray(response)) {
        return response;
    }
    if (typeof response !== 'object' || response === null) {
        return [];
    }
    const record = response;
    for (const key of keys) {
        const value = record[key];
        if (Array.isArray(value)) {
            return value;
        }
    }
    const data = record['data'];
    if (Array.isArray(data)) {
        return data;
    }
    if (typeof data === 'object' && data !== null) {
        return arrayFromApi(data, ...keys);
    }
    return [];
}
export function objectFromApi(response, ...keys) {
    if (Array.isArray(response))
        return {};
    return recordFromApi(response, ...keys);
}
/** Reject business failures even when the transport reports HTTP 200. */
export function assertApiSuccess(response) {
    if (!response || typeof response !== 'object' || Array.isArray(response))
        return response;
    const result = response;
    const status = result['status'] ?? result['Status'] ?? result['statusCode'];
    if (result['errorType'] ||
        result['success'] === false ||
        status === false ||
        Number(status) >= 400 ||
        /^(error|failed|failure)$/i.test(String(status))) {
        // Backend exception text can contain internals; leave diagnostic payloads out of the UI.
        throw new Error('The server could not complete this operation. Please check the details and try again.');
    }
    if (result['data'] && typeof result['data'] === 'object')
        assertApiSuccess(result['data']);
    return response;
}
/** Record-oriented API compatibility for CRM and Community. */
export function recordFromApi(response, ...keys) {
    if (typeof response !== 'object' || response === null)
        return {};
    const record = response;
    for (const key of keys) {
        const value = record[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value))
            return value;
    }
    const data = record['data'];
    if (typeof data === 'object' && data !== null && !Array.isArray(data))
        return data;
    return record;
}
