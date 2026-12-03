import { Observable } from 'rxjs';
import { errorMessage, validationErrorMessage } from '../../core/api/api-error';
import { confirmAction } from './confirm-action';

/** One confirmation/request/result workflow. Callers supply the record's API and refresh action. */
export async function deleteRecord(
  options: {
    readonly message: string;
    readonly request: () => Observable<unknown>;
    readonly status: (type: 'success' | 'error', message: string) => void;
    readonly reload: () => void;
    readonly success: string;
    readonly failure: string;
    readonly useValidationErrorMessage?: boolean;
    readonly current?: () => boolean;
  },
  confirm: (message: string) => Promise<boolean> = confirmAction,
): Promise<void> {
  if (!(await confirm(options.message)) || (options.current && !options.current())) return;
  options.request().subscribe({
    next: () => {
      if (options.current && !options.current()) return;
      options.status('success', options.success);
      options.reload();
    },
    error: (error: unknown) => {
      if (!options.current || options.current()) {
        const message = options.useValidationErrorMessage
          ? validationErrorMessage(error, options.failure)
          : errorMessage(error, options.failure);
        options.status('error', message);
      }
    },
  });
}
