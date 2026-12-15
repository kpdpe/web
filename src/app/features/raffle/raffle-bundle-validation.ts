export interface RaffleBundleDefinition {
  bundle_id: string;
  name: string;
  entries_per_bundle: number;
  price: number;
  available: boolean;
}

export function raffleBundleError(bundles: readonly RaffleBundleDefinition[]): string {
  const ids = new Set<string>();
  const names = new Set<string>();
  for (const bundle of bundles) {
    const name = bundle.name?.trim().toLowerCase();
    if (!bundle.bundle_id || ids.has(bundle.bundle_id) || !name || names.has(name) ||
        !Number.isSafeInteger(bundle.entries_per_bundle) || bundle.entries_per_bundle < 1 ||
        bundle.entries_per_bundle > 10000 || !Number.isFinite(bundle.price) || bundle.price <= 0 ||
        Math.abs(bundle.price * 100 - Math.round(bundle.price * 100)) > 0.000001) {
      return 'Bundles need unique names and IDs, 1–10,000 whole entries, and a positive price with at most two decimal places.';
    }
    ids.add(bundle.bundle_id);
    names.add(name);
  }
  return '';
}
