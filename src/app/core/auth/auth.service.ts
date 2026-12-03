import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { ApiClientService } from '../api/api-client.service';
import { assertApiSuccess } from '../api/api-response';
import { appEnvironment } from '../config/app-environment';
import { AuthSession, AuthSessionService, normalizeAuthSession } from './auth-session.service';

export interface RegisterOrganizationRequest {
  readonly username: string;
  readonly email: string;
  readonly password: string;
  readonly ein: string;
  readonly subscription?: string;
  readonly billingFrequency?: string;
  readonly promoCode?: string;
  readonly referralCode?: string;
  readonly ignoreEin?: boolean;
  readonly communityId?: string;
  readonly emailId?: string;
  readonly actionId?: string;
}

export interface RegisterIndividualRequest {
  readonly username: string;
  readonly email: string;
  readonly password: string;
  readonly referralProgramCode?: string;
}

export interface LoginRequest {
  readonly username: string;
  readonly password: string;
  readonly newPassword?: string;
  readonly session?: string;
  readonly mfaType?: string;
  readonly otpCode?: string;
}

export interface MfaVerifyRequest {
  readonly accountId: string;
  readonly username: string;
  readonly code: string;
  readonly accessToken?: string;
  readonly session?: string;
  readonly mfaType?: string;
}

export interface ForgotPasswordRequest {
  readonly username: string;
}

export interface ResetPasswordRequest {
  readonly username: string;
  readonly password: string;
  readonly code: string;
}

export type LoginChallengeType = 'mfa' | 'new-password';

export class LoginChallengeError extends Error {
  constructor(
    readonly challengeType: LoginChallengeType,
    readonly challenge: Record<string, unknown>,
  ) {
    super(
      challengeType === 'mfa'
        ? 'Multi-factor authentication is required.'
        : 'A new password is required.',
    );
  }
}

export interface CreateOrganizationResponse {
  readonly status?: string;
  readonly account_id?: string;
  readonly organization_id?: string;
  readonly onboarding_url?: string;
  readonly require_upload_determination_letter?: boolean;
  readonly require_determination_letter?: boolean;
}

export interface CreateIndividualResponse {
  readonly account_id: string;
  readonly onboarding_url?: string;
}

type CreateAccountResponse = string | { readonly account_id?: string; readonly id?: string };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private organizationSignupDraft: Omit<RegisterOrganizationRequest, 'password'> | null = null;

  saveOrganizationSignupDraft(request: RegisterOrganizationRequest): void {
    const { password, ...draft } = request;
    this.organizationSignupDraft = draft;
  }

  getOrganizationSignupDraft(): Omit<RegisterOrganizationRequest, 'password'> | null {
    return this.organizationSignupDraft ? { ...this.organizationSignupDraft } : null;
  }

  clearOrganizationSignupDraft(): void {
    this.organizationSignupDraft = null;
  }
  prepareEmailVerification(accountId: string, accountType: string): void {
    if (!accountId.trim()) throw new Error('The signup response did not include an account ID.');
    sessionStorage.setItem(
      'pending-email-verification',
      JSON.stringify({ accountId, accountType }),
    );
  }

  pendingEmailVerification(): { accountId: string; accountType: string } | null {
    try {
      const value = JSON.parse(sessionStorage.getItem('pending-email-verification') || 'null');
      if (
        typeof value?.accountId === 'string' &&
        value.accountId.trim() &&
        ['organization', 'individual'].includes(value.accountType)
      )
        return value;
    } catch {
      /* An expired or malformed draft must not authorize verification. */
    }
    return null;
  }

  clearPendingEmailVerification(): void {
    sessionStorage.removeItem('pending-email-verification');
  }

  verifyEmail(accountId: string, code: string): Observable<unknown> {
    return this.api.post(`/${encodeURIComponent(accountId)}/email/verify`, {
        account_id: accountId,
        code,
      }).pipe(map(assertApiSuccess));
  }

  resendEmailVerification(accountId: string): Observable<unknown> {
    return this.api.post(`/${encodeURIComponent(accountId)}/email/sendcode`, {});
  }

  sendPendingEmailVerification(username: string): Observable<unknown> {
    return this.api.post(`/login/sendcode/${encodeURIComponent(username)}`, {});
  }
  getWhiteLabelCampaignInfo(campaignId: string): Observable<Record<string, unknown>> {
    return this.api.get(`/qrcode/${encodeURIComponent(campaignId)}/dashboard/info`);
  }
  constructor(
    private readonly api: ApiClientService,
    private readonly sessions: AuthSessionService,
  ) {}

  registerOrganization(
    request: RegisterOrganizationRequest,
  ): Observable<CreateOrganizationResponse> {
    return this.api.post<CreateOrganizationResponse, object>(
      appEnvironment.apiEndpoints.createOrganization,
      {
        username: request.username,
        password: request.password,
        email: request.email,
        account_type: 'organization',
        subscription: request.subscription ?? 'start',
        billing_frequency: request.billingFrequency ?? 'annually',
        country_code: 'US',
        currency_code: 'USD',
        // Preserve the exact JSON field spelling sent by Web's working signup form.
        ein: request.ein,
        promo_code: request.promoCode ?? '',
        referral_code: request.referralCode ?? '',
        ignore_ein: request.ignoreEin === true,
        fail_ein: false,
        ...(request.communityId?.trim() ? { community_id: request.communityId.trim() } : {}),
        ...(request.emailId?.trim() ? { email_id: request.emailId.trim() } : {}),
        ...(request.actionId?.trim() ? { action_id: request.actionId.trim() } : {}),
      },
    ).pipe(map(assertApiSuccess));
  }

  registerIndividual(request: RegisterIndividualRequest): Observable<CreateIndividualResponse> {
    // Web's Individual signup is a single /user operation. Splitting it into
    // /account and /individual bypasses the source signup/referral workflow.
    return this.api
      .post<CreateAccountResponse, object>('user', {
        username: request.username,
        password: request.password,
        email: request.email,
        referral_program_code: request.referralProgramCode?.trim() || null,
      })
      .pipe(map(assertApiSuccess), map((response) => ({ account_id: this.extractAccountId(response) })));
  }

  login(request: LoginRequest): Observable<AuthSession> {
    return this.api
      .post<Record<string, unknown>, object>(appEnvironment.apiEndpoints.login, {
        username: request.username,
        password: request.password,
        new_password: request.newPassword ?? '',
        session: request.session ?? '',
        mfa_type: request.mfaType ?? '',
        otp_code: request.otpCode ?? '',
        country_code: 'US',
      })
      .pipe(
        map(assertApiSuccess),
        map((response) => this.toAuthSession(response)),
        tap((session) => this.sessions.setSession(session)),
      );
  }

  verifyMfa(request: MfaVerifyRequest): Observable<AuthSession> {
    return this.api
      .post<Record<string, unknown>, object>(
        `/login/mfa/verify/${encodeURIComponent(request.code)}`,
        {
          account_id: request.accountId,
          code: request.code,
          access_token: request.accessToken ?? '',
          session: request.session ?? '',
          mfa_type: request.mfaType ?? '',
          username: request.username,
        },
      )
      .pipe(
        map(assertApiSuccess),
        map((response) => this.toAuthSession(response)),
        tap((session) => this.sessions.setSession(session)),
      );
  }

  requestPasswordReset(request: ForgotPasswordRequest): Observable<unknown> {
    return this.api.post('/password/forgot', request);
  }

  resetPassword(request: ResetPasswordRequest): Observable<unknown> {
    return this.api.put('/password/forgot', request);
  }

  requestUsername(email: string): Observable<unknown> {
    return this.api.post('/login/username/forgot', { email });
  }

  logout(): void {
    this.sessions.clearSession();
  }

  private extractAccountId(response: CreateAccountResponse): string {
    const accountId =
      typeof response === 'string'
        ? response.trim()
        : (response?.account_id ?? response?.id ?? '').trim();

    if (!accountId) {
      throw new Error('Create account response did not include an account id.');
    }

    return accountId;
  }

  private toAuthSession(response: Record<string, unknown>): AuthSession {
    const normalizedResponse = tokenResponse(response);
    const token = stringValue(normalizedResponse['token']);

    if (!token) {
      const mfaChallenge = normalizedResponse['mfa_required_response'];

      if (isRecord(mfaChallenge)) {
        throw new LoginChallengeError('mfa', {
          ...mfaChallenge,
          account_id: mfaChallenge['account_id'] || normalizedResponse['account_id'],
        });
      }

      const newPasswordChallenge = normalizedResponse['new_password_required_response'];

      if (isRecord(newPasswordChallenge)) {
        throw new LoginChallengeError('new-password', newPasswordChallenge);
      }

      throw new Error('Login response did not include a token.');
    }

    const session = normalizeAuthSession(normalizedResponse);
    if (!session) throw new Error('Login response did not include a valid session.');
    return { ...session, timeIssue: session.timeIssue || new Date().toISOString() };
  }
}

function tokenResponse(response: Record<string, unknown>): Record<string, unknown> {
  const wrapped = response['token_response'];
  return isRecord(wrapped) ? { ...response, ...wrapped } : response;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function stringValue(value: unknown): string {
  return (
    typeof value === 'string' ? value : value === null || value === undefined ? '' : String(value)
  ).trim();
}

function numberValue(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function recordValue(value: unknown): Record<string, unknown> | undefined {
  return isRecord(value) ? value : undefined;
}
