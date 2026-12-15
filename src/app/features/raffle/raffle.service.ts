import { RaffleBundleDefinition } from './raffle-bundle-validation';
import { registrationFieldsFromResponse } from '../../shared/registration-additional-info/registration-field-request';
import {
  registrationFieldChange,
  registrationFieldRequest,
} from '../../shared/registration-additional-info/registration-field-request';
import * as promoCodeApi from '../../shared/promo-codes/promo-code-api';

export { arrayFromApi, objectFromApi } from '../../core/api/api-response';
import { assertApiSuccess } from '../../core/api/api-response';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { EventService } from '../event/event.service';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface RaffleRecord {
  readonly raffle_bundles?: RaffleBundleDefinition[];
  readonly require_additional_info?: boolean;
  readonly data_fields?: readonly unknown[];
  readonly event_id?: string;
  readonly raffle_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly campaign_id?: string;
  readonly campaign_name?: string;
  readonly event_datetime?: string;
  readonly event_datetime_str?: string;
  readonly drawing_datetime?: string;
  readonly drawing_datetime_str?: string;
  readonly drawing_level?: string;
  readonly price?: number;
  readonly description?: string;
  readonly image?: string;
  readonly image_url?: string;
  readonly image_uri?: string;
  readonly video_url?: string;
  readonly open?: boolean;
  readonly status_state?: string;
  readonly do_physically?: boolean;
  readonly requires_location?: boolean;
  readonly location_name?: string;
  readonly location?: RaffleAddress;
  readonly qrcode_id?: string;
  readonly qrcode_url?: string;
}

export interface RaffleAddress {
  readonly street_1?: string;
  readonly street_2?: string;
  readonly country_code?: string;
  readonly state?: string;
  readonly city?: string;
  readonly postal_code?: string;
}

export interface RafflePrize {
  readonly raffle_prize_id?: string;
  readonly prize_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly prize_value?: number;
  readonly quantity?: number;
  readonly available_quantity?: number;
  readonly sponsored_by?: string;
  readonly disclaimer?: string;
  readonly image?: string;
  readonly image_url?: string;
  readonly image_uri?: string;
  readonly video_url?: string;
  readonly default?: boolean;
}

export interface RaffleWinner {
  readonly event_id?: string;
  readonly raffle_prize_id?: string;
  readonly raffle_ticket_id?: string;
  readonly raffle_drawing_id?: string;
  readonly drawing_id?: string;
  readonly id?: string;
  readonly prize_name?: string;
  readonly ticket_number?: string;
  readonly status_state?: string;
  readonly winner_contact_info?: {
    readonly first_name?: string;
    readonly last_name?: string;
    readonly email?: string;
    readonly phone?: string;
  };
  readonly prizeDetails?: RafflePrize;
}

export interface RaffleOrder {
  readonly raffle_order_id?: string;
  readonly order_id?: string;
  readonly id?: string;
  readonly order_number?: string;
  readonly date?: string;
  readonly date_str?: string;
  readonly status_state?: string;
  readonly email?: string;
  readonly notes?: string;
  readonly total_amount?: number;
}

export interface RafflePromoCode {
  readonly promo_code_id?: string;
  readonly id?: string;
  readonly code?: string;
  readonly promocode?: string;
  readonly promo_type?: string;
  readonly type?: string;
  readonly type_value?: number;
  readonly description?: string;
  readonly raffles?: string;
  readonly applicableItems?: unknown;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly status_state?: string;
  readonly activate_code?: boolean;
}

@Injectable({ providedIn: 'root' })
export class RaffleService {
  private readonly support = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  private readonly fields = inject(EventService);
  constructor(private readonly api: ApiClientService) {}

  // These channels expose data requests through their existing detail/update APIs.
  getRegistrationFields(organizationId: string, moduleId: string): Observable<unknown> {
    if (this.support) return this.fields.getRegistrationFields(organizationId, moduleId);
    return this.getOrganizationRaffleDetails(organizationId, moduleId).pipe(
      map((response) => registrationFieldsFromResponse(response, 'raffle', 'event', 'storefront')),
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
    return this.updateOrganizationRaffle(organizationId, moduleId, request);
  }

  getOrganizationRaffles(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/raffles`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationRaffleDetails(organizationId: string, raffleId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/raffles/${raffleId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationRaffle(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/raffles`, request)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationRaffle(
    organizationId: string,
    raffleId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/organization/${organizationId}/raffles/${raffleId}`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationRaffle(organizationId: string, raffleId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/raffles/${raffleId}`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationRafflePrizes(organizationId: string, raffleId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/raffles/${raffleId}/prizes`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationRafflePrizeDetails(
    organizationId: string,
    raffleId: string,
    prizeId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationRafflePrize(
    organizationId: string,
    raffleId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/raffles/${raffleId}/prizes`, request)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationRafflePrize(
    organizationId: string,
    raffleId: string,
    prizeId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationRafflePrize(
    organizationId: string,
    raffleId: string,
    prizeId: string,
  ): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}`)
      .pipe(map(assertApiSuccess));
  }

  drawRafflePrize(
    organizationId: string,
    raffleId: string,
    prizeId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .post<unknown, object>(
        `/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}/drawing`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  getOrganizationRaffleOrders(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/raffles/orders`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationRaffleWinners(organizationId: string, raffleId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/raffles/${raffleId}/winners`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationRaffleWinnerDetails(
    organizationId: string,
    raffleId: string,
    drawingId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/raffles/${raffleId}/drawings/${drawingId}`)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationRaffleWinner(
    organizationId: string,
    raffleId: string,
    prizeId: string,
    drawingId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}/drawing/${drawingId}`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  getOrganizationPromoCodes(organizationId: string): Observable<unknown> {
    return promoCodeApi.getOrganizationPromoCodes(this.api, organizationId);
  }

  getOrganizationPromoCodeDetails(
    organizationId: string,
    promoCodeId: string,
  ): Observable<unknown> {
    return promoCodeApi.getOrganizationPromoCodeDetails(this.api, organizationId, promoCodeId);
  }

  saveOrganizationPromoCode(organizationId: string, request: object): Observable<unknown> {
    return promoCodeApi.saveOrganizationPromoCode(this.api, organizationId, request);
  }

  updateOrganizationPromoCode(
    organizationId: string,
    promoCodeId: string,
    request: object,
  ): Observable<unknown> {
    return promoCodeApi.updateOrganizationPromoCode(this.api, organizationId, promoCodeId, request);
  }

  deleteOrganizationPromoCode(organizationId: string, promoCodeId: string): Observable<unknown> {
    return promoCodeApi.deleteOrganizationPromoCode(this.api, organizationId, promoCodeId);
  }
}
