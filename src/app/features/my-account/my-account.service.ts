import { assertApiSuccess } from '../../core/api/api-response';
import { isOrganizationAccount } from '../../core/auth/auth-session.service';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { Injectable, signal } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';

/** Public Contact Us request, matching Web's AccountService contract. */
export interface ContactUsRequest {
  readonly username: string;
  readonly email: string;
  readonly phone: string;
  readonly subject: string;
  readonly message: string;
}

export interface AccountProfile {
  readonly [key: string]: unknown;
}

export interface OnboardingResult {
  readonly status?: string;
  readonly require_upload_determination_letter?: boolean;
  readonly poster_url?: string;
  readonly qrcode_url?: string;
}

export interface MyAccountMessage {
  readonly message_id?: string;
  readonly subject?: string;
  readonly message?: string;
  readonly message_content?: string;
  readonly from_account_name?: string;
  readonly to_account_name?: string;
  readonly create_date?: string;
  readonly message_datetime_str?: string;
}

export interface MfaSetupResponse {
  readonly preferred_mfa?: string;
  readonly sms_enabled?: boolean;
  readonly totp_enabled?: boolean;
  readonly phone_number?: string;
  readonly phone_number_confirmed?: boolean;
  readonly totp_method_data?: {
    readonly qrcode_url?: string;
    readonly secret?: string;
    readonly name?: string;
  };
  readonly [key: string]: unknown;
}

export interface ReferralSummary {
  readonly [key: string]: unknown;
}

export interface SubscriptionPlanUpdate {
  readonly create_date: string | null;
  readonly subscription: 'start' | 'grow' | 'impact';
  readonly billing_cycle: 'monthly' | 'annually';
  readonly billing_id: string;
}

@Injectable({ providedIn: 'root' })
export class MyAccountService {
  readonly profileImage = signal<{ accountId: string; url: string } | null>(null);
  constructor(private readonly api: ApiClientService) {}

  userContactUsRequest(request: ContactUsRequest): Observable<unknown> {
    return this.api.post('user/contactus', request);
  }

  private rememberProfile(session: AuthSession, profile: AccountProfile): void {
    const careOf = Array.isArray(profile['care_ofs']) ? profile['care_ofs'][0] : null;
    const url = String(careOf?.image_url || profile['image_url'] || '');
    this.profileImage.set({ accountId: session.accountId, url });
  }

  getProfile(session: AuthSession): Observable<AccountProfile> {
    if (session.accountType.trim().toLowerCase() === 'organization') {
      return this.api
        .get<AccountProfile>(`/organization/${organizationIdFor(session)}/profile`)
        .pipe(tap((profile) => this.rememberProfile(session, profile)));
    }

    return this.api
      .get<AccountProfile>(`/user/${session.accountId}/profile`)
      .pipe(tap((profile) => this.rememberProfile(session, profile)));
  }

  updateProfile(
    session: AuthSession,
    profile: Record<string, unknown>,
  ): Observable<Record<string, unknown>> {
    if (session.accountType.trim().toLowerCase() === 'organization') {
      return this.api.put<Record<string, unknown>, object>(
        `/organization/${organizationIdFor(session)}/profile`,
        {
          organization_id: organizationIdFor(session),
          organization_profile: profile,
        },
      );
    }

    return this.api.put<Record<string, unknown>, object>(`/user/${session.accountId}/profile`, {
      account_id: session.accountId,
      profile,
    });
  }

  getOrganizationTypes(session: AuthSession): Observable<readonly Record<string, unknown>[]> {
    return this.api.get<readonly Record<string, unknown>[]>(
      `/organization/${organizationIdFor(session)}/categories/available`,
    );
  }

  generateOrganizationProfileRecommendation(
    session: AuthSession,
    categoryId: string,
    causeStatement: string,
  ): Observable<{ recommendation_id?: string }> {
    const organizationId = organizationIdFor(session);
    return this.api.post(`/organization/${organizationId}/generative/ai`, {
      account_id: organizationId,
      channel: 'organization',
      cause_statement: causeStatement,
      requested_fields: [
        'organization_name',
        'tagline',
        'short_description',
        'organization_description',
        'mission_statement',
        'focus_areas',
        'beneficiaries',
        'keywords',
        'call_to_action',
      ],
      existing_values: { organization_type: categoryId },
      generate_images: true,
    });
  }

  getOnboardingUrl(session: AuthSession): Observable<string> {
    // Keep Stripe callbacks on the hosted origin that owns this browser session.
    // HTTP local development retains the configured backend default.
    const origin = window.location.protocol === 'https:' ? window.location.origin : '';
    const query = origin ? '?return_origin=' + encodeURIComponent(origin) : '';
    // The source onboarding endpoint uses the actor account, not the organization profile ID.
    return this.api.get(
      `/${encodeURIComponent(session.accountId)}/onboarding/${encodeURIComponent(session.accountType)}${query}`,
    );
  }

  getOnboardingStatus(session: AuthSession): Observable<boolean> {
    const accountId =
      session.accountType === 'organization' ? organizationIdFor(session) : session.accountId;
    return this.api.get(`/${encodeURIComponent(accountId)}/onboarded`);
  }

  getOnboardingAccountSession(session: AuthSession): Observable<unknown> {
    const accountId =
      session.accountType === 'organization' ? organizationIdFor(session) : session.accountId;
    return this.api.get(`/${encodeURIComponent(accountId)}/onboarding/session`);
  }

  completeOrganizationOnboarding(session: AuthSession): Observable<OnboardingResult> {
    return this.api.post('/organization/onboarded', { account_id: session.accountId });
  }

  completeIndividualOnboarding(session: AuthSession): Observable<OnboardingResult> {
    return this.api.post(`/individual/${encodeURIComponent(session.accountId)}/onboarded`, {
      account_id: session.accountId,
      account_type: 'individual',
    });
  }

  uploadDeterminationLetter(session: AuthSession, image: string): Observable<unknown> {
    return this.api.post(
      `/organization/${organizationIdFor(session)}/upload/determination-letter`,
      { image },
    );
  }

  changePassword(
    session: AuthSession,
    currentPassword: string,
    newPassword: string,
  ): Observable<Record<string, unknown>> {
    return this.api.put<Record<string, unknown>, object>('/password', {
      account_id: session.accountId,
      password: currentPassword,
      new_password: newPassword,
    }).pipe(map(assertApiSuccess));
  }

  setupMfa(session: AuthSession, mfaType = ''): Observable<MfaSetupResponse> {
    return this.api.post<MfaSetupResponse, object>(`/${session.accountId}/mfa/setup`, {
      mfa_type: mfaType,
      access_token: session.accessToken,
    });
  }

  enableMfa(
    session: AuthSession,
    enable: boolean,
    request: Record<string, unknown>,
  ): Observable<MfaSetupResponse> {
    return this.api.post<MfaSetupResponse, object>(
      `/${session.accountId}/mfa/enable/${enable}`,
      request,
    );
  }

  verifyMfaCode(
    session: AuthSession,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(
      `/${session.accountId}/mfa/verifycode`,
      request,
    );
  }

  sendMfaCode(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(`/${session.accountId}/mfa/sendcode`, {
      account_id: session.accountId,
    });
  }

  verifyMfaPhone(session: AuthSession, phoneNumber: string): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(
      `/${session.accountId}/mfa/phonenumber/verify`,
      {
        phone_number: phoneNumber,
        access_token: session.accessToken,
      },
    );
  }

  getMessages(session: AuthSession): Observable<readonly MyAccountMessage[]> {
    return this.api.get<readonly MyAccountMessage[]>(`/${session.accountId}/messages`);
  }

  createMessage(
    session: AuthSession,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(
      `/${session.accountId}/messages`,
      request,
    );
  }

  deleteMessage(
    session: AuthSession,
    messageId: string,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown>> {
    return this.api.requestWithBody<Record<string, unknown>>(
      'DELETE',
      `/${session.accountId}/messages/${messageId}`,
      request,
    );
  }

  deleteAllMessages(
    session: AuthSession,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown>> {
    return this.api.requestWithBody<Record<string, unknown>>(
      'DELETE',
      `/${session.accountId}/messages`,
      request,
    );
  }

  getReferralCredit(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(`/${session.accountId}/referral/credit`);
  }

  getReferralInfo(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(`/${session.accountId}/referral/info`);
  }

  getReferralLink(session: AuthSession): Observable<string> {
    return this.api.get<string>(`/${session.accountId}/referral/link`);
  }

  getReferrals(session: AuthSession): Observable<readonly Record<string, unknown>[]> {
    return this.api.get<readonly Record<string, unknown>[]>(`/${session.accountId}/referrals`);
  }

  getReferralEarnings(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(`/${session.accountId}/referral/earnings`);
  }

  getReferralPayouts(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(`/${session.accountId}/referral/payout`);
  }

  getReferralCommissions(
    session: AuthSession,
    status = 'all',
  ): Observable<Record<string, unknown>> {
    const path =
      status && status !== 'all'
        ? `/${session.accountId}/referral/commissions/${status}`
        : `/${session.accountId}/referral/commissions`;
    return this.api.get<Record<string, unknown>>(path);
  }

  updateReferralProgramCode(
    session: AuthSession,
    programCode: string,
  ): Observable<Record<string, unknown>> {
    return this.api.put<Record<string, unknown>, object>(
      `/${session.accountId}/referral/program/${encodeURIComponent(programCode)}`,
      {
        account_id: session.accountId,
        program_code: programCode,
      },
    );
  }

  collectReferralCommissions(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(
      `/${session.accountId}/referral/commissions/collect`,
      {
        account_id: session.accountId,
      },
    );
  }

  getSubscription(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(
      `/organization/${organizationIdFor(session)}/subscription`,
    );
  }

  getSubscriptionSummary(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(
      `/organization/${organizationIdFor(session)}/subscription/summary`,
    );
  }

  updateSubscriptionPlan(
    session: AuthSession,
    subscriptionInfo: SubscriptionPlanUpdate,
    promoCode: string,
  ): Observable<Record<string, unknown>> {
    const organizationId = organizationIdFor(session);
    return this.api.put(`/organization/${organizationId}/subscription`, {
      account_id: organizationId,
      subscription_info: subscriptionInfo,
      promo_code: promoCode,
    });
  }

  checkSubscriptionPromoCode(
    session: AuthSession,
    promoCode: string,
    priceAmount: number,
  ): Observable<Record<string, unknown>> {
    return this.api.post(`/organization/${organizationIdFor(session)}/promocodes/discount`, {
      promo_code: promoCode,
      price_amount: priceAmount,
    });
  }

  cancelSubscription(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(
      `/organization/${organizationIdFor(session)}/subscription/cancel`,
      {},
    );
  }

  getBankingActivities(
    session: AuthSession,
    year: number,
    month: number,
  ): Observable<Record<string, unknown>> {
    const id = this.isOrganizationAccount(session) ? organizationIdFor(session) : session.accountId;
    return this.api.get<Record<string, unknown>>(`/${id}/bank/activities/${year}/${month}`);
  }

  getSocialConnections(session: AuthSession): Observable<readonly Record<string, unknown>[]> {
    return this.api.get<readonly Record<string, unknown>[]>(
      `/organization/${organizationIdFor(session)}/social/connections`,
    );
  }

  authorizeSocialConnection(
    session: AuthSession,
    platform: string,
    redirectUri: string,
  ): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(
      `/organization/${organizationIdFor(session)}/social/connections`,
      {
        organization_id: organizationIdFor(session),
        platform,
        redirect_uri: redirectUri,
      },
    );
  }

  completeSocialCallback(
    session: AuthSession,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(
      `/organization/${organizationIdFor(session)}/social/connections/callback`,
      request,
    );
  }

  private isOrganizationAccount(session: AuthSession): boolean {
    return isOrganizationAccount(session);
  }
}
