import type { RegistrationField } from '../registration-additional-info/registration-additional-info.component';
import { Component, Input, Output, EventEmitter, inject, DestroyRef, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { StoreService, StoreItem } from '../../features/store/store.service';
import { arrayFromApi } from '../../core/api/api-response';

@Component({
  selector: 'app-thank-you-gift-setup',
  imports: [ReactiveFormsModule, ButtonModule, RadioButtonModule, TextBoxModule, NumericTextBoxModule, DropDownListModule, DialogModule],
  templateUrl: './thank-you-gift-setup.component.html',
  styleUrl: './thank-you-gift-setup.component.css',
})
export class ThankYouGiftSetupComponent {
  @Input({ required: true }) organizationId = '';
  @Output() readonly saved = new EventEmitter<RegistrationField[]>();
  @Output() readonly closed = new EventEmitter<void>();
  private readonly store = inject(StoreService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly builder = inject(FormBuilder);
  readonly step = signal(0);
  readonly steps = ['Gift Details', 'Eligibility', 'Shipping Details', 'Review'];
  readonly loading = signal(false);
  readonly error = signal('');
  readonly items = signal<Array<StoreItem & { selection_id: string }>>([]);
  readonly form = this.builder.nonNullable.group({
    source: ['campaign'], item: [''], name: ['', [Validators.required, Validators.maxLength(150)]],
    description: ['', Validators.maxLength(440)], frequency: ['monthly'], minimum: [25, [Validators.required, Validators.min(1)]],
    fulfillment: ['shipping'], sizes: [''], colors: [''], threshold: ['above'],
  });
  readonly frequencies = [{ name: 'Monthly donors only', value: 'monthly' }, { name: 'One-time donors only', value: 'onetime' }, { name: 'All recurring donors', value: 'recurring' }, { name: 'Both recurring and one-time donors', value: 'both' }];
  readonly deliveries = [{ name: 'Shipping', value: 'shipping' }, { name: 'No fulfillment required', value: 'none' }];

  selectSource(source: string): void {
    this.error.set('');
    if (source === 'store' && !this.items().length && !this.loading()) this.loadItems();
  }
  loadItems(): void {
    if (!this.organizationId) { this.error.set('Select an organization to load Store items.'); return; }
    this.loading.set(true);
    this.error.set('');
    this.store.getAllOrganizationStoreItems(this.organizationId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: response => {
        this.items.set(arrayFromApi<StoreItem>(response, 'storeItemList', 'storeitems', 'items', 'storefront_items', 'store_items').map(item => ({ ...item, selection_id: item.storefront_item_id ?? item.store_item_id ?? item.id ?? '' })).filter(item => !!item.selection_id));
        this.loading.set(false);
      },
      error: () => { this.loading.set(false); if (this.form.controls.source.value === 'store') this.error.set('Unable to load Store items. Retry or configure a campaign gift.'); },
    });
  }
  selectItem(value: string): void {
    const item = this.items().find(candidate => candidate.selection_id === value);
    if (!item) return;
    this.form.patchValue({ item: value, name: item.name ?? '', description: item.description ?? '', fulfillment: (item.required_shipping_address ?? item.require_shipping_address) ? 'shipping' : 'none' });
  }
  get selectedItem(): StoreItem | undefined { return this.items().find(item => item.selection_id === this.form.controls.item.value); }
  get canContinue(): boolean {
    if (this.step() === 0) return this.form.controls.description.valid && this.form.controls.name.valid && !!this.form.controls.name.value.trim() && (this.form.controls.source.value !== 'store' || !!this.selectedItem);
    if (this.step() === 1) return this.form.controls.minimum.valid;
    return true;
  }
  save(): void {
    if (this.form.invalid || !this.form.controls.name.value.trim()) { this.error.set('Enter a gift name of up to 150 characters and a description of up to 440 characters.'); return; }
    const value = this.form.getRawValue();
    const sizes = value.sizes.split(',').map(item => item.trim()).filter(Boolean);
    const colors = value.colors.split(',').map(item => item.trim()).filter(Boolean);
    if ([sizes, colors].some(options => options.length > 30 || new Set(options).size !== options.length || options.some(option => option.length > 160))) {
      this.error.set('Use up to 30 unique choices, each at most 160 characters.');
      return;
    }
    if (/[<>]/.test([value.name, value.description, ...sizes, ...colors].join(' '))) {
      this.error.set('Use plain text for the gift name, description, and choices.');
      return;
    }
    if (value.source === 'store' && !this.selectedItem) {
      this.error.set('Select a Store item or choose Create a campaign gift.');
      return;
    }
    const giftId = crypto.randomUUID();
    const condition = { minimum_amount: value.minimum, exclusive_minimum: value.threshold === 'above', frequency: value.frequency };
    const fields: RegistrationField[] = [{
      datafield_id: giftId, label: value.name.trim(), type: 'Boolean', required: true, enabled: true,
      display_order: 1, help_text: 'Would you like this thank-you gift? Choose No to decline. ' + value.description,
      intake_condition: condition,
    }];
    const add = (label: string, type: string, options: string[] = []) => fields.push({
      datafield_id: crypto.randomUUID(), label, type, required: true, enabled: true,
      display_order: fields.length + 1, intake_condition: { ...condition, depends_on: giftId },
      list_items: options.map(list_item_text => ({ list_item_text })),
    });
    if (sizes.length) add(value.name.trim() + ' size', 'List', sizes);
    if (colors.length) add(value.name.trim() + ' color', 'List', colors);
    if (value.fulfillment === 'shipping') {
      add('Shipping recipient name', 'Text');
      add('Shipping address', 'Address');
    }
    this.saved.emit(fields);
  }
  next(): void { if (this.canContinue) this.step.update(value => Math.min(value + 1, 3)); else this.form.markAllAsTouched(); }
  back(): void { this.step.update(value => Math.max(0, value - 1)); }
}



