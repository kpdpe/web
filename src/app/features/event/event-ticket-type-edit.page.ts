import { EventSupportNavigationComponent } from './event-support-navigation.component';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';
import { showControlError } from '../../shared/forms/control-state';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { loadRecords } from '../../shared/ui/load-records';
import { stringValue } from '../../shared/forms/value-conversion';
import { errorMessage } from '../../core/api/api-error';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import {
  arrayFromApi,
  EventAttribute,
  EventPriceCategory,
  EventService,
  EventTicketType,
  objectFromApi,
} from './event.service';

@Component({
  styleUrl: './event-ticket-type-edit.page.css',
  selector: 'app-event-ticket-type-edit-page',
  imports: [EventSupportNavigationComponent,CampaignSupportBannerComponent,
    ModuleGuideComponent,
    EventOrderNavigationComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DropDownListModule,
    MultiSelectModule,
    NgClass,
    NumericTextBoxModule,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
  ],
  templateUrl: './event-ticket-type-edit.page.html',
})
export class EventTicketTypeEditPage implements OnInit {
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
  readonly attributes = signal<readonly EventAttribute[]>([]);
  readonly categoryPrices = signal<Record<string, number>>({});
  private loadedCategories: readonly EventPriceCategory[] = [];
  readonly priceCategories = signal<readonly EventPriceCategory[]>([]);
  readonly attributeFields = { text: 'name', value: 'ticket_attribute_id' };
  readonly priceCategoryFields = { text: 'name', value: 'price_category_id' };
  eventId = '';
  ticketTypeId = '';

  readonly ticketTypeForm = this.fb.nonNullable.group({
    ticket_attribute_id: ['', Validators.required],
    name: [''],
    description: [''],
    max_capacity: [1, [Validators.required, Validators.min(1)]],
    min_allowed: [1, [Validators.required, Validators.min(1)]],
    max_allowed: [0, Validators.min(0)],
    price: [0],
    available: [true],
    required_additional_info: [false],
    has_price_categories: [false],
    price_categories: [[] as string[]],
  });

  ngOnInit(): void {
    this.eventId = stringValue(this.route.snapshot.paramMap.get('eventid'));
    this.ticketTypeId = stringValue(this.route.snapshot.paramMap.get('tickettypeid'));
    this.loadAttributes();
    this.loadPriceCategories();
    if (this.eventId && this.ticketTypeId) {
      this.loadTicketType();
    }
  }

  showFieldError(field: 'name' | 'description'): boolean {
    return showControlError(this.ticketTypeForm.controls[field]);
  }

  saveTicketType(): void {
    const requestSession = this.sessions.session();
    if (this.saving()) return;
    if (this.ticketTypeForm.invalid) {
      this.ticketTypeForm.markAllAsTouched();
      return;
    }
    if (!this.eventId) {
      this.setStatus('error', 'No event context is available.');
      return;
    }
    const value = this.ticketTypeForm.getRawValue();
    if (
      value.min_allowed > value.max_capacity ||
      (value.max_allowed > 0 &&
        (value.min_allowed > value.max_allowed || value.max_allowed > value.max_capacity)) ||
      (!value.has_price_categories && value.price < 1)
    ) {
      this.setStatus('error', 'Check ticket capacity, purchase limits and price (at least $1).');
      return;
    }
    const categories = this.selectedCategories();
    if (
      value.has_price_categories &&
      (!categories.length ||
        categories.length !== value.price_categories.length ||
        categories.some(
          (category) => !Number.isFinite(category.price) || Number(category.price) < 0,
        ))
    ) {
      this.setStatus('error', 'Select valid price categories and amounts.');
      return;
    }
    const ticketType = {
      available: value.available,
      max_capacity: value.max_capacity,
      max_allowed: value.max_allowed,
      min_allowed: value.min_allowed,
      price: value.has_price_categories ? 0 : value.price,
      ticket_attribute_id: value.ticket_attribute_id,
      event_id: this.eventId,
      has_price_categories: value.has_price_categories,
      price_categories: value.has_price_categories ? categories : [],
      require_additional_info: value.required_additional_info,
      ...(this.ticketTypeId ? { ticket_type_id: this.ticketTypeId } : {}),
    };
    const request = {
      ...(this.ticketTypeId ? { ticket_type: ticketType } : { ticket_types: [ticketType] }),
      ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
        ? { owner_account_id: this.organizationId() }
        : {}),
    };
    const request$ = this.ticketTypeId
      ? this.eventService.updateOrganizationEventTicketType(
          this.eventId,
          this.ticketTypeId,
          request,
        )
      : this.eventService.saveOrganizationEventTicketType(this.eventId, request);
    saveChannelRequest({
      saving: this.saving,
      request: () => request$,
      next: () => {
        this.setStatus(
          'success',
          this.ticketTypeId
            ? 'Ticket type updated successfully.'
            : 'Ticket type saved successfully.',
        );
        void this.router.navigate(this.eventRoute(['/event', this.eventId, 'tickettypes']));
      },
      error: (error: unknown) => {
        this.setStatus('error', errorMessage(error, 'Unable to save ticket type.'));
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  selectedCategories(): EventPriceCategory[] {
    return this.ticketTypeForm.controls.price_categories.value
      .map((id) => {
        const category = [...this.loadedCategories, ...this.priceCategories()].find(
          (category) => (category.price_category_id ?? category.id) === id,
        );
        return category
          ? {
              ...category,
              price:
                category.name === 'Free' ? 0 : (this.categoryPrices()[id] ?? category.price ?? 0),
            }
          : null;
      })
      .filter((category): category is EventPriceCategory & { price: number } => category !== null);
  }
  setCategoryPrice(id: string, price: number | null): void {
    this.categoryPrices.update((prices) => ({ ...prices, [id]: price ?? 0 }));
  }

  private loadTicketType(): void {
    this.setStatus('info', 'Loading ticket type...');
    this.eventService
      .getOrganizationEventTicketTypeDetails(this.eventId, this.ticketTypeId)
      .subscribe({
        next: (response) => {
          const ticketType = objectFromApi<EventTicketType>(
            response,
            'ticketType',
            'tickettype',
            'ticket_type',
          );
          this.loadedCategories = ticketType.price_categories ?? [];
          this.categoryPrices.set(
            Object.fromEntries(
              this.loadedCategories.map((category) => [
                category.price_category_id ?? category.id ?? '',
                category.price ?? 0,
              ]),
            ),
          );
          this.ticketTypeForm.patchValue({
            ticket_attribute_id: stringValue(
              ticketType.ticket_attribute_id ?? ticketType.ticket_attribute?.ticket_attribute_id,
            ),
            name: stringValue(ticketType.name),
            description: stringValue(ticketType.description),
            max_capacity: Number(ticketType.max_capacity ?? 0),
            min_allowed: Number(ticketType.min_allowed ?? 0),
            max_allowed: Number(ticketType.max_allowed ?? 0),
            price: Number(ticketType.price ?? 0),
            available: ticketType.available !== false,
            required_additional_info:
              (ticketType.require_additional_info ?? ticketType.required_additional_info) === true,
            has_price_categories: ticketType.has_price_categories === true,
            price_categories: priceCategoryIds(ticketType.price_categories),
          });
          this.setStatus('info', '');
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to load ticket type.')),
      });
  }

  private loadAttributes(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    loadRecords({
      request: () => this.eventService.getOrganizationEventAttributes(organizationId),
      rows: this.attributes,
      map: (response) =>
        arrayFromApi<EventAttribute>(response, 'attributesList', 'ticketAttributes', 'attributes'),
      failure: 'Unable to load event attributes. Reload before selecting an attribute.',
      status: (type, message) => this.setStatus(type, message),
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadPriceCategories(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    loadRecords({
      request: () => this.eventService.getOrganizationEventPriceCategories(organizationId),
      rows: this.priceCategories,
      map: (response) =>
        arrayFromApi<EventPriceCategory>(
          response,
          'priceCategoriesList',
          'pricecategories',
          'ticketcategories',
        ),
      failure: 'Unable to load price categories. Reload before selecting categories.',
      status: (type, message) => this.setStatus(type, message),
      current: () => organizationId === this.organizationId(),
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

function priceCategoryIds(categories: unknown): string[] {
  if (!Array.isArray(categories)) {
    return [];
  }
  return categories
    .map((category) => {
      if (typeof category === 'object' && category !== null) {
        const record = category as Record<string, unknown>;
        return stringValue(record['price_category_id'] ?? record['id']);
      }
      return stringValue(category);
    })
    .filter(Boolean);
}
