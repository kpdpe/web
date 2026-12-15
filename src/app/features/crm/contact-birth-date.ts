/** Birthdays are calendar dates; legacy year-zero/year-one values mean unset. */
export function contactBirthDate(value: unknown): Date | null {
  if (value === null || value === undefined || value === '') return null;
  if (value instanceof Date) {
    return Number.isFinite(value.getTime()) && value.getFullYear() > 1 ? value : null;
  }
  const parts = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(String(value));
  if (!parts) return null;
  const year = Number(parts[1]);
  const month = Number(parts[2]);
  const day = Number(parts[3]);
  if (year <= 1) return null;
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}

export function contactBirthDatePayload(value: unknown): string | null {
  const date = contactBirthDate(value);
  if (!date) return null;
  return `${String(date.getFullYear()).padStart(4, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
