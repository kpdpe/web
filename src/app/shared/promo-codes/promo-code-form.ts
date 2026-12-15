import { dateValue } from '../forms/value-conversion';
import { FormBuilder, Validators } from '@angular/forms';

/** Preserve module validation while sharing the editor's controls and defaults. */
export function createPromoCodeForm(
  builder: FormBuilder,
  requireSelectionAndStart = false,
  activateByDefault = true,
  initialType = '% Discount',
  initialRange: number | null = 1,
) {
  return builder.nonNullable.group({
    applicableItems: [[] as string[], requireSelectionAndStart ? Validators.required : []],
    description: ['', Validators.required],
    start_date: [null as Date | null, requireSelectionAndStart ? Validators.required : []],
    end_date: [null as Date | null],
    activate_code: [activateByDefault],
    promocode: ['', Validators.required],
    type: [initialType, Validators.required],
    type_value: [initialRange, [Validators.required, Validators.min(0)]],
  });
}

export type PromoCodeForm = ReturnType<typeof createPromoCodeForm>;

/** Flat request aliases required by each existing channel API. Store uses its category envelope. */
export function promoCodeRequest(
  value: ReturnType<PromoCodeForm['getRawValue']>,
  module: 'event' | 'raffle' | 'class',
): object {
  return {
    applicableItems: value.applicableItems,
    ...(module === 'raffle'
      ? { raffles: value.applicableItems }
      : { events: value.applicableItems }),
    ...(module === 'class'
      ? {
          applicable_classes: value.applicableItems,
          promo_code: value.promocode,
        }
      : {}),
    description: value.description,
    start_date: dateValue(value.start_date),
    end_date: dateValue(value.end_date),
    activate_code: value.activate_code,
    status_state: value.activate_code ? 'active' : 'inactive',
    promocode: value.promocode,
    code: value.promocode,
    type: value.type,
    promo_type: value.type,
    type_value: value.type_value,
  };
}
