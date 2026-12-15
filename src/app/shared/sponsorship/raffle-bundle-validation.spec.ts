import { raffleBundleError } from './raffle-bundle-validation';
describe('Raffle bundle validation', () => {
  const bundle = { bundle_id: 'five', name: 'Five', entries_per_bundle: 5, price: 20.25, available: true };
  it('permits legacy no-bundle raffles and exact cent prices', () => { expect(raffleBundleError([])).toBe(''); expect(raffleBundleError([bundle])).toBe(''); });
  it('rejects duplicate IDs/names, fractional quantities/cents and oversized bundles', () => {
    for (const update of [{ entries_per_bundle: 1.5 }, { entries_per_bundle: 10001 }, { price: 1.001 }, { name: ' ' }]) expect(raffleBundleError([{ ...bundle, ...update }])).not.toBe('');
    expect(raffleBundleError([bundle, { ...bundle, bundle_id: 'other', name: ' FIVE ' }])).not.toBe('');
    expect(raffleBundleError([bundle, { ...bundle, name: 'Other' }])).not.toBe('');
  });
});