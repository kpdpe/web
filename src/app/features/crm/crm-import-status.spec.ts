import { completionForImport, importIsPending } from './crm-import-status';
describe('contact import completion matching', () => {
  const reference = 'https://files.example/one.csv';
  const result = {
    subject: 'Your uploaded contacts file - partial_success',
    message:
      'Contact import: 5 created, 1 merged, 0 unchanged; 2 of 8 rows failed. Correction file: https://files.example/rejected.csv\nImport file: ' +
      reference,
  };
  it('matches the account API message_content and ignores unrelated receipts', () => {
    const receipt = { subject: result.subject, message_content: result.message, message: '' };
    expect(completionForImport([receipt], reference)?.phase).toBe('partial_success');
    expect(completionForImport([receipt], reference)?.correctionUrl).toContain('rejected.csv');
    expect(completionForImport([receipt], reference + '.old')).toBeNull();
  });
  it('uses only the exact import reference and final status', () => {
    expect(completionForImport([result], 'https://files.example/two.csv')).toBeNull();
    expect(completionForImport([result], '')).toBeNull();
    expect(completionForImport([{ ...result, subject: 'Other message' }], reference)).toBeNull();
    const completion = completionForImport([result], reference)!;
    expect(completion.phase).toBe('partial_success');
    expect(completion.correctionUrl).toBe('https://files.example/rejected.csv');
    expect(completion.message).toContain('5 created');
    expect(completion.message).not.toContain('Import file:');
    expect(importIsPending(completion)).toBe(false);
  });
  it('does not mistake old uncorrelated messages for this import', () => {
    expect(
      completionForImport([{ ...result, message: 'Contact import: 5 created' }], reference),
    ).toBeNull();
  });
});
