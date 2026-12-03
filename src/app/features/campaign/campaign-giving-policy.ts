// Use explicit religious context, not generic words such as hope, mission, or giving.
export function isReligiousGivingContext(values: readonly unknown[]): boolean {
  return values.some(value => typeof value === 'string' &&
    /\b(religious|religion|faith[- ]based|church|churches|mosque|synagogue|parish|worship|ministry|ministries|tithes?|tithing|buddhist|hindu|sikh|christian|islamic|jewish)\b/i.test(value));
}
