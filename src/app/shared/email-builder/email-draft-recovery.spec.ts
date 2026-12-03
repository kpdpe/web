import { describe, expect, it } from 'vitest';
import { EmailDraftRecovery } from './email-draft-recovery';

function memoryStorage() {
  const values = new Map<string, string>();
  return { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); }, removeItem: (key: string) => { values.delete(key); } };
}

describe('email draft recovery', () => {
  it('isolates actor, organization and template contexts', () => {
    const storage = memoryStorage();
    const owner = new EmailDraftRecovery(storage, 'actor-a', 'org-a', 'template-a');
    owner.write({ editor_json: '{}', subject: 'Draft' }, 4);
    expect(owner.read()?.revision).toBe(4);
    for (const keys of [['actor-b', 'org-a', 'template-a'], ['actor-a', 'org-b', 'template-a'], ['actor-a', 'org-a', 'template-b']])
      expect(new EmailDraftRecovery(storage, keys[0], keys[1], keys[2]).read()).toBeNull();
  });
  it('keeps only template content and never recipient lists or credentials', () => {
    const recovery = new EmailDraftRecovery(memoryStorage(), 'actor', 'org', 'template');
    recovery.write({ editor_json: '{}', subject: 'Draft', recipients: ['private'], token: 'secret', editor_revision: 99 }, 2);
    expect(recovery.read()?.payload).toEqual({ editor_json: '{}', subject: 'Draft' });
    expect(recovery.read()?.revision).toBe(2);
  });
  it('stores an immutable copy and clears only its own template', () => {
    const storage = memoryStorage();
    const first = new EmailDraftRecovery(storage, 'actor', 'org', 'one');
    const second = new EmailDraftRecovery(storage, 'actor', 'org', 'two');
    const value = { editor_json: '{}', subject: 'Original' };
    first.write(value, 1); second.write(value, 1); value.subject = 'Changed';
    expect(first.read()?.payload['subject']).toBe('Original');
    first.clear(); expect(first.read()).toBeNull(); expect(second.read()).not.toBeNull();
  });
  it('reports storage failures without pretending a recovery copy exists', () => {
    const storage = memoryStorage(); storage.setItem = () => { throw new Error('Quota exceeded'); };
    const recovery = new EmailDraftRecovery(storage, 'actor', 'org', 'template');
    expect(() => recovery.write({ editor_json: '{}' }, 1)).toThrow('Quota exceeded');
    expect(recovery.read()).toBeNull();
  });
  it('rejects oversized copies before replacing a usable copy', () => {
    const recovery = new EmailDraftRecovery(memoryStorage(), 'actor', 'org', 'template');
    recovery.write({ editor_json: '{}' }, 1);
    expect(() => recovery.write({ editor_json: 'é'.repeat(160000) }, 2)).toThrow('size limit');
    expect(recovery.read()?.revision).toBe(1);
  });
  it('rejects invalid revisions and missing authenticated context', () => {
    expect(() => new EmailDraftRecovery(memoryStorage(), '', 'org', 'template')).toThrow('authenticated');
    const recovery = new EmailDraftRecovery(memoryStorage(), 'actor', 'org', 'template');
    expect(() => recovery.write({ editor_json: '{}' }, -1)).toThrow('revision');
  });
  it('fails closed on corrupted or future recovery envelopes', () => {
    for (const serialized of ['not-json', '{"schemaVersion":99}', '{"schemaVersion":1,"revision":1,"updatedAt":0,"payload":[]}']) {
      const storage = memoryStorage(); storage.getItem = () => serialized;
      expect(() => new EmailDraftRecovery(storage, 'actor', 'org', 'template').read()).toThrow();
    }
  });
});
