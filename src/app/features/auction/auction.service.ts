import { registrationFieldsFromResponse } from '../../shared/registration-additional-info/registration-field-request';
import {
  registrationFieldChange,
  registrationFieldRequest,
} from '../../shared/registration-additional-info/registration-field-request';

export { arrayFromApi, objectFromApi } from '../../core/api/api-response';
import { assertApiSuccess } from '../../core/api/api-response';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { EventService } from '../event/event.service';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface AuctionRecord {
  readonly require_additional_info?: boolean;
  readonly data_fields?: readonly unknown[];
  readonly event_id?: string;
  readonly auction_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly campaign_id?: string;
  readonly campaign_name?: string;
  readonly event_datetime?: string;
  readonly event_datetime_str?: string;
  readonly drawing_datetime?: string;
  readonly drawing_datetime_str?: string;
  readonly description?: string;
  readonly image?: string;
  readonly image_url?: string;
  readonly image_uri?: string;
  readonly video_url?: string;
  readonly open?: boolean;
  readonly has_winner?: boolean;
  readonly requires_location?: boolean;
  readonly location_name?: string;
  readonly location?: AuctionAddress;
  readonly qrcode_id?: string;
  readonly qrcode_url?: string;
}

export interface AuctionAddress {
  readonly street_1?: string;
  readonly street_2?: string;
  readonly country_code?: string;
  readonly state?: string;
  readonly city?: string;
  readonly postal_code?: string;
}

export interface AuctionItem {
  readonly auction_item_id?: string;
  readonly item_id?: string;
  readonly id?: string;
  readonly event_id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly category?: string;
  readonly sellby?: string;
  readonly condition?: string;
  readonly terms?: string;
  readonly image?: string;
  readonly image_url?: string;
  readonly image_uri?: string;
  readonly video_url?: string;
  readonly start_price?: number;
  readonly current_price?: number;
  readonly increment_price?: number;
  readonly estimated_value?: number;
  readonly estimate_price?: number;
  readonly reserve_price?: number;
  readonly start_datetime?: string;
  readonly start_datetime_str?: string;
  readonly end_datetime?: string;
  readonly end_datetime_str?: string;
  readonly status_state?: string;
  readonly silent?: boolean;
  readonly winner_contact_info?: AuctionWinnerContact;
}

export interface AuctionBidSummary {
  readonly total_bids?: number;
  readonly highest_bid_amount?: number;
}

export interface AuctionWinnerContact {
  readonly first_name?: string;
  readonly last_name?: string;
  readonly email?: string;
  readonly phone?: string;
  readonly profile_imageurl?: string;
}

@Injectable({ providedIn: 'root' })
export class AuctionService {
  private readonly support = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  private readonly fields = inject(EventService);
  constructor(private readonly api: ApiClientService) {}

  // These channels expose data requests through their existing detail/update APIs.
  getRegistrationFields(organizationId: string, moduleId: string): Observable<unknown> {
    if (this.support) return this.fields.getRegistrationFields(organizationId, moduleId);
    return this.getOrganizationAuctionDetails(organizationId, moduleId).pipe(
      map((response) => registrationFieldsFromResponse(response, 'auction', 'event', 'storefront')),
    );
  }

  saveRegistrationField(
    organizationId: string,
    moduleId: string,
    body: Record<string, unknown>,
  ): Observable<unknown> {
    if (this.support) return this.fields.saveRegistrationField(organizationId, moduleId, body);
    return this.changeRegistrationFields(
      organizationId,
      moduleId,
      registrationFieldChange('create', body['datafield']),
    );
  }

  updateRegistrationFields(
    organizationId: string,
    moduleId: string,
    body: Record<string, unknown>,
  ): Observable<unknown> {
    if (this.support) return this.fields.updateRegistrationFields(organizationId, moduleId, body);
    return this.changeRegistrationFields(
      organizationId,
      moduleId,
      registrationFieldChange('update', body['datafields']),
    );
  }

  deleteRegistrationField(
    organizationId: string,
    moduleId: string,
    fieldId: string,
  ): Observable<unknown> {
    if (this.support) return this.fields.deleteRegistrationField(organizationId, moduleId, fieldId);
    return this.changeRegistrationFields(
      organizationId,
      moduleId,
      registrationFieldChange('delete', fieldId),
    );
  }

  private changeRegistrationFields(
    organizationId: string,
    moduleId: string,
    change: object,
  ): Observable<unknown> {
    const request = registrationFieldRequest(organizationId, moduleId, 'event_id', change);
    return this.updateOrganizationAuction(organizationId, moduleId, request);
  }

  getOrganizationAuctions(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/auctions/all`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationAuctionDetails(organizationId: string, auctionId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/auctions/${auctionId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationAuction(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/auctions`, request)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationAuction(
    organizationId: string,
    auctionId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/organization/${organizationId}/auctions/${auctionId}`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationAuction(organizationId: string, auctionId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/auctions/${auctionId}`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationAuctionItems(organizationId: string, auctionId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/auctions/${auctionId}/items`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationAuctionItemDetails(
    organizationId: string,
    auctionId: string,
    itemId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/auctions/${auctionId}/items/${itemId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationAuctionItem(
    organizationId: string,
    auctionId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/auctions/${auctionId}/items`, request)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationAuctionItem(
    organizationId: string,
    auctionId: string,
    itemId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/auctions/${auctionId}/items/${itemId}`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationAuctionItem(
    organizationId: string,
    auctionId: string,
    itemId: string,
  ): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/auctions/${auctionId}/items/${itemId}`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationAuctionItemBids(
    organizationId: string,
    auctionId: string,
    itemId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/auctions/${auctionId}/items/${itemId}/bids`)
      .pipe(map(assertApiSuccess));
  }
}
