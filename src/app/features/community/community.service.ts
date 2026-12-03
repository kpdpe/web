import { runSqlQuery } from '../../core/api/sql-query';
import { recordFromApi as objectFromApi } from '../../core/api/api-response';
export { recordFromApi as objectFromApi } from '../../core/api/api-response';
export { arrayFromApi } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface CommunityInfo {
  readonly account_id?: string;
  readonly community_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly displayName?: string;
  readonly tagline?: string;
  readonly video_url?: string;
  readonly description?: string;
  readonly image_url?: string;
  readonly create_date?: string;
  readonly last_update?: string;
}

export interface CommunityMember {
  readonly community_member_id?: string;
  readonly organization_id?: string;
  readonly organization_name?: string;
  readonly ein?: string;
  readonly email?: string;
}

export interface CommunityArtifact {
  readonly community_artifact_id?: string;
  readonly artifact_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly artifact_url?: string;
  readonly image_url?: string;
  readonly video_url?: string;
}

export interface CommunitySpotlight {
  readonly spotlight_item_id?: string;
  readonly campaign_id?: string;
  readonly id?: string;
  readonly campaign_name?: string;
  readonly name?: string;
  readonly description?: string;
  readonly image_url?: string;
}

export interface SqlResponse {
  readonly execution_status?: string;
  readonly data_set?: readonly Record<string, unknown>[];
}

@Injectable({ providedIn: 'root' })
export class CommunityService {
  constructor(private readonly api: ApiClientService) {}

  getCommunityByOrganizationId(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/community`);
  }

  getCommunityInfo(organizationId: string, communityId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/community/${communityId}`);
  }

  saveCommunityInfo(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/community`, request);
  }

  updateCommunityInfo(
    organizationId: string,
    communityId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/community/${communityId}`,
      request,
    );
  }

  getOrganizationProfile(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/profile`);
  }

  imageUrlToBase64(request: object): Observable<unknown> {
    return this.api.post<unknown, object>('utility/image2string', request);
  }

  sendEmailInvitations(
    organizationId: string,
    communityId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/community/${communityId}/member/invite`,
      request,
    );
  }

  saveCommunityMember(
    ownerOrganizationId: string,
    communityId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${ownerOrganizationId}/community/${communityId}/member`,
      request,
    );
  }

  getCommunityMembers(organizationId: string, communityId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/community/${communityId}/member`);
  }

  deleteCommunityMembers(
    organizationId: string,
    communityId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.requestWithBody<unknown>(
      'DELETE',
      `organization/${organizationId}/community/${communityId}/member`,
      request,
    );
  }

  getBulletinByOrganizationIds(
    organizationId: string,
    communityId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/community/${communityId}/member/artifacts`,
      request,
    );
  }

  getBulletinForCommunity(
    organizationId: string,
    communityId: string,
    type: string,
  ): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/community/${communityId}/artifacts/${type}`,
    );
  }

  saveBulletinForCommunity(
    organizationId: string,
    communityId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/community/${communityId}/artifacts`,
      request,
    );
  }

  deleteBulletinForCommunity(
    organizationId: string,
    communityId: string,
    type: string,
    id: string,
  ): Observable<unknown> {
    return this.api.delete<unknown>(
      `organization/${organizationId}/community/${communityId}/artifacts/${type}/${id}`,
    );
  }

  getSpotlightForCommunity(organizationId: string, communityId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/community/${communityId}/spotlights`,
    );
  }

  getSpotlightCampaignByOrganizationIds(
    organizationId: string,
    communityId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/community/${communityId}/member/spotlights`,
      request,
    );
  }

  saveSpotlightCampaignForCommunity(
    organizationId: string,
    communityId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/community/${communityId}/spotlights`,
      request,
    );
  }

  deleteSpotlightCampaignForCommunity(
    organizationId: string,
    communityId: string,
    id: string,
  ): Observable<unknown> {
    return this.api.delete<unknown>(
      `organization/${organizationId}/community/${communityId}/spotlights/${id}`,
    );
  }

  getAllCommunities(status = 'active'): Observable<unknown> {
    return this.api.get<unknown>(`organization/communities/${status}`);
  }

  getOrganizationCommunityJoinedList(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/member/communities`);
  }

  joinCommunityRequestForCommunity(organizationId: string, request: object): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/member/communities`,
      request,
    );
  }

  optOutOfCommunity(
    ownerOrganizationId: string,
    communityId: string,
    memberOrganizationId: string,
  ): Observable<unknown> {
    return this.api.delete<unknown>(
      `organization/${ownerOrganizationId}/community/${communityId}/member/${memberOrganizationId}`,
    );
  }

  createAccountMessage(request: object): Observable<unknown> {
    return this.api.post<unknown, object>('account/message', request);
  }

  runSql(sql: string): Observable<SqlResponse> {
    return runSqlQuery(this.api, sql);
  }
}
