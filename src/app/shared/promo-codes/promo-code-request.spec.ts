import { FormBuilder } from '@angular/forms';
import { firstValueFrom, of } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { createPromoCodeForm, promoCodeRequest } from './promo-code-form';
import { saveOrganizationPromoCode, updateOrganizationPromoCode } from './promo-code-api';

describe('shared promo code contracts', () => {
  it.each(['event', 'raffle', 'class'] as const)(
    'preserves %s aliases and inactive/zero values',
    (module) => {
      const form = createPromoCodeForm(new FormBuilder());
      form.patchValue({
        applicableItems: ['id'],
        promocode: 'CODE',
        activate_code: false,
        type_value: 0,
      });
      const request = promoCodeRequest(form.getRawValue(), module) as Record<string, unknown>;
      expect(request['status_state']).toBe('inactive');
      expect(request['type_value']).toBe(0);
      expect(request['code']).toBe('CODE');
      expect(request[module === 'raffle' ? 'raffles' : 'events']).toEqual(['id']);
      expect(request['applicable_classes']).toEqual(module === 'class' ? ['id'] : undefined);
      expect(request['promo_code']).toBe(module === 'class' ? 'CODE' : undefined);
    },
  );
  it('rejects successful HTTP responses containing business failures', async () => {
    const api = { post: vi.fn(() => of({ success: false })) } as unknown as ApiClientService;
    await expect(firstValueFrom(saveOrganizationPromoCode(api, 'tenant', {}))).rejects.toThrow();
  });
  it('passes Store envelopes intact and uses its supplied response validator', async () => {
    const response = { custom: true },
      payload = { owner_account_id: 'tenant', promo_code: { code: 'CODE' } };
    const put = vi.fn(() => of(response));
    const api = { put } as unknown as ApiClientService;
    const validate = vi.fn((value: unknown) => value);
    expect(
      await firstValueFrom(
        updateOrganizationPromoCode(api, 'tenant', 'code-id', payload, validate),
      ),
    ).toBe(response);
    expect(put).toHaveBeenCalledWith('/organization/tenant/promocodes/code-id', payload);
    expect(validate).toHaveBeenCalledWith(response, 0);
  });
});
