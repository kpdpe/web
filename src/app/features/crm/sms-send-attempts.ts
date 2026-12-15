import { objectFromApi } from '../../core/api/api-response';

interface StoredAttempt { fingerprint: string; key: string; }

function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.entries(value).filter(([, item]) => item !== undefined)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, item]) => `${JSON.stringify(key)}:${canonical(item)}`).join(',')}}`;
  }
  return JSON.stringify(value);
}
async function digest(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
}

/** Only fingerprints and random keys are stored, never message bodies or recipients.
 * An uncertain operation blocks a changed payload in the same send flow. It is not
 * discarded on navigation, logout or timeout; retry the original request to reconcile.
 */
export class SmsSendAttempts {
  private readonly memory = new Map<string, StoredAttempt>();
  constructor(private readonly storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>) {}

  async reserve(scope: string, payload: unknown): Promise<{ storageKey: string; key: string }> {
    if (!this.storage) throw new Error('Browser storage is required to send SMS safely.');
    const storageKey = `giveanywhere.sms-pending.${await digest(scope)}`;
    const fingerprint = await digest(canonical(payload));
    let stored = this.memory.get(storageKey);
    if (!stored) {
      try { stored = JSON.parse(this.storage?.getItem(storageKey) || 'null') || undefined; }
      catch { throw new Error('Unable to read the pending SMS request. Restore browser storage before sending.'); }
    }
    if (stored && (typeof stored.key !== 'string' || stored.fingerprint !== fingerprint)) {
      throw new Error('An earlier SMS request is unconfirmed. Retry its original message and audience, or reconcile it in message history before starting another send.');
    }
    const attempt = stored || { fingerprint, key: crypto.randomUUID() };
    this.memory.set(storageKey, attempt);
    // If durable storage is unavailable, fail before sending rather than losing retry identity.
    try { this.storage?.setItem(storageKey, JSON.stringify(attempt)); }
    catch { throw new Error('Browser storage is unavailable. Enable it before sending SMS safely.'); }
    return { storageKey, key: attempt.key };
  }

  complete(storageKey: string, key: string): void {
    if (this.memory.get(storageKey)?.key === key) this.memory.delete(storageKey);
    try {
      const stored = JSON.parse(this.storage?.getItem(storageKey) || 'null');
      if (stored?.key === key) this.storage?.removeItem(storageKey);
    } catch { /* Retain uncertain state rather than losing retry identity. */ }
  }
}

export function requireCompletedSms(response: unknown): unknown {
  const record = objectFromApi<Record<string, unknown>>(response);
  if (Number(record['code']) === 202 || record['status'] === 'processing') {
    throw new Error('This SMS request is still processing or needs reconciliation. Retry the same request; do not create another send.');
  }
  return response;
}
