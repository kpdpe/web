import { FormBuilder } from '@angular/forms';
import { signal } from '@angular/core';
import { of } from 'rxjs';
import { createPromoCodeForm } from '../../shared/promo-codes/promo-code-form';
import { promoCodeValues, savePromoCode } from '../../shared/promo-codes/promo-code-workflow';
import { categoryPromoRequest } from '../../shared/promo-codes/category-promo-request';

describe('Event promo API round trip', () => {
  it.each(['% Discount', '$ Off'])('saves and reloads %s using the API record', type => {
    const form = createPromoCodeForm(new FormBuilder(), true);
    form.patchValue({ applicableItems: ['event-1'], description: 'QA', promocode: 'QA-CODE', type, type_value: 25, activate_code: false, start_date: new Date('2026-10-30T00:00:00Z') });
    const buildRequest = () => categoryPromoRequest(form.getRawValue(), 'actor', 'org', 'promo-1', 'event', [{ id: 'event-1', name: 'Event One' }]);
    const payload = buildRequest();
    expect(payload).toMatchObject({ account_id: 'actor', owner_account_id: 'org', code_id: 'promo-1', promo_code: { category: 'event', code: 'QA-CODE', status_state: 'inactive', category_items: [{category_id: 'event-1',category_name: 'Event One'}], code_attributes: { percent_discount: type === '% Discount' ? 25 : 0, amount_discount: type === '$ Off' ? 25 : 0 } } });
    const loaded = promoCodeValues({ promo_code: payload.promo_code }, 'event');
    expect(loaded).toMatchObject({ applicableItems: ['event-1'], promocode: 'QA-CODE', type, type_value: 25, activate_code: false });
    const update = vi.fn(() => of({}));
    savePromoCode({ category: 'event', form, saving: signal(false), ready: () => true, organizationId: () => 'org', promoCodeId: () => 'promo-1', buildRequest, service: { updateOrganizationPromoCode: update, saveOrganizationPromoCode: vi.fn(), getOrganizationPromoCodeDetails: vi.fn() }, status: vi.fn(), navigate: vi.fn() });
    expect(update).toHaveBeenCalledWith('org', 'promo-1', payload);
  });
});
