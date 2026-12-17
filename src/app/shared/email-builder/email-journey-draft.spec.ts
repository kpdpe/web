import { describe, expect, it } from 'vitest';
import { journeyActionDocument, canConvertPlainEmail, plainEmailDocument, journeyEmailSavePayload } from './email-journey-draft';

describe('journey shared-editor adapter', () => {
  it('preserves plain text exactly while creating an independent document', () => {
    const body = 'Hello Friend,\n\nThank you <3';
    const document = plainEmailDocument(body);
    expect(document.blocks[0].text).toBe(body);
    expect(plainEmailDocument(body).blocks[0].id).not.toBe(document.blocks[0].id);
  });
  it('never treats arbitrary legacy HTML as a lossless block conversion', () => {
    for (const body of ['<p>Hello</p>', '<!-- layout --><table></table>', '<img src=x>', '<script>alert(1)</script>']) {
      expect(canConvertPlainEmail(body)).toBe(false);
      expect(() => plainEmailDocument(body)).toThrow();
    }
  });
  it('bounds conversion and rejects empty emails', () => {
    expect(canConvertPlainEmail(' ')).toBe(false);
    expect(canConvertPlainEmail('x'.repeat(10001))).toBe(false);
  });
  it('saves revision/context without adding send or approval commands', () => {
    const asset = { asset_id: 'email-a', editor_revision: 3, body: 'Old body' };
    const payload = journeyEmailSavePayload(asset, { subject: 'Updated', week_number: 2, day_number: 3 }, plainEmailDocument('New body'), false);
    expect(payload['editor_revision']).toBe(3);
    expect(payload['email_asset_id']).toBe('email-a');
    expect(payload['approved']).toBeUndefined(); expect(payload['send_now']).toBeUndefined();
    expect(asset.body).toBe('Old body');
  });
  it('rejects invalid schedule metadata before submitting', () => {
    expect(() => journeyEmailSavePayload({ asset_id: 'a' }, { subject: 'Subject', week_number: 0, day_number: 8 }, plainEmailDocument('Body'), true)).toThrow();
  });
});

describe('Outreach action section', () => {
  const link = 'https://tinyurl.gogiveanywhere.com/abc123';
  const body = 'Hello\n\nConsider a one-time or monthly gift today:\n' + link + '\n\nThank you';
  const options = [{ name: 'Donation', trackable: true, action_id: 'give' }];
  it('keeps the campaign button between the request and closing, and saves its Classic ID', () => {
    const doc = journeyActionDocument(body, 'campaign', 'abc', 'org', '', options)!;
    expect(doc.blocks.map(b => b.type)).toEqual(['text', 'button', 'text']);
    expect(doc.blocks[2].text).toBe('Thank you');
    const payload = journeyEmailSavePayload({ asset_id: 'asset' }, { subject: 'Hello', week_number: 1, day_number: 1 }, doc, true);
    const json = String(payload['editor_json']);
    expect(JSON.parse(json).blocks[1].callToAction).toMatchObject({ action_id: 'give', trackable: true, action_label: 'Donate now' });
    expect(json).toContain('/campaign?qrcode_id=abc&organizationid=org');
    expect(json).not.toContain(link);
    expect(json).not.toContain('emailid=');
  });
  it('binds a single gift link using the same Donation catalog entry as the manual picker', () => {
    const catalog = [{ name: 'Donation', action_id: 'give' }];
    const text = 'Give for dignity in aging: ' + link + '\nThank you';
    const doc = journeyActionDocument(text, 'campaign', 'abc', 'org', '', catalog)!;
    expect(doc.blocks[1].callToAction?.trackable).toBe(true);
    expect(journeyActionDocument(text, 'campaign', 'abc', 'org', doc.blocks[1].callToAction!.action_url, catalog)).toBeTruthy();
    expect(journeyActionDocument(text, 'campaign', 'abc', 'org', '', [{ ...catalog[0], trackable: false }])).toBeNull();
  });
  it('converts the saved introduction once without mutating its layout or replacing designed drafts', () => {
    const saved = plainEmailDocument('Give for dignity in aging: ' + link + '\nThank you');
    saved.previewText = 'Keep this preview';
    saved.blocks[0].fontSize = 18;
    const doc = journeyActionDocument(saved, 'campaign', 'abc', 'org', link, options)!;
    expect(doc.previewText).toBe(saved.previewText);
    expect(doc.blocks.map(b => b.type)).toEqual(['text', 'button', 'text']);
    expect(doc.blocks.filter(b => b.type === 'text').map(b => b.fontSize)).toEqual([18, 18]);
    expect(doc.blocks[1].callToAction?.action_label).toBe('Donate now');
    expect(saved.blocks[0].text).toContain(link);
    expect(journeyActionDocument(doc, 'campaign', 'abc', 'org', link, options)).toBeNull();
    saved.blocks.push(...plainEmailDocument('Footer').blocks);
    expect(journeyActionDocument(saved, 'campaign', 'abc', 'org', link, options)).toBeNull();
  });
  it('preserves unrelated, ambiguous and compliance links', () => {
    for (const text of ['Unsubscribe:\n' + link, body.replace(link, 'https://example.com'), body + '\n' + link, 'Privacy policy\n' + link])
      expect(journeyActionDocument(text, 'campaign', 'abc', 'org', '', options)).toBeNull();
    expect(journeyActionDocument(body, 'campaign', 'abc', 'org', link + 'other', options)).toBeNull();
    expect(journeyActionDocument(body, 'campaign', 'abc', 'org', link, [])).toBeNull();
  });
  it.each([['event','Events'],['store','Shop'],['class','Classes'],['auction','Auction'],['raffle','Raffle']])('matches %s to its own action', (kind,name) => {
    const doc = journeyActionDocument('Learn more:\n' + link, kind, 'id', 'org', link, [...options, {name, trackable:true, action_id:kind}]);
    expect(doc?.blocks[1].callToAction?.action_id).toBe(kind);
  });
});
