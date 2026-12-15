export type ImportPhase =
  'uploading' | 'processing' | 'success' | 'partial_success' | 'failed' | 'unknown';
export interface ContactImportStatus {
  phase: ImportPhase;
  filename: string;
  reference: string;
  started: number;
  message: string;
  correctionUrl?: string;
}
export function importIsPending(status: ContactImportStatus | null): boolean {
  return !!status && ['uploading', 'processing', 'unknown'].includes(status.phase);
}
export function completionForImport(
  messages: readonly Record<string, unknown>[],
  reference: string,
): ContactImportStatus | null {
  if (!reference) return null;
  for (const item of messages) {
    const subject = String(item['subject'] ?? '');
    const body = String(item['message_content'] ?? item['message'] ?? '');
    const phase = /^Your uploaded contacts file - (success|partial_success|failed)$/.exec(
      subject,
    )?.[1];
    const source = /(?:^|\n)Import file: (\S+)/.exec(body)?.[1];
    if (!phase || source !== reference) continue;
    const correction = /Correction file: (https?:\/\/\S+)/.exec(body)?.[1];
    return {
      phase: phase as ImportPhase,
      reference,
      filename: '',
      started: 0,
      message: body
        .replace(/\nImport file: \S+/, '')
        .replace(/ Correction file: https?:\/\/\S+/, ''),
      correctionUrl: correction,
    };
  }
  return null;
}
