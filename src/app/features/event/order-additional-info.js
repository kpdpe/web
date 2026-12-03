// Display the existing ticket order additional_info contract used by the web client.
export function formatOrderAdditionalInfo(raw) {
    if (!Array.isArray(raw))
        return [];
    return raw.filter((v) => !!v && typeof v === 'object').map(detail => {
        const data = detail['item_data'];
        let value = data == null ? '' : String(data).trim();
        switch (String(detail['type'] ?? '').toLowerCase()) {
            case 'boolean':
                value = data === true || data === 'true' ? 'Yes' : 'No';
                break;
            case 'date': {
                const date = new Date(value);
                if (!Number.isNaN(date.getTime()))
                    value = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
                break;
            }
            case 'time': {
                const match = /^(\d{1,2}):(\d{2})$/.exec(value);
                if (match && +match[1] < 24 && +match[2] < 60)
                    value = (+match[1] % 12 || 12) + ':' + match[2] + (+match[1] >= 12 ? ' PM' : ' AM');
                break;
            }
        }
        return { label: String(detail['label'] ?? ''), value };
    });
}
