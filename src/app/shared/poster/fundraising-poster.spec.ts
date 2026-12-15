import { createPoster } from './poster-model';
import { createGeneralFundPoster } from './general-fund-poster';
import { campaignFinances, posterPlainText } from './fundraising-poster';

const profile = { name: 'Community Foundation', description: 'Organization mission.' };
const fund = { qrcode_id: 'fund', owner_id: 'org', campaign: 'General Fund', give_now_tinyurl_code: 'fund-link' };
describe('Unified fundraising poster data', () => {
  it('keeps General Fund identity separate from campaign progress', () => {
    const doc = createGeneralFundPoster('fund', 'org', { ...fund, description: 'Fund mission.', tagline: 'Together.' }, profile);
    expect(doc.title).toBe('General Fund'); expect(doc.description).toBe('Fund mission.');
    expect(doc.subtitle).toBe('Together.'); expect(doc.fundraising).toBeUndefined();
    expect(doc.url).toContain('fund-link');
  });
  it('uses organization mission only when General Fund content is absent', () => {
    expect(createGeneralFundPoster('fund', 'org', fund, profile).description).toBe(profile.description);
  });
  it('preserves long descriptions and excludes active HTML', () => {
    const value = '<p>First &amp; second.</p><script>bad()</script><style>bad{}</style><p>' + 'Full story. '.repeat(300) + 'END.</p>';
    const plain = posterPlainText(value);
    expect(plain).toContain('First & second.\n'); expect(plain).toContain('END.'); expect(plain).not.toContain('bad');
    expect(plain.match(/Full story\./g)?.length).toBe(300);
  });
  it('uses the canonical received amount and ignores nonqualifying raw payment rows', () => {
    expect(campaignFinances({ goal_amount: 100, received_amount: 70, donations: [{ amount: 500, status: 'failed' }, { amount: 200, status: 'refunded' }] })).toMatchObject({ goal: 100, raised: 70 });
  });
  for (const goal of [undefined, null, 0, -1, Infinity, 'bad']) {
    it(`hides invalid goal ${goal}`, () => expect(campaignFinances({ goal_amount: goal }).goal).toBeUndefined());
  }
  it('preserves zero and above-goal collections without inventing missing amounts', () => {
    expect(campaignFinances({received_amount: 0}).raised).toBe(0);
    expect(campaignFinances({goal_amount: 100, received_amount: 125}).raised).toBe(125);
    expect(campaignFinances({amount_raised: 999}).raised).toBeUndefined();
  });
  it('uses campaign content and omits an absent tagline and deadline', () => {
    const doc = createPoster('campaign', 'campaign', 'org', {owner_id:'org', name:'A specific cause', description:'The actual campaign.', tiny_url_code:'campaign-link', goal_amount:100, received_amount:70}, profile);
    expect(doc.generalFund).toBeUndefined(); expect(doc.fundraising?.raised).toBe(70);
    expect(doc.description).toBe('The actual campaign.'); expect(doc.subtitle).toBe(''); expect(doc.fundraising?.deadline).toBe('');
  });
});
