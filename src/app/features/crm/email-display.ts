export function emailDisplayName(name: unknown, subject: unknown): string {
  for (const value of [name, subject]) {
    if (typeof value === 'string' && value.trim() && !/\[subject\]/i.test(value)) return value.trim();
  }
  return 'Untitled email';
}
