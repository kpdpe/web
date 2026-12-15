import { postalCodeValidator, postalCodeError, updatePostalCode } from '../../shared/address-fields/postal-code-validator';
import { normalizeState, usStates } from '../../shared/address-fields/address-options';
import { ComboBoxModule } from '@syncfusion/ej2-angular-dropdowns';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { computed } from '@angular/core';
import { providerName, safeTrackingUrls } from './store-print-on-demand';
import { saveChannelRequest } from '../../shared/forms/channel-editor';

import { stringValue } from '../../shared/forms/value-conversion';
import { directErrorMessage as errorMessage } from '../../core/api/api-error';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { CurrencyPipe } from '@angular/common';
import { StoreGuideComponent } from './store-guide.component';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { objectFromApi, StoreOrder, StoreService } from './store.service';

@Component({
  selector: 'app-store-order-edit-page',
  imports: [CampaignSupportBannerComponent, ComboBoxModule,
    GridModule,
    CurrencyPipe,
    StoreGuideComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DropDownListModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
  ],
  templateUrl: './store-order-edit.page.html',
  styleUrl: './store-order-edit.page.css',
})
export class StoreOrderEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  private readonly fb = inject(FormBuilder);
  private readonly storeService = inject(StoreService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly statuses = ['paid', 'ordered', 'delivered'];
  readonly saving = signal(false);
  readonly loading = signal(true);
  readonly orderDetails = signal<Partial<StoreOrder>>({});
  readonly providerLabel = providerName;
  readonly trackingLinks = safeTrackingUrls;
  readonly isPodOrder = computed(() => this.orderDetails().print_on_demand_fulfillments?.length ||
    this.orderDetails().order_items?.some(item => Object.keys(item.print_on_demand?.variants ?? {}).length > 0) || false);
  orderId = '';

  readonly orderForm = this.fb.nonNullable.group({
    storefront_order_id: [''],
    status_state: ['', Validators.required],
    payer_name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    shippingAddress: ['', [Validators.required, Validators.pattern(/\S/)]],
    state: ['', Validators.required],
    postal_code: ['', [Validators.required, postalCodeValidator]],
    phoneNumber: ['', [Validators.required, Validators.minLength(10)]],
    tracking_number: [''],
    notes: [''],
  });

  readonly states = usStates;
  readonly stateFields = { text: 'name', value: 'code' };
  get postalError(): string { return postalCodeError(this.orderForm.controls.postal_code); }
  onPostalInput(event: { value?: string | null }): void {
    updatePostalCode(this.orderForm.controls.postal_code, event.value);
  }

  ngOnInit(): void {
    this.orderId = stringValue(this.route.snapshot.paramMap.get('orderid'));
    if (this.orderId) {
      this.loadOrder();
    }
  }

  saveOrder(): void {
    const requestOrderId = this.orderId;
    if (this.saving() || this.loading()) return;
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      this.setStatus(
        'error',
        'Complete the required customer, address and status fields. Check the email, phone and postal code.',
      );
      return;
    }
    if (!this.orderId) {
      this.setStatus('error', 'Order id is missing.');
      return;
    }
    const value = this.orderForm.getRawValue();
    const request = {
      storefront_order: {
        status_state: value.status_state,
        notes: value.notes,
        tracking_number: value.tracking_number,
        ...(!this.isPodOrder() ? { email: value.email,
        name_address: {
          name: value.payer_name,
          phone: value.phoneNumber,
          address: {
            street_1: value.shippingAddress,
            state: value.state,
            postal_code: value.postal_code,
          },
        },
        } : {}),
      },
    };
    saveChannelRequest({
      saving: this.saving,
      request: () => this.storeService.updateStoreOrderDetails(requestOrderId, request),
      next: () => {
        this.setStatus('success', 'Order updated successfully.');
        void this.router.navigate(this.supportRoute(['/store/orders']));
      },
      error: (error: unknown) => {
        this.setStatus('error', errorMessage(error, 'Unable to update order.'));
      },
      current: () => requestOrderId === this.orderId,
    });
  }

  private loadOrder(): void {
    this.setStatus('info', 'Loading order...');
    this.storeService.getStoreOrderDetails(this.orderId).subscribe({
      next: (response) => {
        const order = objectFromApi<StoreOrder>(response, 'order', 'storeOrder');
        this.orderDetails.set(order);
        this.loading.set(false);
        this.orderForm.patchValue({
          storefront_order_id: stringValue(order.storefront_order_id ?? order.order_id ?? order.id),
          status_state: normalizeState(order.status_state ?? order.status),
          payer_name: stringValue(order.name_address?.name ?? order.payer_name ?? order.name),
          shippingAddress: stringValue(order.name_address?.address?.street_1),
          state: normalizeState(order.name_address?.address?.state),
          postal_code: stringValue(order.name_address?.address?.postal_code),
          phoneNumber: stringValue(order.name_address?.phone),
          tracking_number: stringValue(order.tracking_number),
          email: stringValue(order.email),
          notes: stringValue(order.notes),
        });
        if (this.isPodOrder()) {
          // The backend freezes the shipping snapshot, including international postal codes.
          for (const control of ['payer_name', 'email', 'shippingAddress', 'state', 'postal_code', 'phoneNumber'] as const) {
            this.orderForm.controls[control].disable();
          }
        }
        this.setStatus('info', '');
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load order.')),
    });
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}
