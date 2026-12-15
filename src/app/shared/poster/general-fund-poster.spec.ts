import { createGeneralFundPoster, missionSummary, generalFundDonationUrl } from './general-fund-poster';
const profile = { name: 'Example Community Foundation (TEST FIXTURE)', display_name: 'Example Community (TEST FIXTURE)', ein: '123456789', address: '123 Example Street, Example City, CA 90000 (TEST ADDRESS)', url: 'https://example.org', description: 'We bring neighbors together to care for our community. Our work connects people with practical resources and opportunities to support one another. Contributions to our General Fund help sustain this shared mission and the everyday activities that make our organization possible.' };
const record = { qrcode_id: 'offering', campaign: 'General Fund', owner_id: 'org', give_now_tinyurl_code: 'saved-giving', image_url: 'https://assets.example/organization.png' };
describe('General Fund Offering poster', () => {
  it('reads actual profile trust fields without mutating the source', () => {
    const before = structuredClone(profile);
    const doc = createGeneralFundPoster('offering', 'org', record, profile);
    expect(doc.generalFund).toMatchObject({ legalName: profile.name, ein: '12-3456789', address: profile.address, website: profile.url });
    expect(doc.generalFund?.warnings).toEqual([]);
    doc.description = 'A poster-only edit.';
    expect(profile).toEqual(before);
    expect(doc.url).toBe('https://tinyurl.gogiveanywhere.com/saved-giving');
  });
  it('keeps missing trust fields visible instead of inventing values', () => {
    const doc = createGeneralFundPoster('offering', 'org', record, {});
    expect(doc.generalFund?.ein).toBe(''); expect(doc.generalFund?.address).toBe('');
    expect(doc.generalFund?.website).toBe(''); expect(doc.generalFund?.warnings.length).toBeGreaterThan(2);
  });
  it('formats the existing structured public address contract', () => {
    const doc = createGeneralFundPoster('offering', 'org', record, { ...profile, address: '', businesss_address: { street_1: '123 Test St', street_2: 'Suite 2', city: 'Example', state: 'CA', postal_code: '90000', country_code: 'US' } });
    expect(doc.generalFund?.address).toContain('Suite 2'); expect(doc.generalFund?.address).toContain('90000');
  });
  it('rejects a different organization or Offering', () => {
    expect(() => createGeneralFundPoster('offering', 'other', record, profile)).toThrow(/another organization/);
    expect(() => createGeneralFundPoster('other', 'org', record, profile)).toThrow(/selection changed/);
  });
  it('preserves every sentence, including oversized descriptions', () => {
    expect(missionSummary('A complete first sentence. ' + 'word '.repeat(70) + '.')).toBe('A complete first sentence. ' + 'word '.repeat(70) + '.');
    expect(missionSummary('word '.repeat(70) + '.')).toBe(('word '.repeat(70) + '.').trim());
  });
  it('never fabricates a donation destination or substitutes a marketing homepage', () => {
    expect(generalFundDonationUrl({})).toBe('');
    expect(generalFundDonationUrl({ give_now_url: 'https://gogiveanywhere.com/' })).toBe('');
    expect(generalFundDonationUrl({ give_now_url: 'javascript:alert(1)' })).toBe('');
  });
  it('reuses saved images and falls back while generation is pending', () => {
    expect(createGeneralFundPoster('offering', 'org', { ...record, poster_image_url: 'https://assets.example/selected.png' }, profile).image).toContain('selected.png');
    const doc = createGeneralFundPoster('offering', 'org', { ...record, image_url: '', image_status: 'pending' }, profile);
    expect(doc.image).toBe(doc.defaultImage);
  });
});
