import { signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Subject, of, throwError } from 'rxjs';
import { createPromoCodeForm } from './promo-code-form';
import { PromoCategory } from './promo-code-list';
import {
  loadPromoCode,
  promoCodeValues,
  PromoCodeWorkflow,
  savePromoCode,
} from './promo-code-workflow';

function setup(category: PromoCategory) {
  const id = signal('');
  const organization = signal('org-1');
  const ready = signal(true);
  const service = {
    saveOrganizationPromoCode: vi.fn(() => of({})),
    updateOrganizationPromoCode: vi.fn(() => of({})),
    getOrganizationPromoCodeDetails: vi.fn(() => of({})),
  };
  const status = vi.fn();
  const navigate = vi.fn();
  const workflow: PromoCodeWorkflow = {
    category,
    form: createPromoCodeForm(new FormBuilder()),
    saving: signal(false),
    ready,
    organizationId: organization,
    promoCodeId: id,
    service,
    status,
    navigate,
    buildRequest: category === 'store' ? () => ({ promo_code: { categories: ['category-1'] } }) : undefined,
  };
  workflow.form.patchValue({
    promocode: 'SAVE10',
    description: 'Discount',
    applicableItems: ['item-1'],
  });
  return { workflow, service, status, navigate, id, organization, ready };
}

describe.each(['event', 'raffle', 'class', 'store'] as const)(
  '%s shared promo workflow',
  (category) => {
    it('prevents duplicate submits and navigates only after success', () => {
      const { workflow, service, navigate } = setup(category);
      const response = new Subject<Record<string, unknown>>();
      service.saveOrganizationPromoCode.mockReturnValue(response);
      savePromoCode(workflow);
      savePromoCode(workflow);
      expect(service.saveOrganizationPromoCode).toHaveBeenCalledTimes(1);
      expect(navigate).not.toHaveBeenCalled();
      expect(workflow.saving()).toBe(true);
      response.next({});
      response.complete();
      expect(workflow.saving()).toBe(false);
      expect(navigate).toHaveBeenCalledTimes(1);
    });

    it('keeps create/update transport and module request aliases', () => {
      const { workflow, service, id } = setup(category);
      id.set('promo-1');
      savePromoCode(workflow);
      expect(service.saveOrganizationPromoCode).not.toHaveBeenCalled();
      expect(service.updateOrganizationPromoCode).toHaveBeenCalledWith(
        'org-1',
        'promo-1',
        expect.objectContaining(
          category === 'store'
            ? { promo_code: { categories: ['category-1'] } }
            : category === 'raffle'
              ? { raffles: ['item-1'] }
              : category === 'class'
                ? { applicable_classes: ['item-1'], promo_code: 'SAVE10' }
                : { events: ['item-1'] },
        ),
      );
    });

    it('respects readiness, validation and tenant guards', () => {
      const { workflow, service, ready, organization } = setup(category);
      ready.set(false);
      savePromoCode(workflow);
      ready.set(true);
      workflow.form.controls.promocode.setValue('');
      savePromoCode(workflow);
      expect(workflow.form.controls.promocode.touched).toBe(true);
      workflow.form.controls.promocode.setValue('SAVE');
      organization.set('');
      savePromoCode(workflow);
      expect(service.saveOrganizationPromoCode).not.toHaveBeenCalled();
    });

    it('retains edits on failure and suppresses stale tenant results', () => {
      const { workflow, service, organization, navigate, status } = setup(category);
      service.saveOrganizationPromoCode.mockReturnValue(throwError(() => new Error('failure')));
      savePromoCode(workflow);
      expect(workflow.saving()).toBe(false);
      expect(workflow.form.controls.promocode.value).toBe('SAVE10');
      expect(navigate).not.toHaveBeenCalled();
      expect(status).toHaveBeenLastCalledWith('error', expect.any(String));
      status.mockClear();
      const response = new Subject<Record<string, unknown>>();
      service.saveOrganizationPromoCode.mockReturnValue(response);
      savePromoCode(workflow);
      organization.set('org-2');
      response.next({});
      response.complete();
      expect(navigate).not.toHaveBeenCalled();
      expect(status).not.toHaveBeenCalled();
    });
  },
);

it('preserves legacy default, zero discount, item and date policies', () => {
  const date = new Date('2026-10-01T12:00:00Z');
  const row = {
    type_value: 0,
    start_date: date,
    applicableItems: [{ event_id: 'event-1' }],
    applicable_classes: [12],
    status_state: 'ACTIVE',
  };
  expect(promoCodeValues(row, 'event')).toMatchObject({
    type_value: 0,
    applicableItems: ['event-1'],
    activate_code: true,
  });
  expect(promoCodeValues(row, 'raffle').type_value).toBe(1);
  expect(promoCodeValues(row, 'class')).toMatchObject({
    type_value: 1,
    applicableItems: ['12'],
    start_date: date,
    activate_code: true,
  });
});

it('routes Store detail responses through its category/time-zone hydrator', () => {
  const { workflow, service, id } = setup('store');
  id.set('promo-1');
  const apply = vi.fn();
  service.getOrganizationPromoCodeDetails.mockReturnValue(
    of({ promo_code: { categories: ['category-1'] } }),
  );
  loadPromoCode({ ...workflow, applyStoreResponse: apply });
  expect(apply).toHaveBeenCalledWith({ promo_code: { categories: ['category-1'] } });
});

it('does not patch a detail response into a newly selected organization', () => {
  const { workflow, service, id, organization } = setup('event');
  id.set('promo-1');
  const response = new Subject<Record<string, unknown>>();
  service.getOrganizationPromoCodeDetails.mockReturnValue(response);
  loadPromoCode(workflow);
  organization.set('org-2');
  response.next({ promocode: 'STALE' });
  expect(workflow.form.controls.promocode.value).toBe('SAVE10');
});
