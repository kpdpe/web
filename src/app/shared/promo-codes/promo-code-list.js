/** Source PromoCodesComponent category selection and display mapping. */
export function promoCodesForCategory(rows, category) {
    const matchingCategories = category === 'event'
        ? ['event', 'ticket_type']
        : category === 'store'
            ? ['store', 'store_item']
            : [category];
    return rows
        .filter((row) => {
        const promo = row;
        if (matchingCategories.includes(promo.category?.toLowerCase() ?? ''))
            return true;
        return ((category === 'event' || category === 'store') &&
            (promo.category_groups?.some((group) => matchingCategories.includes(group.category?.toLowerCase() ?? '')) ??
                false));
    })
        .map((row) => {
        const promo = row;
        const names = promo.category_items?.length
            ? promo.category_items.map((item) => item.category_name)
            : [
                ...new Set(promo.category_groups?.flatMap((group) => group.category_items?.map((item) => item.category_name) ?? []) ?? []),
            ];
        return {
            ...row,
            code: promo.code ?? promo.promo_code ?? promo.promocode ?? '',
            events: names.filter(Boolean).join(', '),
        };
    });
}
