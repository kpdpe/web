import { FormBuilder } from '@angular/forms';
import { createPromoCodeForm } from './promo-code-form';
import { categoryPromoRequest } from './category-promo-request';
import { promoCodeValues } from './promo-code-workflow';

describe('Class promo API persistence', () => {
  it.each(['% Discount', '$ Off'])('round trips %s, class selection, inactive status and null dates', type => {
    const form = createPromoCodeForm(new FormBuilder());
    form.patchValue({applicableItems: ['class-1'], promocode: 'QA', description: 'Test',
      type, type_value: 7, activate_code: false, start_date: null, end_date: null});
    const request = categoryPromoRequest(form.getRawValue(), 'staff', 'org', 'promo-1', 'class',
      [{id: 'class-1', name: 'Test class'}]);
    expect(request.owner_account_id).toBe('org');
    expect(request.promo_code.category).toBe('class');
    expect(request.promo_code.category_items).toEqual([{category_id: 'class-1', category_name: 'Test class'}]);
    expect(request.promo_code.end_date).toBeNull();
    expect(promoCodeValues(request.promo_code, 'class')).toEqual(form.getRawValue());
    expect(promoCodeValues({promo_code: request.promo_code}, 'class')).toEqual(form.getRawValue());
  });
});
