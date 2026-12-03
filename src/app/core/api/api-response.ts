/** A structured API failure retains its status for retry/outcome decisions. */
export class ApiResponseError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = 'ApiResponseError';
  }
}

/** Legacy non-proxy Lambdas serialize ResponseStatus as JSON in errorMessage. */
export function structuredApiRejection(value: unknown): ApiResponseError | null {
  if (!value || typeof value !== 'object') return null;
  const record = value as Record<string, unknown>;
  const payload = record['error'];
  if (payload && payload !== value) {
    const rejection = structuredApiRejection(payload);
    if (rejection) return rejection;
  }
  if (typeof record['errorMessage'] !== 'string') return null;
  try {
    const statusResponse: unknown = JSON.parse(record['errorMessage']);
    if (!statusResponse || typeof statusResponse !== 'object' || Array.isArray(statusResponse)) return null;
    const details = statusResponse as Record<string, unknown>;
    const status = Number(details['Status'] ?? details['status'] ?? details['statusCode']);
    const message = details['Message'] ?? details['message'];
    if (status >= 400 && status < 500 && status !== 408 && !details['errorType']
        && typeof message === 'string' && message.trim()) {
      return new ApiResponseError(message, status);
    }
  } catch {
    // Plain exception text is not a user-facing validation response.
  }
  return null;
}

/** Validation/quota rejections are definite; timeouts can have an unknown outcome. */
export function isApiRejection(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const rejection = structuredApiRejection(error);
  if (rejection) return true;
  const status = Number((error as Record<string, unknown>)['status']);
  return status >= 400 && status < 500 && status !== 408;
}

export function arrayFromApi<T>(response: unknown, ...keys: string[]): readonly T[] {
  if (Array.isArray(response)) {
    return response as readonly T[];
  }
  if (typeof response !== 'object' || response === null) {
    return [];
  }
  const record = response as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (Array.isArray(value)) {
      return value as readonly T[];
    }
  }
  const data = record['data'];
  if (Array.isArray(data)) {
    return data as readonly T[];
  }
  if (typeof data === 'object' && data !== null) {
    return arrayFromApi<T>(data, ...keys);
  }
  return [];
}

export function objectFromApi<T extends object>(response: unknown, ...keys: string[]): Partial<T> {
  if (Array.isArray(response)) return {};
  return recordFromApi<Record<string, unknown>>(response, ...keys) as Partial<T>;
}

/** Reject business failures even when the transport reports HTTP 200. */
export function assertApiSuccess<T>(response: T): T {
  if (!response || typeof response !== 'object' || Array.isArray(response)) return response;
  const rejection = structuredApiRejection(response);
  if (rejection) throw rejection;
  const result = response as Record<string, unknown>;
  const status = result['status'] ?? result['Status'] ?? result['statusCode'];
  if (
    result['errorType'] ||
    result['success'] === false ||
    status === false ||
    Number(status) >= 400 ||
    /^(error|failed|failure)$/i.test(String(status))
  ) {
    const statusCode = Number(status);
    const message = result['message'] ?? result['Message'];
    // Structured client failures explain validation/quota rejections. Unexpected
    // server and Lambda exception payloads can contain internal diagnostics.
    const clientMessage = !result['errorType'] && statusCode >= 400 && statusCode < 500
      && typeof message === 'string' && message.trim() ? message : null;
    throw new ApiResponseError(
      clientMessage ?? 'The server could not complete this operation. Please check the details and try again.',
      statusCode,
    );
  }
  if (result['data'] && typeof result['data'] === 'object') assertApiSuccess(result['data']);
  return response;
}

/** Record-oriented API compatibility for CRM and Community. */
export function recordFromApi<T extends Record<string, unknown>>(
  response: unknown,
  ...keys: string[]
): T {
  if (typeof response !== 'object' || response === null) return {} as T;
  const record = response as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) return value as T;
  }
  const data = record['data'];
  if (typeof data === 'object' && data !== null && !Array.isArray(data)) return data as T;
  return record as T;
}
