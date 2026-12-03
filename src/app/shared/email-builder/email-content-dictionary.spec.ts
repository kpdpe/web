import { describe, it, expect } from 'vitest';
import { activePersonalizeFields, personalizeError, personalizeValues, readPersonalizeFields } from './email-content-dictionary';

describe('email content dictionary', () => {
  const impact = { token: '[CONTENT_IMPACT]', definition: 'Author impact statement', personalize: {
    label: 'Impact statement', input_type: 'multiline', max_length: 100, required: true, goals: ['donate'], order: 70,
  } };
  it('makes a new configured token available without a UI-specific mapping', () => {
    const fields = readPersonalizeFields([{ token: '[FIRST_NAME]', definition: 'Recipient first name' }, impact]);
    expect(fields.map(field => field.token)).toEqual(['[CONTENT_IMPACT]']);
    expect(personalizeValues(fields, { '[CONTENT_IMPACT]': 'Provide 100 meals' })).toEqual({ '[CONTENT_IMPACT]': 'Provide 100 meals' });
  });
  it('excludes values belonging to a previous goal', () => {
    const fields = activePersonalizeFields(readPersonalizeFields([impact]), 'event');
    expect(personalizeValues(fields, { '[CONTENT_IMPACT]': 'Old donation details' })).toEqual({});
  });
  it('enforces configured required fields, length and selection values', () => {
    const fields = readPersonalizeFields([impact]);
    expect(personalizeError(fields, {})).toContain('required');
    expect(personalizeError(fields, { '[CONTENT_IMPACT]': 'a'.repeat(101) })).toContain('100');
    const choices = readPersonalizeFields([{ token: '[CONTENT_STYLE]', personalize: { label: 'Style', input_type: 'select', options: ['Warm'], default_value: 'Warm' } }]);
    expect(personalizeValues(choices, {})).toEqual({ '[CONTENT_STYLE]': 'Warm' });
    expect(personalizeError(choices, { '[CONTENT_STYLE]': 'Invalid' })).toContain('Choose a valid');
  });
  it('rejects recipient overrides, unsupported controls and duplicate definitions', () => {
    expect(() => readPersonalizeFields([{ ...impact, token: '[FIRST_NAME]' }])).toThrow();
    expect(() => readPersonalizeFields([{ ...impact, personalize: { ...impact.personalize, input_type: 'script' } }])).toThrow();
    expect(() => readPersonalizeFields([impact, impact])).toThrow();
  });
});
