import { recordValue } from '../forms/value-conversion';

export interface GuidedDetailField {
  name: string;
  label?: string;
  type?: string;
  required?: boolean;
  value?: unknown;
  default_value?: unknown;
  options?: Record<string, unknown>[];
  validation?: Record<string, number>;
}
export function guidedDetailFields(data: Record<string, unknown>): GuidedDetailField[] {
  const fields = recordValue(data['ui'])?.['fields'];
  return Array.isArray(fields) ? fields.filter(field => typeof field?.name === 'string' && field.name.trim()) : [];
}
/** A recoverable recommendation response, not a failed journey. */
export class GuidedDetailsRequired extends Error {
  constructor(readonly data: Record<string, unknown>) {
    super(String(recordValue(data['ui'])?.['description'] || data['assistant_message'] || 'Complete the additional details below to continue.'));
  }
}
