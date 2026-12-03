import { Observable, map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { assertApiSuccess } from '../../core/api/api-response';

export function getOrganizationPromoCodes(
  api: ApiClientService,
  organizationId: string,
  validate: (response: unknown) => unknown = assertApiSuccess,
): Observable<unknown> {
  return api.get<unknown>(`/organization/${organizationId}/promocodes`).pipe(map(validate));
}

export function getOrganizationPromoCodeDetails(
  api: ApiClientService,
  organizationId: string,
  promoCodeId: string,
  validate: (response: unknown) => unknown = assertApiSuccess,
): Observable<unknown> {
  return api
    .get<unknown>(`/organization/${organizationId}/promocodes/${promoCodeId}`)
    .pipe(map(validate));
}

export function saveOrganizationPromoCode(
  api: ApiClientService,
  organizationId: string,
  request: object,
  validate: (response: unknown) => unknown = assertApiSuccess,
): Observable<unknown> {
  return api
    .post<unknown, object>(`/organization/${organizationId}/promocodes`, request)
    .pipe(map(validate));
}

export function updateOrganizationPromoCode(
  api: ApiClientService,
  organizationId: string,
  promoCodeId: string,
  request: object,
  validate: (response: unknown) => unknown = assertApiSuccess,
): Observable<unknown> {
  return api
    .put<unknown, object>(`/organization/${organizationId}/promocodes/${promoCodeId}`, request)
    .pipe(map(validate));
}

export function deleteOrganizationPromoCode(
  api: ApiClientService,
  organizationId: string,
  promoCodeId: string,
  validate: (response: unknown) => unknown = assertApiSuccess,
): Observable<unknown> {
  return api
    .delete<unknown>(`/organization/${organizationId}/promocodes/${promoCodeId}`)
    .pipe(map(validate));
}
