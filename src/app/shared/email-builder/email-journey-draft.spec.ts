import { describe, expect, it } from 'vitest';
import { canConvertPlainEmail, plainEmailDocument, journeyEmailSavePayload } from './email-journey-draft';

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
