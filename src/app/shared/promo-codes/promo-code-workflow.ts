import { WritableSignal } from '@angular/core';
import { Observable, finalize } from 'rxjs';
import { errorMessage } from '../../core/api/api-error';
import { objectFromApi } from '../../core/api/api-response';
import { dateValue, parseDate, numberValue, stringValue } from '../forms/value-conversion';
import { PromoCodeForm, promoCodeRequest } from './promo-code-form';
import { PromoCategory } from './promo-code-list';

export interface PromoCodeWorkflow {
  readonly category: PromoCategory;
  readonly form: PromoCodeForm;
  readonly saving: WritableSignal<boolean>;
  readonly ready: () => boolean;
  readonly organizationId: () => string;
  readonly promoCodeId: () => string;
  readonly buildRequest?: () => object | null;
  readonly service: {
    saveOrganizationPromoCode(id: string, request: object): Observable<unknown>;
    updateOrganizationPromoCode(
      id: string,
      promoCodeId: string,
      request: object,
    ): Observable<unknown>;
    getOrganizationPromoCodeDetails(id: string, promoCodeId: string): Observable<unknown>;
  };
  readonly status: (type: 'info' | 'error' | 'success', message: string) => void;
  readonly navigate: () => void;
  readonly applyStoreResponse?: (response: unknown) => void;
}

export function savePromoCode(workflow: PromoCodeWorkflow): void {
  if (workflow.saving() || !workflow.ready()) return;
  if (workflow.form.invalid) {
    workflow.form.markAllAsTouched();
    if (workflow.category === 'class')
      workflow.status('error', 'Complete the required promo code fields.');
    return;
  }
  const organizationId = workflow.organizationId();
  if (!organizationId) {
    workflow.status('error', 'No organization context is available.');
    return;
  }
  const promoCodeId = workflow.promoCodeId();
  const request =
    (workflow.category === 'store' || workflow.buildRequest)
      ? workflow.buildRequest?.()
      : promoCodeRequest(workflow.form.getRawValue(), workflow.category);
  if (!request) return;
  workflow.saving.set(true);
  const save = promoCodeId
    ? workflow.service.updateOrganizationPromoCode(organizationId, promoCodeId, request)
    : workflow.service.saveOrganizationPromoCode(organizationId, request);
  const current = () =>
    organizationId === workflow.organizationId() && promoCodeId === workflow.promoCodeId();
  save.pipe(finalize(() => workflow.saving.set(false))).subscribe({
    next: () => {
      if (!current()) return;
      if (workflow.category !== 'class')
        workflow.status(
          'success',
          promoCodeId ? 'Promo code updated successfully.' : 'Promo code saved successfully.',
        );
      workflow.navigate();
    },
    error: (error: unknown) => {
      if (current())
        workflow.status(
          'error',
          workflow.category === 'class'
            ? 'Unable to save promo code.'
            : errorMessage(error, 'Unable to save promo code.', true),
        );
    },
  });
}

export function loadPromoCode(workflow: PromoCodeWorkflow): void {
  const organizationId = workflow.organizationId();
  const promoCodeId = workflow.promoCodeId();
  if (!organizationId) return;
  const current = () =>
    organizationId === workflow.organizationId() && promoCodeId === workflow.promoCodeId();
  if (workflow.category !== 'class') workflow.status('info', 'Loading promo code...');
  workflow.service.getOrganizationPromoCodeDetails(organizationId, promoCodeId).subscribe({
    next: (response) => {
      if (!current()) return;
      if (workflow.category === 'store') {
        workflow.applyStoreResponse?.(response);
        return;
      }
      workflow.form.patchValue(promoCodeValues(response, workflow.category));
      if (workflow.category !== 'class') workflow.status('info', '');
    },
    error: (error: unknown) => {
      if (current())
        workflow.status(
          'error',
          workflow.category === 'class'
            ? 'Unable to load promo code.'
            : errorMessage(error, 'Unable to load promo code.'),
        );
    },
  });
}

export function promoCodeValues(
  response: unknown,
  category: Exclude<PromoCategory, 'store'>,
): ReturnType<PromoCodeForm['getRawValue']> {
  const row = objectFromApi<Record<string, unknown>>(
    response,
    category === 'class' ? 'promo_code' : 'promoCode',
    'promocode',
    'promo_code',
  );
  if (Array.isArray(row['category_items'])) {
    const attributes = (row['code_attributes'] ?? {}) as Record<string, unknown>;
    const rawType = stringValue(row['promo_type'] ?? row['type']);
    const type = rawType === 'percent_discount' ? '% Discount' : rawType === 'fixed_amount_discount' ? '$ Off' : rawType;
    return {
      applicableItems: (row['category_items'] as Record<string, unknown>[]).map(item => stringValue(item['category_id'])),
      description: stringValue(row['description']),
      start_date: dateValue(row['start_date']),
      end_date: dateValue(row['end_date']),
      activate_code: stringValue(row['status_state']).toLowerCase() === 'active',
      promocode: stringValue(row['code'] ?? row['promocode']),
      type,
      type_value: Number(type === '% Discount' ? attributes['percent_discount'] : attributes['amount_discount']),
    };
  }
  const selected = category === 'class' ? row['applicable_classes'] : row['applicableItems'];
  const applicableItems =
    category === 'event'
      ? applicableIds(selected ?? row['events'])
      : Array.isArray(selected)
        ? category === 'class'
          ? selected.map(stringValue)
          : (selected as string[])
        : [];
  const readDate = category === 'class' ? parseDate : dateValue;
  return {
    applicableItems,
    description: stringValue(row['description']),
    start_date: readDate(row['start_date']),
    end_date: readDate(row['end_date']),
    activate_code:
      category === 'class'
        ? ((row['activate_code'] as boolean | undefined) ?? row['status_state'] !== 'inactive')
        : row['activate_code'] === true ||
          stringValue(row['status_state']).toLowerCase() === 'active',
    promocode: stringValue(
      category === 'class'
        ? (row['promo_code'] ?? row['promocode'] ?? row['code'])
        : (row['promocode'] ?? row['code']),
    ),
    type:
      stringValue(
        category === 'class'
          ? (row['promo_type'] ?? row['type'])
          : (row['type'] ?? row['promo_type']),
      ) || '% Discount',
    type_value:
      category === 'event'
        ? Number(row['type_value'] ?? 1)
        : category === 'raffle'
          ? numberValue(row['type_value'] || 1)
          : Number(row['type_value'] || 1),
  };
}

function applicableIds(value: unknown): string[] {
  if (Array.isArray(value))
    return value
      .map((item) => {
        if (typeof item === 'object' && item !== null) {
          const record = item as Record<string, unknown>;
          return stringValue(record['event_id'] ?? record['id']);
        }
        return stringValue(item);
      })
      .filter(Boolean);
  return stringValue(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}
