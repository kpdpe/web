export function packageRequest(organizationId, value) {
    return {
        account_id: organizationId,
        ...(value.sponsorship_package_id
            ? { sponsorship_package_id: value.sponsorship_package_id }
            : { event_id: value.event_id }),
        sponsorship_package: value,
    };
}
export function normalizePackage(value) {
    return {
        ...value,
        event_id: String(value.event_id || ''),
        event_type: String(value.event_type || 'event'),
        name: String(value.name || ''),
        label: String(value.label || value['display_name'] || ''),
        icon: String(value.icon || ''),
        description: String(value.description || ''),
        price: Number(value.price ?? 0),
        quantity_available: Number(value.quantity_available ?? 0),
        available: value.available ?? true,
        included_admissions: Number(value.included_admissions ?? 0),
        display_order: Number(value.display_order ?? 1),
        benefits: Array.isArray(value.benefits)
            ? value.benefits.map((b) => typeof b === 'string'
                ? b
                : String(b?.['name'] ||
                    b?.['description'] ||
                    b?.['label'] ||
                    ''))
            : [],
        collect_organization_name: value.collect_organization_name ?? true,
        collect_contact_info: value.collect_contact_info ?? true,
        collect_logo: value.collect_logo ?? false,
        require_additional_info: value.require_additional_info ?? false,
    };
}
