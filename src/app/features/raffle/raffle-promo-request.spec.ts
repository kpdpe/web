import { FormBuilder } from '@angular/forms';
import { signal } from '@angular/core';
import { of } from 'rxjs';
import { createPromoCodeForm } from '../../shared/promo-codes/promo-code-form';
import { promoCodeValues, savePromoCode } from '../../shared/promo-codes/promo-code-workflow';
import { rafflePromoRequest } from './raffle-promo-request';

describe('Raffle promo API round trip', () => {
  it.each(['% Discount', '$ Off'])('saves and reloads %s using the API record', type => {
    const form = createPromoCodeForm(new FormBuilder(), true);
    form.patchValue({ applicableItems: ['raffle-1'], description: 'QA', promocode: 'QA-CODE', type, type_value: 25, activate_code: false, start_date: new Date('2026-10-30T00:00:00Z') });
    const buildRequest = () => rafflePromoRequest(form.getRawValue(), 'actor', 'org', 'promo-1', [{ event_id: 'raffle-1', name: 'Raffle One' }]);
    const payload = buildRequest();
    expect(payload).toMatchObject({ account_id: 'actor', owner_account_id: 'org', code_id: 'promo-1', promo_code: { category: 'raffle', code: 'QA-CODE', status_state: 'inactive', category_items: [{category_id: 'raffle-1',category_name: 'Raffle One'}], code_attributes: { percent_discount: type === '% Discount' ? 25 : 0, amount_discount: type === '$ Off' ? 25 : 0 } } });
    const loaded = promoCodeValues({ promo_code: payload.promo_code }, 'raffle');
    expect(loaded).toMatchObject({ applicableItems: ['raffle-1'], promocode: 'QA-CODE', type, type_value: 25, activate_code: false });
    const update = vi.fn(() => of({}));
    savePromoCode({ category: 'raffle', form, saving: signal(false), ready: () => true, organizationId: () => 'org', promoCodeId: () => 'promo-1', buildRequest, service: { updateOrganizationPromoCode: update, saveOrganizationPromoCode: vi.fn(), getOrganizationPromoCodeDetails: vi.fn() }, status: vi.fn(), navigate: vi.fn() });
    expect(update).toHaveBeenCalledWith('org', 'promo-1', payload);
  });
});
