import { appEnvironment } from '../../core/config/app-environment';
import { EmailDocument, newEmailBlock, validateEmail } from './email-document';

export function canConvertPlainEmail(body: unknown): body is string {
  return typeof body === 'string' && body.trim().length > 0 && body.length <= 10000 && !/<[A-Za-z!/][^>]*>/.test(body);
}
export function plainEmailDocument(body: string): EmailDocument {
  if (!canConvertPlainEmail(body)) throw new Error('Keep legacy HTML in its existing editor. Only plain-text emails up to 10,000 characters can be converted.');
  return { schemaVersion: 1, previewText: '', blocks: [{ ...newEmailBlock('text'), text: body }] };
}
export function journeyEmailSavePayload(asset: Record<string, unknown>, values: Record<string, unknown>, document: EmailDocument, converted: boolean): Record<string, unknown> {
  const error = validateEmail(document);
  if (error) throw new Error(error);
  const revision = Number(asset['editor_revision'] ?? 0);
  const subject = String(values['subject'] ?? '').trim();
  const week = Number(values['week_number']); const day = Number(values['day_number']);
  if (!asset['asset_id'] || !Number.isSafeInteger(revision) || revision < 0 || !subject || subject.length > 500 || !Number.isInteger(week) || week < 1 || week > 104 || !Number.isInteger(day) || day < 1 || day > 7)
    throw new Error('Enter a subject, a valid week, and day 1–7. Reload if the email revision is unavailable.');
  return { email_editor_save: true, email_asset_id: asset['asset_id'], editor_revision: revision,
    editor_json: JSON.stringify(document), convert_plain_text: converted, subject, week_number: week, day_number: day };
}

const journeyActions = new Map([
  ['campaign', ['Donation', 'Donate now']], ['event', ['Events', 'View event']],
  ['class', ['Classes', 'Register now']], ['store', ['Shop', 'Shop now']],
  ['auction', ['Auction', 'Bid now']], ['raffle', ['Raffle', 'Buy raffle tickets']],
]);

/** Only split a single plain text block. Saved reviews may have a newer body than the original asset. */
export function journeyActionDocument(input: string | EmailDocument, kind: string, id: string, organization: string,
  sourceUrl: string, options: readonly Record<string, unknown>[]): EmailDocument | null {
  const original = typeof input === 'string' ? null : input;
  const textBlock = original?.blocks[0];
  if (original && (original.blocks.length !== 1 || textBlock?.type !== 'text' || textBlock.url || textBlock.callToAction)) return null;
  const body = typeof input === 'string' ? input : input.blocks[0].text;
  kind = kind.trim().toLowerCase();
  const mapping = journeyActions.get(kind);
  if (!mapping || !organization || !/^[a-zA-Z0-9_-]{1,128}$/.test(id) || !canConvertPlainEmail(body)) return null;
  const [name, label] = mapping;
  const action = options.find(row => row['trackable'] !== false && row['name'] === name);
  if (!action || typeof action['action_id'] !== 'string' || !action['action_id'].trim()) return null;
  const path = kind === 'campaign' ? 'campaign?qrcode_id=' + id + '&' : (kind === 'store' ? 'shop' : kind) + '/' + id + '?';
  const destination = appEnvironment.campaignSiteUrl + '/' + path + 'organizationid=' + encodeURIComponent(organization);
  // A Journey may carry the full campaign URL while the generated copy uses its short link.
  const expected = sourceUrl.trim();
  const fullCampaign = kind === 'campaign' && URL.canParse(expected) ? new URL(expected) : null;
  const sameCampaign = fullCampaign?.origin === new URL(destination).origin &&
    fullCampaign.pathname === '/campaign' && fullCampaign.searchParams.get('qrcode_id') === id &&
    (!fullCampaign.searchParams.has('organizationid') || fullCampaign.searchParams.get('organizationid') === organization);
  const links = [...body.matchAll(/https:\/\/[^\s]+/g)];
  const matches = links.filter(m => {
    const url = m[0];
    if (url !== destination && !/^https:\/\/tinyurl\.gogiveanywhere\.com\/[a-zA-Z0-9_-]+$/.test(url)) return false;
    const prompt = body.slice(0, m.index).trimEnd().split('\n').pop() || '';
    if (/unsubscribe|preferences|opt out/i.test(prompt)) return false;
    return url === destination || (expected && !sameCampaign ? url === expected : links.length === 1 && /gift|donat|give|support|register|ticket|bid|shop|join|sign up/i.test(prompt));
  });
  if (matches.length !== 1) return null;
  const match = matches[0];
  const before = body.slice(0, match.index).trimEnd();
  const after = body.slice(match.index + match[0].length).trimStart();
  const blocks: EmailDocument['blocks'] = [];
  if (before) blocks.push({ ...(textBlock ?? newEmailBlock('text')), text: before });
  blocks.push({ ...newEmailBlock('button'), text: label, callToAction: {
    action_id: action['action_id'], trackable: true, action_label: label, action_url: destination,
    name, description: String(action['description'] || label),
  } });
  if (after) blocks.push({ ...(textBlock ?? newEmailBlock('text')), id: newEmailBlock('text').id, text: after });
  const document: EmailDocument = { schemaVersion: 1, previewText: '', ...original, blocks };
  return validateEmail(document) ? null : document;
}
