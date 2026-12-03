import { assertApiSuccess } from '../../core/api/api-response';
export function downloadValue(response, kind) {
    assertApiSuccess(response);
    let value = response;
    for (let depth = 0; depth < 8; depth++) {
        if (typeof value === 'string') {
            const text = value.trim();
            if (text.startsWith('"') || text.startsWith('{')) {
                try {
                    value = JSON.parse(text);
                }
                catch {
                    return text;
                }
                assertApiSuccess(value);
                continue;
            }
            return text;
        }
        if (!value || typeof value !== 'object' || Array.isArray(value))
            return '';
        assertApiSuccess(value);
        const record = value;
        const keys = kind === 'html'
            ? ['html', 'content', 'code', 'url', 'download_url']
            : [kind === 'poster' ? 'poster_url' : 'qrcode_url', 'download_url', 'url'];
        const direct = keys
            .map((key) => record[key])
            .find((item) => typeof item === 'string' && item.trim());
        value = direct ?? record['data'] ?? record['result'];
    }
    return '';
}
export function safeDownloadUrl(value) {
    try {
        const url = new URL(value.trim());
        return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
            ? url.href
            : '';
    }
    catch {
        return '';
    }
}
