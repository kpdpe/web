import { getCampaignDownload } from '../../shared/downloads/campaign-download-api';
import type { CampaignTeam, CampaignUpdate } from '../../shared/teams/campaign-admin.models';
export type { CampaignTeam, CampaignUpdate } from '../../shared/teams/campaign-admin.models';
import * as campaignAdminApi from '../../shared/teams/campaign-admin-api';
import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface OrganizationProfile {
  readonly display_name?: string;
  readonly tag_line?: string;
  readonly video_url?: string;
  readonly description?: string;
  readonly image_url?: string;
  readonly logo_image_url?: string;
  readonly call_to_action_buttons?: {
    readonly give_now?: boolean;
    readonly recurring_donation?: boolean;
    readonly pledge_future_donation?: boolean;
    readonly sponsor?: boolean;
  };
}

export interface OrganizationDashboardInfo {
  readonly open_campaigns?: readonly {
    qrcode_id?: string;
    campaign?: string;
  }[];
  readonly selected_campaign?: {
    readonly campaign_id?: string;
    readonly qrcode_id?: string;
  };
  readonly campaign_id?: string;
  readonly qrcode_id?: string;
  readonly general_fund_qrcode_id?: string;
}

export interface BulletinImage {
  readonly ImageID?: string;
  readonly Url?: string;
}

export interface BulletinImageResponse {
  readonly images?: readonly BulletinImage[];
}

export interface BulletinVideo {
  readonly video_link_id?: string;
  readonly video_url?: string;
  readonly name?: string;
  readonly description?: string;
}

export interface CommunityRow {
  readonly account_id?: string;
  readonly community_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly community_name?: string;
  readonly display_name?: string;
  readonly organization_name?: string;
  readonly nonprofit_name?: string;
  readonly description?: string;
  readonly ein?: string;
  readonly EIN?: string;
}

export interface OrganizationProfileUpdate {
  readonly display_name: string;
  readonly tag_line: string;
  readonly video_url: string;
  readonly description: string;
  readonly image: string;
  readonly logo_image: string;
  readonly delete_image: boolean;
  readonly delete_logo_image: boolean;
  readonly call_to_action_buttons: {
    readonly give_now: boolean;
    readonly recurring_donation: boolean;
    readonly pledge_future_donation: boolean;
    readonly sponsor: boolean;
  };
}

@Injectable({ providedIn: 'root' })
export class HomePageConfigurationService {
  private readonly api = inject(ApiClientService);

  getDashboardInfo(organizationId: string): Observable<OrganizationDashboardInfo> {
    return this.api
      .get<OrganizationDashboardInfo>(`/organization/${organizationId}/dashboard/info`)
      .pipe(map(assertApiSuccess));
  }

  getProfile(organizationId: string): Observable<OrganizationProfile> {
    return this.api
      .get<OrganizationProfile>(`/organization/${organizationId}/profile`)
      .pipe(map(assertApiSuccess));
  }

  updateProfile(organizationId: string, profile: OrganizationProfileUpdate): Observable<unknown> {
    return this.api
      .put<unknown, { account_id: string; organization_profile: OrganizationProfileUpdate }>(
        `/organization/${organizationId}`,
        {
          account_id: organizationId,
          organization_profile: profile,
        },
      )
      .pipe(map(assertApiSuccess));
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

  getIntakeSettings(campaignId: string): Observable<Record<string, unknown>> {
    return campaignAdminApi.getCampaignIntakeSettings(this.api, campaignId);
  }

  updateIntakeSettings(
    campaignId: string,
    intakeSettings: Record<string, unknown>,
  ): Observable<unknown> {
    return this.api
      .put<unknown, { intake_settings: Record<string, unknown> }>(
        `/campaign/${campaignId}/intakesettings`,
        {
          intake_settings: intakeSettings,
        },
      )
      .pipe(map(assertApiSuccess));
  }

  resetIntakeSettings(campaignId: string): Observable<unknown> {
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
    return getCampaignDownload(this.api, organizationId, type, typeId, 'organization-dashboard');
  }

  getBulletinImages(organizationId: string): Observable<BulletinImageResponse> {
    return this.api
      .get<BulletinImageResponse>(`/organization/${organizationId}/bulletin/images`)
      .pipe(map(assertApiSuccess));
  }

  uploadBulletinImage(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/bulletin/images`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteBulletinImage(organizationId: string, imageId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/bulletin/images/${imageId}`)
      .pipe(map(assertApiSuccess));
  }

  getBulletinVideos(organizationId: string): Observable<readonly BulletinVideo[]> {
    return this.api
      .get<readonly BulletinVideo[]>(`/organization/${organizationId}/bulletin/videos`)
      .pipe(map(assertApiSuccess));
  }

  uploadBulletinVideo(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/bulletin/videos`, request)
      .pipe(map(assertApiSuccess));
  }

  updateBulletinVideo(
    organizationId: string,
    videoId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/organization/${organizationId}/bulletin/videos/${videoId}`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteBulletinVideo(organizationId: string, videoId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/bulletin/videos/${videoId}`)
      .pipe(map(assertApiSuccess));
  }

  addOutsideContribution(campaignId: string, request: object): Observable<unknown> {
    return campaignAdminApi.addOutsideContribution(this.api, campaignId, request);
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

  getAllCommunities(status = 'active'): Observable<readonly CommunityRow[]> {
    return this.api
      .get<readonly CommunityRow[]>(`/organization/communities/${status}`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationCommunityJoinedList(organizationId: string): Observable<readonly CommunityRow[]> {
    return this.api
      .get<readonly CommunityRow[]>(`/organization/${organizationId}/member/communities`)
      .pipe(map(assertApiSuccess));
  }

  joinCommunityRequestForCommunity(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/organization/${organizationId}/member/communities`, request)
      .pipe(map(assertApiSuccess));
  }

  optOutOfCommunity(
    ownerOrganizationId: string,
    communityId: string,
    memberOrganizationId: string,
  ): Observable<unknown> {
    return this.api
      .delete<unknown>(
        `/organization/${ownerOrganizationId}/community/${communityId}/member/${memberOrganizationId}`,
      )
      .pipe(map(assertApiSuccess));
  }
}
