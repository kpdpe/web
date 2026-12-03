import { describe, expect, it } from 'vitest';
import { SmsSendAttempts, requireCompletedSms } from './sms-send-attempts';

function storage() {
  const data = new Map<string, string>();
  return { data, getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value); },
    removeItem: (key: string) => { data.delete(key); } };
}
describe('SMS retry identity', () => {
  it('survives reload without storing recipients or message contents', async () => {
    const store = storage();
    const payload = {body: 'Private donation request', phone: '+15551234567'};
    const first = await new SmsSendAttempts(store).reserve('dev:org:send', payload);
    const retry = await new SmsSendAttempts(store).reserve('dev:org:send', payload);
    expect(retry.key).toBe(first.key);
    expect([...store.data.values()].join()).not.toContain(payload.body);
    expect([...store.data.values()].join()).not.toContain(payload.phone);
    await expect(new SmsSendAttempts(store).reserve('dev:org:send', {body:'changed'})).rejects.toThrow('unconfirmed');
  });
  it('does not let an older completion erase a new pending send', async () => {
    const store = storage();
    const attempts = new SmsSendAttempts(store);
    const old = await attempts.reserve('scope', {body:'first'});
    attempts.complete(old.storageKey, old.key);
    const current = await attempts.reserve('scope', {body:'second'});
    attempts.complete(old.storageKey, old.key);
    expect((await new SmsSendAttempts(store).reserve('scope', {body:'second'})).key).toBe(current.key);
  });
  it('isolates environments and tenants and fails closed without durable storage', async () => {
    const attempts = new SmsSendAttempts(storage());
    expect((await attempts.reserve('dev:a', {})).key).not.toBe((await attempts.reserve('prod:a', {})).key);
    await expect(new SmsSendAttempts().reserve('scope', {})).rejects.toThrow('storage');
  });
  it('keeps processing responses uncertain', () => {
    expect(() => requireCompletedSms({code:202, status:'processing'})).toThrow('still processing');
    expect(() => requireCompletedSms({code:'202'})).toThrow();
  });
});
