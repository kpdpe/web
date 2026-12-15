import { ApiResponseError, isApiRejection, structuredApiRejection } from './api-response';
import { stringValue } from '../../shared/forms/value-conversion';
export function errorMessage(
  error: unknown,
  fallback: string,
  allowCapitalizedMessage = false,
): string {
  const rejection = structuredApiRejection(error);
  if (rejection) return rejection.message;
  if (typeof error === 'object' && error !== null) {
    const record = error as Record<string, unknown>;
    const nested = record['error'];
    if (
      typeof nested === 'object' &&
      nested !== null &&
      ((nested as Record<string, unknown>)['message'] ||
        (allowCapitalizedMessage && (nested as Record<string, unknown>)['Message']))
    ) {
      return stringValue(
        (nested as Record<string, unknown>)['message'] ||
          (nested as Record<string, unknown>)['Message'],
      );
    }
    if (record['message']) {
      return stringValue(record['message']);
    }
  }
  return fallback;
}

export function topLevelErrorMessage(error: unknown, fallback: string): string {
  return nonblankErrorMessage(error, fallback, ['message', 'error.message']);
}

export function directErrorMessage(error: unknown, fallback: string): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    (error as Record<string, unknown>)['message']
  ) {
    return stringValue((error as Record<string, unknown>)['message']);
  }
  return fallback;
}

export function nestedCapitalizedErrorMessage(error: unknown, fallback: string): string {
  return nonblankErrorMessage(error, fallback, ['error.Message', 'error.message', 'message']);
}

function nonblankErrorMessage(error: unknown, fallback: string, paths: readonly string[]): string {
  if (typeof error !== 'object' || error === null) return fallback;
  const record = error as Record<string, unknown>;
  const message = paths
    .map((path) => {
      if (path === 'message') return record['message'];
      return (record['error'] as Record<string, unknown> | undefined)?.[path.split('.')[1]];
    })
    .find((value) => value !== null && value !== undefined);
  return typeof message === 'string' && message.trim() ? message : fallback;
}

/** Only expose explicit client-validation responses, never HTTP transport diagnostics. */
export function validationErrorMessage(error: unknown, fallback: string): string {
  const rejection = structuredApiRejection(error);
  if (rejection) return rejection.message;
  if (!isApiRejection(error)) return fallback;
  if (error instanceof ApiResponseError) return error.message.trim() || fallback;
  const record = error as Record<string, unknown>;
  const payload = record['error'];
  const details = payload && typeof payload === 'object'
    ? payload as Record<string, unknown>
    : record;
  // HttpErrorResponse.message describes transport failure, not the rejected input.
  if (details['errorType'] || (details === record && 'error' in record)) return fallback;
  const message = details['message'] ?? details['Message'];
  return typeof message === 'string' && message.trim() ? message : fallback;
}
