/** Keep each module's permitted tabs and fallback while sharing route-data validation. */
export function routeTab<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === 'string' && allowed.includes(value as T) ? (value as T) : fallback;
}
