import { EventAttribute } from './event.service';

export interface EventAttributeOption extends EventAttribute {
  readonly displayName: string;
}

export function eventAttributeNameKey(name: string): string {
  return name.normalize('NFKC').replace(/[\s\p{Pd}\u2212]+/gu, ' ').trim().toLowerCase();
}

/** One choice per name; an existing ticket retains its original attribute ID. */
export function eventAttributeOptions(
  attributes: readonly EventAttribute[],
  selectedId = '',
): EventAttributeOption[] {
  const choices = new Map<string, EventAttribute>();
  for (const attribute of attributes) {
    const id = attribute.ticket_attribute_id ?? attribute.id ?? '';
    const key = attribute.name?.trim() ? 'name:' + eventAttributeNameKey(attribute.name) : 'id:' + id;
    const existing = choices.get(key);
    const existingId = existing?.ticket_attribute_id ?? existing?.id ?? '';
    const preferSelected = !!selectedId && id === selectedId;
    const existingSelected = !!selectedId && existingId === selectedId;
    const preferDefault = !!attribute.default && !existing?.default;
    const sameScope = !!attribute.default === !!existing?.default;
    if (!existing || preferSelected || (!existingSelected && (preferDefault || (sameScope && id < existingId)))) {
      choices.set(key, attribute);
    }
  }
  return [...choices.values()].map(attribute => ({
    ...attribute,
    displayName: attribute.name?.trim() || 'Unnamed attribute',
  }));
}
