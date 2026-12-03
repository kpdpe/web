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
