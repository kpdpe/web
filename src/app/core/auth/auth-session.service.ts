import { trimmedStringValue as stringValue } from '../../shared/forms/value-conversion';
import { recordValueOrUndefined as recordValue } from '../../shared/forms/value-conversion';
import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface AuthSession {
  readonly username: string;
  readonly token: string;
  readonly accessToken: string;
  readonly refreshToken: string;
  readonly accountId: string;
  readonly organizationId: string;
  readonly accountType: string;
  readonly statusOfAccount: string;
  readonly organizationType?: string;
  readonly causeStatement?: string;
  readonly expiresIn: number;
  readonly timeIssue: string;
  readonly privilege?: Record<string, unknown>;
  readonly subscriptionInfo?: Record<string, unknown>;
  readonly subscriptionDetails?: Record<string, unknown>;
}

const storageKey = 'currentUser';
const tokenExpirySkewMs = 60_000;

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  private readonly router = inject(Router, { optional: true });
  private expiryTimer: ReturnType<typeof setTimeout> | undefined;
  readonly sessionTimedOut = signal(false);
  private readonly sessionSignal = signal<AuthSession | null>(this.readStoredSession());

  readonly session = this.sessionSignal.asReadonly();
  readonly isAuthenticated = computed(() => isSessionActive(this.sessionSignal()));
  /** Restored synchronously; login installs the entire normalized session before routing. */
  readonly organizationId = computed(() => organizationIdFor(this.sessionSignal()));
  readonly organizationContext = computed(() => ({
    organizationId: this.organizationId(),
    accountId: this.sessionSignal()?.accountId || '',
    isReady: this.isAuthenticated() && Boolean(this.organizationId()),
  }));

  constructor() {
    this.scheduleExpiry();
    const checkExpiry = () => {
      if (this.sessionSignal() && !isSessionActive(this.sessionSignal())) this.expireSession();
    };
    window.addEventListener('focus', checkExpiry);
    document.addEventListener('visibilitychange', checkExpiry);
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.expiryTimer);
      window.removeEventListener('focus', checkExpiry);
      document.removeEventListener('visibilitychange', checkExpiry);
    });
  }

  expireSession(expectedToken?: string): void {
    const current = this.sessionSignal();
    if (!current || (expectedToken && current.token !== expectedToken)) return;
    this.clearSession();
    this.sessionTimedOut.set(true);
    const returnUrl = this.router?.url;
    void this.router?.navigate(['/login'], {
      queryParams: {
        reason: 'session-timeout',
        ...(returnUrl && !returnUrl.startsWith('/login') ? { returnUrl } : {}),
      },
      replaceUrl: true,
    });
  }

  private scheduleExpiry(): void {
    clearTimeout(this.expiryTimer);
    const session = this.sessionSignal();
    if (!session) return;
    const remaining =
      Date.parse(session.timeIssue) + session.expiresIn * 1000 - tokenExpirySkewMs - Date.now();
    this.expiryTimer = setTimeout(
      () => {
        if (isSessionActive(this.sessionSignal())) this.scheduleExpiry();
        else this.expireSession(session.token);
      },
      Math.max(0, Math.min(remaining, 2_147_483_647)),
    );
  }

  setSession(value: AuthSession): void {
    const session = normalizeAuthSession(value as unknown as Record<string, unknown>);
    if (!isSessionActive(session)) {
      this.clearSession();
      return;
    }

    this.sessionTimedOut.set(false);
    this.sessionSignal.set(session);
    this.scheduleExpiry();
    localStorage.setItem(storageKey, JSON.stringify(session));
  }

  clearSession(): void {
    clearTimeout(this.expiryTimer);
    this.sessionSignal.set(null);
    localStorage.removeItem(storageKey);
  }

  get token(): string {
    const session = this.sessionSignal();

    if (!isSessionActive(session)) {
      this.expireSession();
      return '';
    }

    return session.token;
  }

  // Navigation hint only. API Gateway and the publishing API enforce authorization.
  hasGroup(group: string): boolean {
    if (!this.isAuthenticated()) return false;
    try {
      const payload = this.token.split('.')[1].replaceAll('-', '+').replaceAll('_', '/');
      const groups: unknown = JSON.parse(atob(payload))['cognito:groups'];
      return Array.isArray(groups) && groups.includes(group);
    } catch {
      return false;
    }
  }

  private readStoredSession(): AuthSession | null {
    const stored = localStorage.getItem(storageKey);

    if (!stored) {
      return null;
    }

    try {
      const parsed = JSON.parse(stored) as Record<string, unknown>;
      const session = normalizeAuthSession(parsed);

      if (!isSessionActive(session)) {
        this.sessionTimedOut.set(Boolean(session));
        localStorage.removeItem(storageKey);
        return null;
      }

      return session;
    } catch {
      localStorage.removeItem(storageKey);
      return null;
    }
  }
}

/** Only organization accounts may use their own account ID as the legacy tenant alias.
 * Staff account IDs identify a person, and must never become a tenant fallback.
 * This is client context, not an authorization decision; the server must authorize it.
 */
export function organizationIdFor(
  session: Pick<AuthSession, 'organizationId' | 'accountId' | 'accountType'> | null | undefined,
): string {
  if (!session) return '';
  const type = identityValue(session.accountType).toLowerCase();
  if (type !== 'organization' && type !== 'staff') return '';
  return (
    identityValue(session.organizationId) ||
    (type === 'organization' ? identityValue(session.accountId) : '')
  );
}

export function identityValue(value: unknown): string {
  if (typeof value !== 'string') return '';
  const id = value.trim();
  return !id || /^(undefined|null)$/i.test(id) ? '' : id;
}

function firstIdentity(record: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const id = identityValue(record[key]);
    if (id) return id;
  }
  return '';
}

export function normalizeAuthSession(input: Record<string, unknown>): AuthSession | null {
  const parsed = { ...input, ...(recordValue(input['token_response']) || {}) };
  const legacyToken = recordValue(parsed['token']) || {};
  const token = identityValue(parsed['token']) || identityValue(legacyToken['value']);
  if (!token) return null;
  const accountId = firstIdentity(parsed, [
    'accountId',
    'account_id',
    'AccountID',
    'AccountId',
    'accountid',
    'id',
  ]);
  const accountType = firstIdentity(parsed, [
    'accountType',
    'account_type',
    'AccountType',
    'type',
  ]).toLowerCase();
  const explicitOrganizationId = firstIdentity(parsed, [
    'organizationId',
    'organization_id',
    'OrganizationID',
    'OrganizationId',
    'organizationid',
  ]);
  return {
    username: stringValue(parsed['username']),
    token,
    accessToken:
      firstIdentity(parsed, ['accessToken', 'access_token']) ||
      identityValue(legacyToken['accessToken']),
    refreshToken:
      firstIdentity(parsed, ['refreshToken', 'refresh_token']) ||
      identityValue(legacyToken['refreshValue']),
    accountId,
    accountType,
    organizationId: organizationIdFor({
      accountId,
      accountType,
      organizationId: explicitOrganizationId,
    }),
    statusOfAccount: firstIdentity(parsed, ['statusOfAccount', 'user_account_status', 'status']),
    expiresIn: numberValue(parsed['expiresIn'] ?? parsed['expires_in'] ?? legacyToken['expiresIn']),
    timeIssue:
      firstIdentity(parsed, ['timeIssue', 'time_issue']) || identityValue(legacyToken['issueAt']),
    privilege: recordValue(parsed['privilege']),
    subscriptionInfo: recordValue(parsed['subscriptionInfo'] ?? parsed['subscription_info']),
    subscriptionDetails: recordValue(
      parsed['subscriptionDetails'] ?? parsed['subscription_details'],
    ),
    ...(parsed['organizationType'] || parsed['organization_type']
      ? {
          organizationType: stringValue(parsed['organizationType'] ?? parsed['organization_type']),
        }
      : {}),
    ...(parsed['causeStatement'] || parsed['cause_statement']
      ? {
          causeStatement: stringValue(parsed['causeStatement'] ?? parsed['cause_statement']),
        }
      : {}),
  };
}

function numberValue(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function isSessionActive(session: AuthSession | null): session is AuthSession {
  return Boolean(session?.token) && !isSessionExpired(session);
}

function isSessionExpired(session: AuthSession | null): boolean {
  if (!session?.token) {
    return true;
  }

  const issuedAtMs = Date.parse(session.timeIssue);
  const expiresInMs = session.expiresIn * 1000;

  if (!Number.isFinite(issuedAtMs) || !Number.isFinite(expiresInMs) || expiresInMs <= 0) {
    return true;
  }

  return Date.now() >= issuedAtMs + expiresInMs - tokenExpirySkewMs;
}

/** Account category check only; organization identity and privileges are checked separately. */
export function isOrganizationAccount(session: AuthSession): boolean {
  const type = session.accountType.toLowerCase();
  return type === 'organization' || type === 'staff';
}

/** Onboarding may refresh status without changing the authenticated identity/token. */
export function sessionMatches(expected: AuthSession, current: AuthSession | null): boolean {
  return (
    current?.accountId === expected.accountId &&
    current.organizationId === expected.organizationId &&
    current.accountType === expected.accountType &&
    current.token === expected.token
  );
}

/** External Class pages keep their explicit route-selected organization before session fallback. */
export function organizationIdForExternalPage(
  session: Pick<AuthSession, 'organizationId' | 'accountId' | 'accountType'> | null | undefined,
  externalOrganizationId: string,
): string {
  return externalOrganizationId || organizationIdFor(session);
}

/** Web sends confirmed and unfinished Stripe accounts back through nonprofit onboarding. */
export function requiresOrganizationOnboarding(session: AuthSession | null): boolean {
  if (session?.accountType.toLowerCase() !== 'organization') return false;
  const status = session.statusOfAccount.trim().toLowerCase();
  return !status || status === 'confirmed' || status === 'onboarding';
}
