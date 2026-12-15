import { EventSupportNavigationComponent } from './event-support-navigation.component';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';
import { showControlError } from '../../shared/forms/control-state';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { stringValue } from '../../shared/forms/value-conversion';
import { directErrorMessage as errorMessage } from '../../core/api/api-error';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import {
  EventAttribute,
  EventOrder,
  EventPriceCategory,
  EventService,
  objectFromApi,
} from './event.service';

type EditMode = 'attribute' | 'pricecategory' | 'order';

@Component({
  styleUrl: './event-auxiliary-edit.page.css',
  selector: 'app-event-auxiliary-edit-page',
  imports: [EventSupportNavigationComponent,CampaignSupportBannerComponent,
    ModuleGuideComponent,
    EventOrderNavigationComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DropDownListModule,
    NgClass,
    NumericTextBoxModule,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
  ],
  templateUrl: './event-auxiliary-edit.page.html',
})
export class EventAuxiliaryEditPage implements OnInit {
  readonly eventRoute = eventSupportNavigation();
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly eventService = inject(EventService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  mode: EditMode = 'attribute';
  recordId = '';
  private originalAttributeName = '';

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    label: [''],
    max_capacity: [0],
    price: [0],
    order_number: [''],
    status_state: [''],
    email: [''],
    notes: [''],
  });

  ngOnInit(): void {
    const mode = this.route.snapshot.data['eventEditMode'];
    this.mode = mode === 'pricecategory' || mode === 'order' ? mode : 'attribute';
    this.recordId = stringValue(
      this.route.snapshot.paramMap.get('attributeid') ??
        this.route.snapshot.paramMap.get('price_category_id') ??
        this.route.snapshot.paramMap.get('orderid'),
    );
    if (this.mode === 'order') {
      this.form.controls.name.clearValidators();
      this.form.controls.description.clearValidators();
      this.form.controls.email.setValidators([Validators.required, Validators.email]);
      this.form.controls.name.updateValueAndValidity();
      this.form.controls.description.updateValueAndValidity();
      this.form.controls.email.updateValueAndValidity();
    }
    if (this.recordId) {
      this.load();
    }
  }

  pageTitlePrefix(): string {
    if (this.mode === 'order') return 'Event';
    return this.recordId ? 'Edit Event' : 'Add Event';
  }

  pageTitleSuffix(): string {
    if (this.mode === 'attribute') return 'Attribute';
    if (this.mode === 'pricecategory') return 'Price Category';
    return 'Order';
  }

  panelTitle(): string {
    if (this.mode === 'attribute') return `${this.recordId ? 'Edit' : 'Add'} Event Attribute`;
    if (this.mode === 'pricecategory')
      return `${this.recordId ? 'Edit' : 'Add'} Event Price Category`;
    return 'Order Detail';
  }

  saveLabel(): string {
    if (this.mode === 'attribute') return 'Event Attribute';
    if (this.mode === 'pricecategory') return 'Event Price Category';
    return 'Order';
  }

  backRoute(): string {
    if (this.mode === 'attribute') return '/event/attributes';
    if (this.mode === 'pricecategory') return '/event/pricecategory';
    return '/event/orders';
  }

  showFieldError(field: 'name' | 'description' | 'email'): boolean {
    return showControlError(this.form.controls[field]);
  }

  save(): void {
    if (this.saving()) return;
    const requestSession = this.sessions.session();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.setStatus('error', `Complete the required ${this.saveLabel().toLowerCase()} fields before saving.`);
      return;
    }
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    const value = this.form.getRawValue();
    const maxCapacity = Number(value.max_capacity);
    const attributeName =
      this.recordId &&
      this.originalAttributeName.trim() &&
      value.name.trim() === this.originalAttributeName.trim()
        ? null
        : value.name;
    const attributeRequest = {
      ticket_attribute: {
        name: attributeName,
        description: value.description,
        label: value.label,
        max_capacity: Number.isFinite(maxCapacity) ? maxCapacity : 0,
        ...(this.recordId ? { ticket_attribute_id: this.recordId } : {}),
      },
    };
    const priceCategoryRequest = {
      price_category: {
        name: value.name,
        description: value.description,
        price: value.price,
        ...(this.recordId ? { price_category_id: this.recordId } : {}),
      },
    };
    const request$ =
      this.mode === 'attribute'
        ? this.recordId
          ? this.eventService.updateOrganizationEventAttribute(
              organizationId,
              this.recordId,
              attributeRequest,
            )
          : this.eventService.saveOrganizationEventAttribute(organizationId, attributeRequest)
        : this.mode === 'pricecategory'
          ? this.recordId
            ? this.eventService.updateOrganizationEventPriceCategory(
                organizationId,
                this.recordId,
                priceCategoryRequest,
              )
            : this.eventService.saveOrganizationEventPriceCategory(organizationId, priceCategoryRequest)
          : this.eventService.updateEventOrderDetails(this.recordId, {
              ticket_order: { email: value.email.trim(), notes: value.notes },
            });
    saveChannelRequest({
      saving: this.saving,
      request: () => request$,
      next: () => {
        this.setStatus('success', `${this.saveLabel()} saved successfully.`);
        void this.router.navigate(this.eventRoute([this.backRoute()]));
      },
      error: (error: unknown) => {
        this.setStatus(
          'error',
          errorMessage(error, `Unable to save ${this.saveLabel().toLowerCase()}.`),
        );
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  private load(): void {
    const organizationId = this.organizationId();
    const request$ =
      this.mode === 'attribute'
        ? this.eventService.getOrganizationEventAttributeDetails(organizationId, this.recordId)
        : this.mode === 'pricecategory'
          ? this.eventService.getOrganizationEventPriceCategoryDetails(
              organizationId,
              this.recordId,
            )
          : this.eventService.getEventOrderDetails(this.recordId);
    request$.subscribe({
      next: (response) => {
        const record =
          this.mode === 'attribute'
            ? objectFromApi<EventAttribute>(response, 'attribute', 'ticketAttribute')
            : this.mode === 'pricecategory'
              ? objectFromApi<EventPriceCategory>(response, 'priceCategory', 'price_category')
              : objectFromApi<EventOrder>(response, 'order', 'ticketOrder');
        if (this.mode === 'attribute') {
          this.originalAttributeName = stringValue((record as Record<string, unknown>)['name']);
        }
        this.form.patchValue(record);
        this.setStatus('info', '');
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load record.')),
    });
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return this.supportContext?.value.organization.organization_id ?? stringValue(organizationIdFor(session));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

