import * as promoCodeApi from '../../shared/promo-codes/promo-code-api';
export { arrayFromApi, objectFromApi } from '../../core/api/api-response';
import { ClassSchedule } from './class-schedule';
import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface ClassRecord {
  readonly end_date?: string;
  readonly schedule?: ClassSchedule;
  readonly require_additional_info?: boolean;
  readonly require_transportation_service?: boolean;
  readonly transportation_service_ids?: readonly string[];
  readonly transportation_notification_offset?: number;
  readonly staff_id?: string;
  readonly disclaimer?: string;
  readonly class_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly campaign_id?: string;
  readonly campaign_name?: string;
  readonly class_datetime_str?: string;
  readonly class_start_time?: string;
  readonly class_end_time?: string;
  readonly start_date?: string;
  readonly class_end_date?: string;
  readonly recurring_end_datetime?: string;
  readonly recurrence?: string;
  readonly price?: number;
  readonly max_capacity?: number;
  readonly description?: string;
  readonly instructor?: string;
  readonly video_url?: string;
  readonly image_url?: string;
  readonly image_uri?: string;
  readonly location_name?: string;
  readonly location?: ClassAddress;
  readonly open?: boolean;
  readonly qrcode_url?: string;
  readonly required_additional_info?: boolean;
  readonly required_transportation_info?: boolean;
}

export interface ClassAddress {
  readonly street_1?: string;
  readonly street_2?: string;
  readonly country_code?: string;
  readonly state?: string;
  readonly city?: string;
  readonly postal_code?: string;
}

export interface ClassEnrollment {
  readonly class_id?: string;
  readonly name?: string;
  readonly class_name?: string;
  readonly class_date_time_str?: string;
  readonly signup_count?: number;
  readonly available_capacity?: number;
}

export interface ClassOrder {
  readonly signup_order_id?: string;
  readonly order_id?: string;
  readonly id?: string;
  readonly order_number?: string;
  readonly status_state?: string;
  readonly email?: string;
  readonly notes?: string;
  readonly total_amount?: number;
  readonly signup_items?: readonly unknown[];
}

export interface ClassPromoCode {
  readonly promo_code_id?: string;
  readonly id?: string;
  readonly code?: string;
  readonly promo_code?: string;
  readonly promocode?: string;
  readonly promo_type?: string;
  readonly type?: string;
  readonly type_value?: number;
  readonly description?: string;
  readonly applicable_classes?: unknown;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly status_state?: string;
  readonly activate_code?: boolean;
}

export interface TransportationService {
  readonly transportation_service_id?: string;
  readonly id?: string;
  readonly company?: string;
  readonly companyEmail?: string;
  readonly companyPhone?: string;
  readonly contact_info?: {
    readonly email?: string;
    readonly phone?: string;
    readonly address?: ClassAddress;
  };
}

export interface ScheduledPickup {
  readonly pickup_id?: string;
  readonly active_class_id?: string;
  readonly contact_information_name?: string;
  readonly contact_information_email?: string;
  readonly transportation_contact_info_name?: string;
  readonly transportation_contact_info_email?: string;
  readonly transportation_contact_info_phone?: string;
  readonly status_state?: string;
}

@Injectable({ providedIn: 'root' })
export class ClassService {
  constructor(private readonly api: ApiClientService) {}

  getRegistrationFields(organizationId: string, moduleId: string): Observable<unknown> {
    return this.api
      .get<unknown>(
        `/organization/${encodeURIComponent(organizationId)}/classes/${encodeURIComponent(moduleId)}/fields`,
      )
      .pipe(map(assertApiSuccess));
  }

  saveRegistrationField(
    organizationId: string,
    moduleId: string,
    request: Record<string, unknown>,
  ): Observable<unknown> {
    return this.api
      .post<unknown, Record<string, unknown>>(
        `/organization/${encodeURIComponent(organizationId)}/classes/${encodeURIComponent(moduleId)}/fields`,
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
        `/organization/${encodeURIComponent(organizationId)}/classes/${encodeURIComponent(moduleId)}/fields`,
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
        `/organization/${encodeURIComponent(organizationId)}/classes/${encodeURIComponent(moduleId)}/fields/${encodeURIComponent(fieldId)}`,
      )
      .pipe(map(assertApiSuccess));
  }

  getOrganizationClasses(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/classes`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationClassDetails(organizationId: string, classId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/classes/${classId}`)
      .pipe(map(assertApiSuccess));
  }

  saveOrganizationClass(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/classes`, request)
      .pipe(map(assertApiSuccess));
  }

  updateOrganizationClass(
    organizationId: string,
    classId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/organization/${organizationId}/classes/${classId}`, request)
      .pipe(map(assertApiSuccess));
  }

  deleteOrganizationClass(organizationId: string, classId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/classes/${classId}`)
      .pipe(map(assertApiSuccess));
  }

  getClassAttendees(
    organizationId: string,
    classId: string,
    request: object = {},
  ): Observable<unknown> {
    return this.api
      .post<unknown, object>(
        `/organization/${organizationId}/classes/${classId}/attendees`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  getOrganizationClassOrders(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/classes/orders`)
      .pipe(map(assertApiSuccess));
  }

  getClassOrderDetails(organizationId: string, orderId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/classes/orders/${orderId}/info`)
      .pipe(map(assertApiSuccess));
  }

  updateClassOrderDetails(
    organizationId: string,
    orderId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/organization/${organizationId}/classes/orders/${orderId}`, request)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationClassEnrollment(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/classes/enrollment`)
      .pipe(map(assertApiSuccess));
  }

  getClassFields(organizationId: string, classId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/classes/${classId}/fields`)
      .pipe(map(assertApiSuccess));
  }

  saveClassFields(organizationId: string, classId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/classes/${classId}/fields`, request)
      .pipe(map(assertApiSuccess));
  }

  updateClassField(
    organizationId: string,
    classId: string,
    fieldId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/classes/${classId}/fields/${fieldId}`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  deleteClassField(organizationId: string, classId: string, fieldId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/classes/${classId}/fields/${fieldId}`)
      .pipe(map(assertApiSuccess));
  }

  getOrganizationPromoCodes(organizationId: string): Observable<unknown> {
    return promoCodeApi.getOrganizationPromoCodes(this.api, organizationId);
  }

  getClassSignupsUsedPromocode(organizationId: string, promoCode: string): Observable<unknown> {
    return this.api
      .get<unknown>(
        `/organization/${organizationId}/promocodes/usage/${encodeURIComponent(promoCode)}/class/signups`,
      )
      .pipe(map(assertApiSuccess));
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

  getTransportationServices(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/transportation/services`)
      .pipe(map(assertApiSuccess));
  }

  getTransportationServiceDetails(organizationId: string, serviceId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/transportation/services/${serviceId}`)
      .pipe(map(assertApiSuccess));
  }

  saveTransportationService(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/transportation/services`, request)
      .pipe(map(assertApiSuccess));
  }

  updateTransportationService(
    organizationId: string,
    serviceId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/transportation/services/${serviceId}`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }

  deleteTransportationService(organizationId: string, serviceId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/transportation/services/${serviceId}`)
      .pipe(map(assertApiSuccess));
  }

  getClassSessions(organizationId: string, classId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/classes/${classId}/sessions`)
      .pipe(map(assertApiSuccess));
  }

  getScheduledPickups(
    organizationId: string,
    classId: string,
    sessionId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(
        `/organization/${organizationId}/classes/${classId}/sessions/${sessionId}/pickup-schedule`,
      )
      .pipe(map(assertApiSuccess));
  }

  getScheduledPickupDetails(
    organizationId: string,
    classId: string,
    sessionId: string,
    pickupId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(
        `/organization/${organizationId}/classes/${classId}/sessions/${sessionId}/pickups/${pickupId}`,
      )
      .pipe(map(assertApiSuccess));
  }

  updateScheduledPickupDetails(
    organizationId: string,
    classId: string,
    sessionId: string,
    pickupId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/classes/${classId}/sessions/${sessionId}/pickups/${pickupId}`,
        request,
      )
      .pipe(map(assertApiSuccess));
  }
}
