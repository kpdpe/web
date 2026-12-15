import { posterPlainText, posterIdentity } from './fundraising-poster';
import { PosterDocument, posterAsset } from './poster-model';
import { recommendationImageUrl, defaultChannelImage } from '../image-field/recommendation-image-policy';

export const GENERAL_FUND_LOGO = '/assets/giveanywhere-logo.png';
export interface GeneralFundIdentity {
  missionOptional?: boolean;
  legalName: string;
  ein: string;
  address: string;
  website: string;
  warnings: string[];
}
type RecordData = Record<string, any>;
const text = (...values: unknown[]) => String(values.find(value => typeof value === 'string' && value.trim()) || '').trim();

/** Use whole source sentences; never manufacture impact claims or cut a sentence. */
export function missionSummary(value: string): string {
  return posterPlainText(value);
}
export function generalFundDonationUrl(record: RecordData): string {
  const code = text(record['give_now_tinyurl_code']);
  if (/^[A-Za-z0-9_-]+$/.test(code)) return `https://tinyurl.gogiveanywhere.com/${encodeURIComponent(code)}`;
  const existing = text(record['give_now_url']);
  try {
    const url = new URL(existing);
    if (url.protocol === 'https:' && !url.username && !url.password && url.pathname !== '/') return url.href;
  } catch { /* Missing persisted destinations must remain missing. */ }
  const generalCode = text(record['tiny_url_code']);
  return /^[A-Za-z0-9_-]+$/.test(generalCode) ? `https://tinyurl.gogiveanywhere.com/${encodeURIComponent(generalCode)}` : '';
}
export function createGeneralFundPoster(id: string, organizationId: string, record: RecordData, profile: RecordData): PosterDocument {
  const owner = text(record['owner_id'], record['organization_id'], record['account_id']);
  if (owner && owner !== organizationId) throw new Error('This General Fund belongs to another organization.');
  if (text(record['qrcode_id']) !== id) throw new Error('The General Fund selection changed. Reopen the poster.');
  const { address, ein, legalName } = posterIdentity(profile);
  const description = missionSummary(text(record['description'], profile['description']));
  const warnings: string[] = [];
  if (!legalName) warnings.push('Organization legal name is missing. Correct it in Organization Profile.');
  if (!ein) warnings.push('A valid EIN is missing. Correct it in Organization Profile.');
  if (!address) warnings.push('Organization public address is missing. Correct it in Organization Profile.');
  if (!description) warnings.push('No mission description is configured. Add one in the General Fund or organization profile.');
  const url = generalFundDonationUrl(record);
  if (!url) warnings.push('A saved General Fund donation URL is required to download.');
  const defaultImage = defaultChannelImage('campaign');
  const pending = /^(pending|processing|generating|failed)$/i.test(String(record['image_status'] || ''));
  return {
    channel: 'campaign', id, organizationId, organization: text(profile['display_name'], legalName),
    logo: posterAsset(profile['logo_image_url']), color: '#087947', title: text(record['name'], record['title'], record['campaign']),
    subtitle: text(record['tagline'], profile['tag_line']), description, details: [], defaultImage,
    image: posterAsset(record['poster_image_url']) || posterAsset(record['image_url']) ||
      (!pending ? posterAsset(recommendationImageUrl(record)) || posterAsset(profile['image_url']) : '') || defaultImage,
    url, published: !!url, cta: 'SCAN TO GIVE',
    generalFund: { missionOptional: true, legalName, ein, address, website: text(profile['url']), warnings },
  };
}
