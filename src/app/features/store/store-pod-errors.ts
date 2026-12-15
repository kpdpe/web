import { validationErrorMessage } from '../../core/api/api-error';

/** POD proxy endpoints return public rejection reasons in an `error` field. */
export function podErrorMessage(error: unknown, fallback: string): string {
  const validation = validationErrorMessage(error, '');
  if (validation) return validation;
  if (error && typeof error === 'object') {
    const response = error as Record<string, unknown>;
    const status = Number(response['status']);
    const payload = response['error'];
    if (((status >= 400 && status < 500 && status !== 408) || status === 503) &&
        payload && typeof payload === 'object' && !Array.isArray(payload)) {
      const details = payload as Record<string, unknown>;
      const reason = details['error'];
      if (!details['errorType'] && typeof reason === 'string' && reason.trim()) return reason;
    }
    // Local form validation uses Error; HTTP errors carry a status and must not
    // expose transport diagnostics as a validation message.
    if (error instanceof Error && !('status' in error) && error.name === 'Error') {
      return error.message.trim() || fallback;
    }
  }
  return fallback;
}
