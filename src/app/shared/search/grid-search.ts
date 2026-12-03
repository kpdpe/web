export function searchGrid(event: Event, grid: { search(value: string): void } | undefined): void {
  const value = event.target instanceof HTMLInputElement ? event.target.value : '';
  grid?.search(value);
}
