import { describe, expect, it } from 'vitest';
import { DEFAULT_SMS_TEMPLATES, readSmsTemplates, writeSmsTemplates } from './sms-template.model';

describe('SMS template persistence', () => {
  function storage() {
    const values = new Map<string, string>();
    return {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => { values.set(key, value); },
    };
  }
  it('loads seven independent source starter templates', () => {
    const templates = readSmsTemplates(storage(), 'org');
    expect(templates).toHaveLength(7);
    templates[0].name = 'Changed';
    expect(DEFAULT_SMS_TEMPLATES[0].name).toBe('Donation Appeal');
  });
  it('persists edits per organization without leaking into another organization', () => {
    const local = storage();
    const templates = [{ name: 'Custom', body: 'Hi {{first_name}}' }];
    writeSmsTemplates(local, 'one', templates);
    expect(readSmsTemplates(local, 'one')).toEqual(templates);
    expect(readSmsTemplates(local, 'two')).toHaveLength(7);
  });
  it('preserves a deliberately emptied template collection', () => {
    const local = storage();
    writeSmsTemplates(local, 'org', []);
    expect(readSmsTemplates(local, 'org')).toEqual([]);
  });
  it('rejects malformed data without overwriting it', () => {
    const local = storage();
    local.setItem('sms-templates-org', '{broken');
    expect(() => readSmsTemplates(local, 'org')).toThrow();
    expect(local.getItem('sms-templates-org')).toBe('{broken');
  });
  it('rejects invalid shapes and missing organization context', () => {
    const local = storage();
    local.setItem('sms-templates-org', '[{"name": 42}]');
    expect(() => readSmsTemplates(local, 'org')).toThrow();
    expect(() => writeSmsTemplates(local, '', [])).toThrow();
  });
  it('surfaces storage failures', () => {
    expect(() => writeSmsTemplates({ setItem: () => { throw new Error('quota'); } }, 'org', [])).toThrow('quota');
  });
});
