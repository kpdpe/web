import * as promoCodeApi from '../../shared/promo-codes/promo-code-api';
export { arrayFromApi, objectFromApi } from '../../core/api/api-response';
import { ClassSchedule } from './class-schedule';
import { arrayFromApi, assertApiSuccess } from '../../core/api/api-response';
import { recordValue, stringValue, numberValue } from '../../shared/forms/value-conversion';
import { Injectable } from '@angular/core';
import { Observable, map, forkJoin, of, switchMap } from 'rxjs';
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
  readonly class_date_time?: string;
  readonly class_date_time_str?: string;
  readonly signup_count?: number;
  readonly available_capacity?: number;
  readonly max_capacity?: number;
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
  readonly amount_due?: number;
  readonly signup_items?: readonly unknown[];
}

/**
 * Order statuses that still owe money. Paid and refunded orders never have an
 * amount due, and anything else (for example cancelled) is not chased either.
 * GIVE-2980: the Complete Order Email goes only to orders with an amount due.
 */
const AMOUNT_DUE_ORDER_STATUSES: readonly string[] = [
  'ordered',
  'pending',
  'pending_payment',
  'pending_settlement',
];

export function classOrderAmountDue(order: ClassOrder): number {
  // Prefer an explicit amount due from the API when it sends one.
  if (order.amount_due != null) return Math.max(0, numberValue(order.amount_due));
  // Otherwise an unpaid order's total is the amount due.
  const status = stringValue(order.status_state).trim().toLowerCase();
  if (!AMOUNT_DUE_ORDER_STATUSES.includes(status)) return 0;
  return Math.max(0, numberValue(order.total_amount));
}

export function hasAmountDue(order: ClassOrder): boolean {
  return classOrderAmountDue(order) > 0;
}

export function dueClassOrders(orders: readonly ClassOrder[]): ClassOrder[] {
  return orders.filter(hasAmountDue);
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

interface PickupContactInformation {
  readonly name?: string;
  readonly email?: string;
  readonly phone?: string;
}

export interface ScheduledPickup {
  readonly contact_information?: PickupContactInformation | null;
  readonly transportation_contact_info?: PickupContactInformation | null;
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

  /**
   * GIVE-2980: ask the backend to send the Complete Order Email to every
   * class order that has an amount due. The backend finds the due orders,
   * checks class availability, sends one reminder per person, and reports
   * how many emails it sent. The endpoint does not exist yet; until the
   * backend lands it, this call fails and the page shows the API error.
   */
  sendCompleteOrderEmails(organizationId: string): Observable<unknown> {
    return this.api
      .post<unknown, object>(
        `/organization/${organizationId}/classes/orders/send-complete-order-email`,
        {},
      )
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

  getOrganizationClassEnrollment(organizationId: string): Observable<readonly ClassEnrollment[]> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/classes/enrollment`)
      .pipe(map(assertApiSuccess), map(normalizeClassEnrollment));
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

  getTransportationServiceInfo(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/transportation/services/info`)
      .pipe(map(assertApiSuccess));
  }

  /** Restore the original class editor's transportation questions without duplicating existing fields. */
  ensureTransportationFields(organizationId: string, classId: string): Observable<unknown> {
    return forkJoin({
      settings: this.getTransportationServiceInfo(organizationId),
      fields: this.getClassFields(organizationId, classId),
    }).pipe(switchMap(({ settings, fields }) => {
      const templates = arrayFromApi<Record<string, unknown>>(settings, 'require_data_fields');
      if (!templates.length) throw new Error('Transportation registration questions are unavailable.');
      const existing = arrayFromApi<Record<string, unknown>>(fields, 'fields', 'datafields');
      const privateIds = new Set(existing.map(field => String(field['private_id'] ?? '').trim()).filter(Boolean));
      const missing = templates.filter(field => !privateIds.has(String(field['private_id'] ?? '').trim()));
      if (!missing.length) return of(null);
      const requiredLabels = ['Contact Person', 'Contact Email', 'Pickup Location'];
      const transportationFields = missing.map((field, index) => {
        const privateId = String(field['private_id'] ?? '').trim();
        if (!privateId) throw new Error('A transportation question is missing its identifier.');
        const type = String(field['type'] ?? '').toLowerCase();
        return {
          ...field, datafield_id: '', private_id: privateId, source: 'class', source_id: classId,
          type: type === 'bool' || type === 'boolean' ? 'Boolean' : type.charAt(0).toUpperCase() + type.slice(1),
          required: requiredLabels.includes(String(field['label'])) || field['required'] === true,
          display_order: existing.length + index + 1,
        };
      });
      return this.saveClassFields(organizationId, classId, {
        source: 'class', source_id: classId, datafield: null, transportation_datafields: transportationFields,
      });
    }));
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

function normalizeClassEnrollment(response: unknown): readonly ClassEnrollment[] {
  const envelope = recordValue(response);
  if (Array.isArray(response)) {
    return normalizeFlatEnrollmentRows(arrayFromApi<ClassEnrollment>(response));
  }
  if (Array.isArray(envelope?.['data'])) {
    return normalizeFlatEnrollmentRows(
      arrayFromApi<ClassEnrollment>(envelope['data']),
    );
  }
  const payload = recordValue(envelope?.['data']) ?? envelope;
  if (!payload) throw new Error('The server returned an invalid class enrollment response.');

  const flatRows = arrayFromApi<ClassEnrollment>(payload, 'enrollment', 'enrollmentList');
  if (Array.isArray(payload['enrollment']) || Array.isArray(payload['enrollmentList'])) {
    return normalizeFlatEnrollmentRows(flatRows);
  }

  const enrollmentByClass = recordValue(payload['class_enrollment']);
  if (!enrollmentByClass) {
    throw new Error('The server returned an invalid class enrollment response.');
  }
  const classes = arrayFromApi<ClassRecord>(payload, 'classes');
  const rows: ClassEnrollment[] = [];
  const seen = new Set<string>();

  for (const [classId, enrollments] of Object.entries(enrollmentByClass)) {
    if (!Array.isArray(enrollments)) {
      throw new Error('The server returned invalid class enrollment records.');
    }
    const classInfo = classes.find((item) => item.class_id === classId);
    for (const value of enrollments) {
      const enrollment = recordValue(value);
      if (!enrollment) {
        throw new Error('The server returned invalid class enrollment records.');
      }
      const enrollmentClassId = stringValue(enrollment['class_id'] || classId);
      const classDateTime = stringValue(enrollment['class_date_time']);
      const maxCapacity = Number(enrollment['max_capacity']);
      const availableCapacity = Number(enrollment['available_capacity']);
      if (
        !enrollmentClassId ||
        !classDateTime ||
        enrollment['max_capacity'] === null ||
        enrollment['max_capacity'] === undefined ||
        enrollment['available_capacity'] === null ||
        enrollment['available_capacity'] === undefined ||
        !Number.isFinite(maxCapacity) ||
        !Number.isFinite(availableCapacity)
      ) {
        throw new Error('The server returned invalid class enrollment records.');
      }
      const signupCount = maxCapacity - availableCapacity;
      if (signupCount < 1) continue;
      // if (signupCount < 0) continue;
      const uniqueKey = `${enrollmentClassId}_${classDateTime}`;
      if (seen.has(uniqueKey)) continue;
      seen.add(uniqueKey);
      rows.push({
        class_id: enrollmentClassId,
        class_name: stringValue(classInfo?.name || enrollment['class_name']),
        class_date_time: classDateTime,
        class_date_time_str: classDateTime,
        signup_count: signupCount,
        available_capacity: availableCapacity,
        max_capacity: maxCapacity,
      });
    }
  }

  return rows;
}

function normalizeFlatEnrollmentRows(
  enrollments: readonly ClassEnrollment[],
): readonly ClassEnrollment[] {
  return enrollments
    .map((row) => ({
      ...row,
      signup_count: Number(
        row.signup_count ?? (Number(row.max_capacity) - Number(row.available_capacity)),
      ),
    }))
    .filter((row) => Number.isFinite(row.signup_count) && Number(row.signup_count) > 0);
    // .filter((row) => Number.isFinite(row.signup_count) && Number(row.signup_count) >= 0);
}
