export interface EmailPersonalizeField {
  token: string;
  label: string;
  inputType: 'text' | 'multiline' | 'select';
  target: 'facts' | 'instruction' | 'tone';
  helpText: string;
  required: boolean;
  maxLength: number;
  order: number;
  advanced: boolean;
  defaultValue: string;
  options: string[];
  goals: string[];
  goalLabels: Record<string, string>;
}

/** Read only explicitly declared authoring fields; ordinary delivery tokens stay out of the form. */
export function readPersonalizeFields(rows: readonly Record<string, unknown>[]): EmailPersonalizeField[] {
  const fields: EmailPersonalizeField[] = [];
  for (const row of rows) {
    if (!row['personalize']) continue;
    const metadata = row['personalize'] as Record<string, unknown>;
    const token = String(row['token'] || '');
    const inputType = String(metadata['input_type'] || 'text');
    const target = String(metadata['target'] || 'facts');
    const label = String(metadata['label'] || '');
    const maxLength = Number(metadata['max_length'] ?? 1500);
    const options = metadata['options'] ?? [];
    const goals = metadata['goals'] ?? [];
    const goalLabels = metadata['goal_labels'] ?? {};
    if (!/^\[CONTENT_[A-Z0-9_]{1,64}\]$/.test(token) || !label || label.length > 120 ||
        !['text', 'multiline', 'select'].includes(inputType) || !['facts', 'instruction', 'tone'].includes(target) ||
        !Number.isInteger(maxLength) || maxLength < 1 || maxLength > 3000 ||
        !Array.isArray(options) || options.some(value => typeof value !== 'string') ||
        !Array.isArray(goals) || goals.some(value => typeof value !== 'string') ||
        !goalLabels || typeof goalLabels !== 'object' || Array.isArray(goalLabels) ||
        Object.values(goalLabels).some(value => typeof value !== 'string') ||
        (inputType === 'select' && !options.length) || fields.some(field => field.token === token)) {
      throw new Error('The content dictionary contains an unsupported field.');
    }
    fields.push({ token, label, inputType: inputType as EmailPersonalizeField['inputType'],
      target: target as EmailPersonalizeField['target'], maxLength, options, goals,
      goalLabels: goalLabels as Record<string, string>, helpText: String(metadata['help_text'] || ''),
      required: metadata['required'] === true, advanced: metadata['advanced'] === true,
      order: Number(metadata['order'] || 0), defaultValue: String(metadata['default_value'] || '') });
  }
  if (fields.length > 50) throw new Error('The content dictionary has too many fields.');
  return fields.sort((left, right) => left.order - right.order || left.token.localeCompare(right.token));
}

export function activePersonalizeFields(fields: EmailPersonalizeField[], goal: string): EmailPersonalizeField[] {
  return fields.filter(field => !field.goals.length || field.goals.includes(goal));
}

export function personalizeValues(fields: EmailPersonalizeField[], values: Record<string, string>): Record<string, string> {
  return Object.fromEntries(fields.map(field => [field.token, values[field.token] ?? field.defaultValue]));
}

export function personalizeError(fields: EmailPersonalizeField[], values: Record<string, string>): string {
  for (const field of fields) {
    const value = (values[field.token] ?? field.defaultValue).trim();
    if (field.required && !value) return `${field.label} is required.`;
    if (value.length > field.maxLength) return `${field.label} must be ${field.maxLength} characters or fewer.`;
    if (value && field.inputType === 'select' && !field.options.includes(value)) return `Choose a valid ${field.label}.`;
  }
  if (JSON.stringify(personalizeValues(fields, values)).length > 16000) return 'Please shorten the personalization details.';
  return '';
}
