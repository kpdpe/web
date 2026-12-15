import { describe, expect, it, vi } from 'vitest';
import { EmailDraftAutosave, EmailSaveState } from './email-draft-autosave';

describe('email autosave', () => {
  it('reports the loaded revision as clean without saving or inventing a save time', () => {
    const persist = vi.fn(async () => {});
    const notify = vi.fn();
    const session = new EmailDraftAutosave({ text: 'Loaded' }, 5, persist, notify, () => null);
    expect(notify).toHaveBeenCalledExactlyOnceWith({ revision: 5, dirty: false, saving: false, savedAt: null, error: '' });
    expect(persist).not.toHaveBeenCalled();
    session.dispose();
  });
  it('debounces edits and only confirms after persistence', async () => {
    vi.useFakeTimers();
    let finish!: () => void;
    const persist = vi.fn(() => new Promise<void>(resolve => { finish = resolve; }));
    let state!: EmailSaveState;
    const session = new EmailDraftAutosave({ text: 'old' }, 3, persist, next => { state = next; }, () => null);
    session.change({ text: 'one' }); session.change({ text: 'two' });
    await vi.advanceTimersByTimeAsync(1500);
    expect(persist).toHaveBeenCalledTimes(1);
    expect(persist).toHaveBeenCalledWith({ text: 'two' }, 3);
    expect(state.savedAt).toBeNull();
    expect(state.dirty).toBe(true);
    finish();
    await session.flush();
    expect(state.dirty).toBe(false);
    expect(state.revision).toBe(4);
    session.dispose(); vi.useRealTimers();
  });
  it('serializes newer edits behind an in-flight save without losing them', async () => {
    const pending: (() => void)[] = [];
    const persist = vi.fn(() => new Promise<void>(resolve => pending.push(resolve)));
    let state!: EmailSaveState;
    const session = new EmailDraftAutosave({ text: 'old' }, 1, persist, next => { state = next; }, () => null);
    session.change({ text: 'first' });
    const saving = session.flush();
    session.change({ text: 'newer' });
    pending.shift()!();
    await Promise.resolve();
    expect(state.dirty).toBe(true);
    expect(persist).toHaveBeenLastCalledWith({ text: 'newer' }, 2);
    pending.shift()!(); await saving;
    expect(state.revision).toBe(3);
    expect(state.dirty).toBe(false);
    session.dispose();
  });
  it('retains failed drafts and does not advance their revision', async () => {
    let state!: EmailSaveState;
    const session = new EmailDraftAutosave('old', 7, async () => { throw new Error('Conflict'); }, next => { state = next; }, () => null);
    session.change('new');
    await expect(session.flush()).rejects.toThrow('Conflict');
    expect(state.revision).toBe(7);
    expect(state.dirty).toBe(true);
    expect(state.savedAt).toBeNull();
    session.dispose();
  });
  it('rejects invalid drafts before network calls and stops on destruction', async () => {
    const persist = vi.fn(async () => {});
    const session = new EmailDraftAutosave('old', 0, persist, () => {}, () => 'Invalid document');
    session.change('bad');
    await expect(session.flush()).rejects.toThrow('Invalid document');
    expect(persist).not.toHaveBeenCalled();
    session.dispose();
    await expect(session.flush()).rejects.toThrow('closed');
  });
});
