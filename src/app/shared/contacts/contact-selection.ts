export interface ContactChoice { id: string; name: string; email: string; firstName: string; lastName: string; letter: string; }
const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
const text = (value: unknown): string => String(value ?? '').trim();
export function contactChoices(rows: readonly Record<string, unknown>[]): ContactChoice[] {
  const unique = new Map<string, ContactChoice>();
  for (const row of rows) {
    const id = text(row['id'] ?? row['contact_id']);
    if (!id || unique.has(id)) continue;
    const email = text(row['email_address'] ?? row['email']);
    const name = text(row['name']) || `${text(row['first_name'])} ${text(row['last_name'])}`.trim() || email || id;
    const parts = name.includes('@') ? [] : name.split(/\s+/);
    const lastName = text(row['last_name']) || parts.at(-1) || '';
    const firstName = text(row['first_name']) || parts.slice(0, -1).join(' ');
    const initial = lastName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0).toUpperCase();
    unique.set(id, { id, name, email, lastName, firstName, letter: /^[A-Z]$/.test(initial) ? initial : '#' });
  }
  return [...unique.values()].sort((a,b) => collator.compare(a.lastName,b.lastName) || collator.compare(a.firstName,b.firstName) || collator.compare(a.name,b.name) || collator.compare(a.id,b.id));
}
export function matchingContacts(rows: readonly ContactChoice[], query: string, letter: string, selected?: ReadonlySet<string>): ContactChoice[] {
  const needle = query.trim().toLocaleLowerCase();
  return rows.filter(row => (letter === 'All' || row.letter === letter) && (!needle || `${row.name} ${row.email}`.toLocaleLowerCase().includes(needle)) && (!selected || selected.has(row.id)));
}
export function updateContactSelection(current: ReadonlySet<string>, ids: readonly string[], checked: boolean): Set<string> {
  const next = new Set(current);
  for (const id of ids) { if (checked) next.add(id); else next.delete(id); }
  return next;
}