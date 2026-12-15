import { completeChannelRemoval } from './channel-removal-request';
import type { CampaignActivityPage, CampaignSupportActivity } from '../operations/campaign-support-history.component';
import { CampaignOverview, validateOverview } from '../operations/campaign-overview.model';
import type { CampaignPosterJob } from '../operations/campaign-support-actions.component';
import { CampaignInventoryFilters, CampaignInventoryPage, validateInventory } from '../operations/campaign-inventory.model';
import { CampaignRecordType, CampaignSupportContext, validateSupportContext } from '../operations/campaign-support.model';
import {
  PlatformCampaign,
  PlatformCampaignPage,
  validateCampaignPage,
} from '../operations/platform-campaign.model';
import { timeout } from 'rxjs';
import { readPlatformPages } from '../../core/api/read-platform-pages';
import { getCampaignDownload } from '../../shared/downloads/campaign-download-api';
import type { CampaignTeam, CampaignUpdate } from '../../shared/teams/campaign-admin.models';
export type { CampaignTeam, CampaignUpdate } from '../../shared/teams/campaign-admin.models';
import * as campaignAdminApi from '../../shared/teams/campaign-admin-api';
import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ReportingService } from '../reporting/reporting.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';

export interface Campaign {
  readonly create_date?: string;
  readonly name?: string;
  readonly tagline?: string;
  readonly description?: string;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly goal_amount?: number;
  readonly amount_raised?: number;
  readonly raised_amount?: number;
  readonly total_amount?: number;
  readonly qrcode_id?: string;
  readonly campaign_id?: string;
  readonly id?: string;
  readonly image?: string;
  readonly image_uri?: string;
  readonly image_url?: string;
  readonly url?: string;
  readonly poster_url?: string;
  readonly qrcode_url?: string;
  readonly campaign_url?: string;
  readonly status?: string;
  readonly status_state?: string;
  readonly state?: string;
  readonly is_published?: boolean;
  readonly published?: boolean;
  readonly has_target_goal?: boolean;
  readonly has_target_timeframe?: boolean;
  readonly show_details?: boolean;
  readonly show_campaign?: boolean;
  readonly social_media_sharing?: boolean;
  readonly video_url?: string;
  readonly call_to_action_buttons?: CampaignCallToActionButtons;
  readonly source_recommendation_id?: string;
  recommendation_id?: string;
  readonly giving_model?: string | null;
  readonly donation_tiers?: readonly unknown[];
}

export interface CampaignCallToActionButtons {
  readonly give_now: boolean;
  readonly recurring_donation: boolean;
  readonly pledge_future_donation: boolean;
  readonly sponsor: boolean;
}

export interface CampaignTeamMember {
  readonly member_id?: string;
  readonly id?: string;
  readonly team_id?: string;
  readonly campaign_id?: string;
  readonly name?: string;
  readonly email?: string;
  readonly create_date?: string;
}

export interface CampaignDetails {
  readonly creation_source?: 'expert' | 'ai_guided';
  readonly campaign_ai_input?: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly start_date: string | null;
  readonly end_date: string | null;
  readonly goal_amount: number;
  readonly image: string;
  readonly image_uri?: string;
  readonly delete_image: boolean;
  readonly has_target_timeframe: boolean;
  readonly has_target_goal: boolean;
  readonly show_details: boolean;
  readonly show_campaign: boolean;
  readonly social_media_sharing: boolean;
  readonly video_url: string;
  readonly call_to_action_buttons: CampaignCallToActionButtons;
  readonly recommendation_id?: string;
  readonly giving_model?: string | null;
  readonly donation_tiers?: readonly unknown[];
}

export interface SaveCampaignRequest {
  readonly account_id: string;
  readonly campaign_id?: string;
  readonly campaign_details: CampaignDetails;
  readonly owner_account_id?: string;
}

@Injectable({ providedIn: 'root' })
export class CampaignService {
  constructor(
    private readonly api: ApiClientService,
    private readonly reporting: ReportingService,
  ) {}

  /** Cross-organization reads use an explicitly platform-authorized endpoint. */
  getPlatformCampaigns(): Observable<PlatformCampaign[]> {
    return readPlatformPages(
      (cursor) =>
        this.api
          .get<PlatformCampaignPage>(
            '/operations/campaigns' + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''),
          )
          .pipe(map(assertApiSuccess), map(validateCampaignPage)),
      (row) => row.campaign_id,
    );
  }

  getPlatformCampaign(campaignId: string): Observable<PlatformCampaign> {
    return this.api
      .get<PlatformCampaign>('/operations/campaigns?campaign_id=' + encodeURIComponent(campaignId))
      .pipe(timeout(30000), map(assertApiSuccess));
  }

  refreshPlatformCampaignPoster(context: CampaignSupportContext, mutationId: string): Observable<CampaignPosterJob> {
    return this.api.post<CampaignPosterJob, object>('/operations/campaigns', {
      operation: 'campaign-poster-refresh', mutation_id: mutationId,
      organization_id: context.organization.organization_id,
      record_id: context.record?.record_id, record_type: context.record?.record_type,
    }).pipe(timeout(30000), map(assertApiSuccess));
  }

  getPlatformCampaignOperation(context: CampaignSupportContext, jobId: string): Observable<CampaignPosterJob> {
    const query = new URLSearchParams({ operation: 'campaign-operation-status', job_id: jobId,
      organization_id: context.organization.organization_id,
      record_id: context.record?.record_id ?? '', record_type: context.record?.record_type ?? '',
    });
    return this.api.get<CampaignPosterJob>('/operations/campaigns?' + query).pipe(timeout(30000), map(assertApiSuccess));
  }

  getPlatformCampaignOverview(months: number, organizationId: string): Observable<CampaignOverview> {
    const query = new URLSearchParams({ operation: 'campaign-overview', months: String(months), organization_id: organizationId });
    return this.api.get<CampaignOverview>('/operations/campaigns?' + query).pipe(timeout(30000), map(assertApiSuccess), map(value => validateOverview(value, months)));
  }

  getPlatformCampaignActivity(organizationId: string, cursor: string): Observable<CampaignActivityPage> {
    const query = new URLSearchParams({ operation: 'campaign-support-activity', organization_id: organizationId, cursor });
    return this.api.get<CampaignActivityPage>('/operations/campaigns?' + query).pipe(timeout(30000), map(assertApiSuccess));
  }

  addPlatformCampaignNote(context: CampaignSupportContext, note: string, mutationId: string): Observable<CampaignSupportActivity> {
    return this.api.post<CampaignSupportActivity, object>('/operations/campaigns', {
      operation: 'campaign-support-note', mutation_id: mutationId, note,
      organization_id: context.organization.organization_id,
      record_id: context.record?.record_id, record_type: context.record?.record_type,
    }).pipe(timeout(30000), map(assertApiSuccess));
  }

  getOrganizationEditorProfile(organizationId: string): Observable<Record<string, any>> {
    return this.api.get<Record<string, any>>('/organization/' + encodeURIComponent(organizationId) + '/profile').pipe(map(assertApiSuccess));
  }

  getPlatformCampaignInventory(filters: CampaignInventoryFilters, channel: 'campaign' | 'event' | 'raffle' | 'auction' | 'store' | 'class' = 'campaign'): Observable<CampaignInventoryPage> {
    const query = new URLSearchParams({ operation: channel + '-inventory' });
    Object.entries(filters).forEach(([key, value]) => query.set(key, String(value)));
    return this.api.get<CampaignInventoryPage>('/operations/campaigns?' + query)
      .pipe(timeout(30000), map(assertApiSuccess), map(page => validateInventory(page, filters, channel)));
  }

  findPlatformCampaignOrganizations(search: string): Observable<{ items: { organization_id: string; name: string; status_state: string }[] }> {
    const query = new URLSearchParams({ operation: 'campaign-organizations', search });
    return this.api.get<{ items: { organization_id: string; name: string; status_state: string }[] }>('/operations/campaigns?' + query)
      .pipe(timeout(30000), map(assertApiSuccess));
  }

  checkPlatformChannelDeletion(record: { organization_id: string; record_id: string; record_type: string }): Observable<{ allowed: boolean; reason: string; organization_id: string; record_id: string; record_type: string }> {
    const mutationId = crypto.randomUUID();
    return completeChannelRemoval(() => this.api.post<{ allowed: boolean; reason: string; organization_id: string; record_id: string; record_type: string }, object>('/operations/campaigns', {
      operation: 'channel-delete-check', mutation_id: mutationId, organization_id: record.organization_id, record_id: record.record_id, record_type: record.record_type,
    }).pipe(map(assertApiSuccess)), record);
  }

  deletePlatformChannel(record: { organization_id: string; record_id: string; record_type: string }, reason: string, mutationId: string): Observable<{ outcome: string; message: string }> {
    return completeChannelRemoval(() => this.api.post<{ outcome: string; message: string }, object>('/operations/campaigns', {
      operation: 'channel-delete', organization_id: record.organization_id, record_id: record.record_id, record_type: record.record_type,
      reason, mutation_id: mutationId,
    }).pipe(map(assertApiSuccess)), record);
  }

  getPlatformSupportContext(organizationId: string, recordId?: string, recordType?: CampaignRecordType): Observable<CampaignSupportContext> {
    const query = new URLSearchParams({ operation: recordType && ['event', 'raffle', 'auction', 'store', 'class'].includes(recordType) ? recordType + '-context' : 'campaign-context', organization_id: organizationId });
    if (recordId && recordType) {
      query.set('record_id', recordId);
      query.set('record_type', recordType);
    }
    return this.api.get<CampaignSupportContext>('/operations/campaigns?' + query)
      .pipe(timeout(30000), map(assertApiSuccess), map(context => validateSupportContext(context, organizationId, recordId, recordType)));
  }

  getTransactionCount(organizationId: string, campaignId: string): Observable<number> {
    const escapeSqlValue = (value: string) => value.replaceAll("'", "''");
    const query = `SELECT count(*) as totalRows FROM transactionreport where campaignId = '${escapeSqlValue(campaignId)}' and organizationid = '${escapeSqlValue(organizationId)}'`;
    return this.reporting.runSql(query).pipe(
      map((response) => {
        const value = response.data_set?.[0]?.['totalrows'];
        const count = value === null || value === undefined || value === '' ? NaN : Number(value);
        if (!Number.isSafeInteger(count) || count < 0) {
          throw new Error('Unable to verify campaign transactions. Please try again.');
        }
        return count;
      }),
    );
  }

  getQRCodeURL(qrcodeId: string): Observable<string> {
    return this.api
      .get<string>(`qrcode/${encodeURIComponent(qrcodeId)}/url`)
      .pipe(map(assertApiSuccess));
  }

  getCampaign(campaignId: string): Observable<Campaign> {
    return this.api.get<Campaign>(`/campaign/${campaignId}`).pipe(map(assertApiSuccess));
  }
  getCampaigns(organizationId: string): Observable<readonly Campaign[]> {
    return this.api
      .get<readonly Campaign[]>(`/${organizationId}/campaigns`)
      .pipe(map(assertApiSuccess));
  }

  createCampaign(
    session: AuthSession,
    request: CampaignDetails,
  ): Observable<Record<string, unknown>> {
    return this.api
      .post<Record<string, unknown>, SaveCampaignRequest>(
        '/campaign',
        this.requestBody(session, request),
      )
      .pipe(map(assertApiSuccess));
  }

  updateCampaign(
    session: AuthSession,
    campaignId: string,
    request: CampaignDetails,
  ): Observable<Record<string, unknown>> {
    return this.api
      .put<Record<string, unknown>, SaveCampaignRequest>(
        `/campaign/${campaignId}`,
        this.requestBody(session, request, campaignId),
      )
      .pipe(map(assertApiSuccess));
  }

  deleteCampaign(campaignId: string): Observable<unknown> {
    return this.api.delete<unknown>(`/campaign/${campaignId}`).pipe(map(assertApiSuccess));
  }

  getCampaignImages(campaignId: string): Observable<unknown> {
    return this.api.get<unknown>(`/campaign/${campaignId}/images`).pipe(map(assertApiSuccess));
  }

  deleteCampaignImage(campaignId: string): Observable<unknown> {
    return this.api.delete<unknown>(`/campaign/${campaignId}/images`).pipe(map(assertApiSuccess));
  }

  generateCampaignRecommendation(
    organizationId: string,
    request: object,
  ): Observable<Record<string, unknown>> {
    return this.api
      .post<Record<string, unknown>, object>(
        `/organization/${organizationId}/generative/ai`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  getCampaignRecommendationStatus(
    organizationId: string,
    recommendationId: string,
  ): Observable<Record<string, unknown>> {
    return this.api
      .get<Record<string, unknown>>(
        `/organization/${organizationId}/generative/ai/status/${recommendationId}`,
      )
      .pipe(map(assertApiSuccess));
  }

  getSponsorPoster(campaignId: string, request: object): Observable<Record<string, unknown>> {
    return this.api
      .post<Record<string, unknown>, object>(`/campaign/${campaignId}/sponsor/poster`, request)
      .pipe(map(assertApiSuccess));
  }

  getSponsorQrCode(campaignId: string, request: object): Observable<Record<string, unknown>> {
    return this.api
      .post<Record<string, unknown>, object>(`/campaign/${campaignId}/sponsor/qrcode`, request)
      .pipe(map(assertApiSuccess));
  }

  getCampaignInfo(campaignId: string): Observable<Record<string, unknown>> {
    return this.api
      .get<Record<string, unknown>>(`/campaign/${campaignId}/info`)
      .pipe(map(assertApiSuccess));
  }

  getCampaignIntakeSettings(campaignId: string): Observable<Record<string, unknown>> {
    return campaignAdminApi.getCampaignIntakeSettings(this.api, campaignId);
  }

  updateCampaignIntakeSettings(campaignId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/campaign/${campaignId}/intakesettings`, request)
      .pipe(map(assertApiSuccess));
  }

  resetCampaignIntakeSettings(campaignId: string): Observable<unknown> {
    return campaignAdminApi.resetCampaignIntakeSettings(this.api, campaignId);
  }

  getDownloadButtonHtml(organizationId: string, campaignId: string): Observable<unknown> {
    return campaignAdminApi.getDownloadButtonHtml(this.api, organizationId, campaignId);
  }

  getDownloadIframeHtml(organizationId: string, campaignId: string): Observable<unknown> {
    return campaignAdminApi.getDownloadIframeHtml(this.api, organizationId, campaignId);
  }

  getOrganizationDownload(
    organizationId: string,
    type: string,
    typeId: string,
  ): Observable<unknown> {
    return getCampaignDownload(this.api, organizationId, type, typeId);
  }

  getCampaignUpdates(campaignId: string): Observable<readonly CampaignUpdate[]> {
    return campaignAdminApi.getCampaignUpdates(this.api, campaignId);
  }

  saveCampaignUpdate(campaignId: string, request: object): Observable<unknown> {
    return campaignAdminApi.saveCampaignUpdate(this.api, campaignId, request);
  }

  updateCampaignUpdate(campaignId: string, updateId: string, request: object): Observable<unknown> {
    return campaignAdminApi.updateCampaignUpdate(this.api, campaignId, updateId, request);
  }

  deleteCampaignUpdate(campaignId: string, updateId: string): Observable<unknown> {
    return campaignAdminApi.deleteCampaignUpdate(this.api, campaignId, updateId);
  }

  addOutsideContribution(campaignId: string, request: object): Observable<unknown> {
    return campaignAdminApi.addOutsideContribution(this.api, campaignId, request);
  }

  getExternalBankAccounts(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/${organizationId}/bank/external-accounts`)
      .pipe(map(assertApiSuccess));
  }
  createExternalBankAccountSession(organizationId: string): Observable<unknown> {
    return this.api
      .post<unknown, null>(`/${organizationId}/bank/external-accounts`, null)
      .pipe(map(assertApiSuccess));
  }
  attachExternalBankAccount(organizationId: string, token: string): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/${organizationId}/bank/external-accounts/attach`, {
        bank_token: token,
      })
      .pipe(map(assertApiSuccess));
  }

  getCampaignTeamDetails(campaignId: string, teamId: string): Observable<CampaignTeam> {
    return campaignAdminApi.getCampaignTeamDetails(this.api, campaignId, teamId);
  }

  getCampaignTeams(campaignId: string): Observable<readonly CampaignTeam[]> {
    return campaignAdminApi.getCampaignTeams(this.api, campaignId);
  }

  saveCampaignTeam(campaignId: string, request: object): Observable<unknown> {
    return campaignAdminApi.saveCampaignTeam(this.api, campaignId, request);
  }

  updateCampaignTeam(campaignId: string, teamId: string, request: object): Observable<unknown> {
    return campaignAdminApi.updateCampaignTeam(this.api, campaignId, teamId, request);
  }

  deleteCampaignTeam(campaignId: string, teamId: string): Observable<unknown> {
    return campaignAdminApi.deleteCampaignTeam(this.api, campaignId, teamId);
  }

  getCampaignTeamMembers(campaignId: string, teamId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/campaign/${campaignId}/teams/${teamId}/members`)
      .pipe(map(assertApiSuccess));
  }

  addCampaignTeamMember(campaignId: string, teamId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/campaign/${campaignId}/teams/${teamId}/members`, request)
      .pipe(map(assertApiSuccess));
  }

  updateCampaignTeamMember(
    campaignId: string,
    teamId: string,
    memberId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/campaign/${campaignId}/teams/${teamId}/members/${memberId}`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteCampaignTeamMember(
    campaignId: string,
    teamId: string,
    memberId: string,
  ): Observable<unknown> {
    return this.api
      .delete<unknown>(`/campaign/${campaignId}/teams/${teamId}/members/${memberId}`)
      .pipe(map(assertApiSuccess));
  }

  sendCampaignTeamMemberInvite(
    campaignId: string,
    teamId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/campaign/${campaignId}/teams/${teamId}/invite`, request)
      .pipe(map(assertApiSuccess));
  }

  getCampaignTeamDashboardInfo(campaignId: string, teamId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/campaign/${campaignId}/teams/${teamId}/dashboard/info`)
      .pipe(map(assertApiSuccess));
  }

  getPayerCoverAmountFee(organizationId: string, channel: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/coverfees/${channel}`)
      .pipe(map(assertApiSuccess));
  }

  private requestBody(session: AuthSession, campaignDetails: CampaignDetails,campaignId?: string,): SaveCampaignRequest {
    const body: SaveCampaignRequest = {
      account_id: session.accountId,
      ...(campaignId ? { campaign_id: campaignId } : {}),
      campaign_details: campaignDetails,
    };

    if (session.accountType.toLowerCase() === 'staff' && session.organizationId) {
      return {
        ...body,
        owner_account_id: session.organizationId,
      };
    }

    return body;
  }
}
