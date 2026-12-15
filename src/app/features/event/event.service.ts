import * as promoCodeApi from '../../shared/promo-codes/promo-code-api';
import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface EventRecord {
  readonly event_id?: string;
  readonly event_type?: string;
  readonly id?: string;
  readonly name?: string;
  readonly campaign_name?: string;
  readonly campaign_id?: string;
  readonly event_datetime?: string;
  readonly event_end_datetime?: string;
  readonly recurring_end_datetime?: string;
  readonly require_additional_info?: boolean;
  readonly recurring_settings?: {
    frequency?: string;
    days_in_week?: number[];
    recurring_interval?: number;
    recurring_end_date?: string;
  };
  readonly event_datetime_str?: string;
  readonly event_start_date?: string;
  readonly event_start_time?: string;
  readonly event_end_date?: string;
  readonly event_end_time?: string;
  readonly recurrence?: string;
  readonly location_name?: string;
  readonly location?: EventAddress;
  readonly description?: string;
  readonly image?: string;
  readonly image_url?: string;
  readonly image_uri?: string;
  readonly video_url?: string;
  readonly qrcode_id?: string;
  readonly qrcode_url?: string;
  readonly open?: boolean;
  readonly required_additional_info?: boolean;
}

export interface EventAddress {
  readonly street_1?: string;
  readonly street_2?: string;
  readonly country_code?: string;
  readonly state?: string;
  readonly city?: string;
  readonly postal_code?: string;
}

export interface EventAttribute {
  readonly default?: boolean;
  readonly ticket_attribute_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly label?: string;
  readonly max_capacity?: number;
}

export interface EventTicketType {
  readonly require_additional_info?: boolean;
  readonly ticket_type_id?: string;
  readonly id?: string;
  readonly ticket_event_id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly ticket_attribute_id?: string;
  readonly ticket_attribute?: EventAttribute;
  readonly admission_format?: string;
  readonly price?: number;
  readonly max_capacity?: number;
  readonly min_allowed?: number;
  readonly max_allowed?: number;
  readonly available?: boolean;
  readonly required_additional_info?: boolean;
  readonly has_price_categories?: boolean;
  readonly price_categories?: readonly EventPriceCategory[];
  readonly default?: boolean;
}

export interface EventPriceCategory {
  readonly price_category_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly price?: number;
}

export interface EventOrder {
  readonly ticket_order_id?: string;
  readonly order_id?: string;
  readonly id?: string;
  readonly order_number?: string;
  readonly date?: string;
  readonly date_str?: string;
  readonly status_state?: string;
  readonly email?: string;
  readonly notes?: string;
  readonly total_amount?: number;
  readonly purchased_items?: readonly unknown[];
  readonly additional_info?: readonly unknown[];
}

export interface EventPromoCode {
  readonly promo_code_id?: string;
  readonly id?: string;
  readonly code?: string;
  readonly promocode?: string;
  readonly promo_type?: string;
  readonly type?: string;
  readonly type_value?: number;
  readonly description?: string;
  readonly events?: string;
  readonly applicableItems?: unknown;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly status_state?: string;
  readonly activate_code?: boolean;
}

@Injectable({ providedIn: 'root' })
export class EventService {
  constructor(private readonly api: ApiClientService) {}

  getRegistrationFields(organizationId: string, moduleId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/ticket/event/${encodeURIComponent(moduleId)}/fields`)
      .pipe(map(assertApiSuccess));
  }

  saveRegistrationField(
    organizationId: string,
    moduleId: string,
    request: Record<string, unknown>,
  ): Observable<unknown> {
    return this.api
      .post<unknown, Record<string, unknown>>(
        `/ticket/event/${encodeURIComponent(moduleId)}/fields`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  updateRegistrationFields(
    organizationId: string,
    moduleId: string,
    request: Record<string, unknown>,
  ): Observable<unknown> {
    return this.api
      .put<unknown, Record<string, unknown>>(
        `/ticket/event/${encodeURIComponent(moduleId)}/fields`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  deleteRegistrationField(
    organizationId: string,
    moduleId: string,
    fieldId: string,
  ): Observable<unknown> {
    return this.api
      .delete<unknown>(
        `/ticket/event/${encodeURIComponent(moduleId)}/fields/${encodeURIComponent(fieldId)}`,
      )
      .pipe(map(assertApiSuccess));
  }

  getOrganizationEvents(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/tickets`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationEventDetails(organizationId: string, eventId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/tickets/${eventId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationEvent(request: object): Observable<unknown> {
    return this.api.post<unknown, object>('/ticket/event', request).pipe(map(assertApiSuccess));
  }

  updateOrganizationEvent(eventId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/ticket/event/${eventId}`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationEvent(eventId: string): Observable<unknown> {
    return this.api.delete<unknown>(`/ticket/event/${eventId}`).pipe(map(assertApiSuccess));
  }

  getOrganizationEventAttributes(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/ticketattributes`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationEventAttributeDetails(
    organizationId: string,
    attributeId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/ticketattributes/${attributeId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationEventAttribute(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/ticketattributes`, request)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationEventAttribute(
    organizationId: string,
    attributeId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/ticketattributes/${attributeId}`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationEventAttribute(
    organizationId: string,
    attributeId: string,
  ): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/ticketattributes/${attributeId}`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationEventTicketTypes(eventId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/ticket/event/${eventId}/tickettypes`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationEventTicketTypeDetails(
    eventId: string,
    ticketTypeId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/ticket/event/${eventId}/tickettypes/${ticketTypeId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationEventTicketType(eventId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/ticket/event/${eventId}/tickettypes`, request)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationEventTicketType(
    eventId: string,
    ticketTypeId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/ticket/event/${eventId}/tickettypes/${ticketTypeId}`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationEventTicketType(eventId: string, ticketTypeId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/ticket/event/${eventId}/tickettypes/${ticketTypeId}`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationEventPriceCategories(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/ticketcategories`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationEventPriceCategoryDetails(
    organizationId: string,
    priceCategoryId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/ticketcategories/${priceCategoryId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationEventPriceCategory(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/ticketcategories`, request)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationEventPriceCategory(
    organizationId: string,
    priceCategoryId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/ticketcategories/${priceCategoryId}`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationEventPriceCategory(
    organizationId: string,
    priceCategoryId: string,
  ): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/ticketcategories/${priceCategoryId}`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationEventOrders(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/ticketorders`)
      .pipe(map(assertApiSuccess));
  }

  getEventOrderDetails(orderId: string): Observable<unknown> {
    return this.api.get<unknown>(`/ticket/event/order/${orderId}`).pipe(map(assertApiSuccess));
  }

  updateEventOrderDetails(orderId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/ticket/event/order/${orderId}`, request)
      .pipe(map(assertApiSuccess));
  }

  getTicketStatus(ticketId: string): Observable<unknown> {
    return this.api.get<unknown>(`/ticket/${ticketId}/info`).pipe(map(assertApiSuccess));
  }

  updateTicketStatus(ticketId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/ticket/${ticketId}/info`, request)
      .pipe(map(assertApiSuccess));
  }

  getEventFields(eventId: string): Observable<unknown> {
    return this.api.get<unknown>(`/ticket/event/${eventId}/fields`).pipe(map(assertApiSuccess));
  }

  saveEventFields(eventId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/ticket/event/${eventId}/fields`, request)
      .pipe(map(assertApiSuccess));
  }

  updateEventFields(eventId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/ticket/event/${eventId}/fields`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteEventField(eventId: string, fieldId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/ticket/event/${eventId}/fields/${fieldId}`)
      .pipe(map(assertApiSuccess));
  }

  getEventTicketTypeFields(eventId: string, ticketTypeId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/ticket/event/${eventId}/tickettypes/${ticketTypeId}/fields`)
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

export { arrayFromApi, objectFromApi } from '../../core/api/api-response';
