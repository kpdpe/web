import { WritableSignal } from '@angular/core';
export async function copyCodeSnippet(
  options: {
    code: string;
    copying: WritableSignal<boolean>;
    current: () => boolean;
    status: (type: 'success' | 'error', message: string) => void;
    emptyMessage?: string;
    failureMessage?: string;
  },
  write: (code: string) => Promise<void> = (code) => navigator.clipboard.writeText(code),
): Promise<void> {
  if (options.copying()) return;
  if (!options.code.trim()) {
    if (options.emptyMessage) options.status('error', options.emptyMessage);
    return;
  }
  options.copying.set(true);
  try {
    await write(options.code);
    if (options.current()) options.status('success', 'Code snippet copied to clipboard.');
  } catch {
    if (options.current())
      options.status(
        'error',
        options.failureMessage ??
          'Unable to copy automatically. Select and copy the code from the read-only field.',
      );
  } finally {
    options.copying.set(false);
  }
}
