import { eventAttributeNameKey, eventAttributeOptions, EventAttributeOption } from './event-attribute-options';
import { SaveNoticeService } from '../../shared/ui/save-notice.service';
import { EventSupportNavigationComponent } from './event-support-navigation.component';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';
// import { showControlError } from '../../shared/forms/control-state';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { loadRecords } from '../../shared/ui/load-records';
import { stringValue } from '../../shared/forms/value-conversion';
import { errorMessage } from '../../core/api/api-error';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import {
  CheckBoxSelectionService,
  DropDownListModule,
  MultiSelectModule,
} from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
  AuthSessionService,
  organizationIdFor,
  sessionMatches,
} from '../../core/auth/auth-session.service';
import {
  arrayFromApi,
  EventAttribute,
  EventPriceCategory,
  EventService,
  EventTicketType,
  objectFromApi,
} from './event.service';
import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';

@Component({
  styleUrl: './event-ticket-type-edit.page.css',
  selector: 'app-event-ticket-type-edit-page',
  imports: [
    EventSupportNavigationComponent,
    CampaignSupportBannerComponent,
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
    RegistrationAdditionalInfoComponent,
  ],
  providers: [CheckBoxSelectionService],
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
  private readonly saveNotice = inject(SaveNoticeService);

  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly attributes = signal<readonly EventAttributeOption[]>([]);
  readonly priceCategories = signal<readonly EventPriceCategory[]>([]);
  readonly priceCategoriesLoaded = signal(false);
  readonly categoryPrices = signal<Record<string, number>>({});
  readonly attributeFields = { text: 'displayName', value: 'ticket_attribute_id' };
  readonly priceCategoryFields = { text: 'name', value: 'price_category_id' };
  eventId = '';
  ticketTypeId = '';
  private selectedAttribute?: EventAttribute;
  private pendingPriceCategoryIds: string[] | null = null;
  private readonly loadedCategories = signal<readonly EventPriceCategory[]>([]);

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

  // Mirrors the form's selected ids so the category list recomputes only when the selection changes.
  private readonly selectedCategoryIds = toSignal(
    this.ticketTypeForm.controls.price_categories.valueChanges,
    { initialValue: [] as string[] },
  );

  readonly selectedCategories = computed<(EventPriceCategory & { price: number })[]>(() => {
    const prices = this.categoryPrices();
    const known = [...this.loadedCategories(), ...this.priceCategories()];

    return this.selectedCategoryIds().flatMap((id) => {
      const category = known.find((item) => (item.price_category_id ?? item.id) === id);

      if (!category) return [];

      return [
        {
          ...category,
          // price: category.name === 'Free' ? 0 : (prices[id] ?? category.price ?? 0),
          price: this.isFreePriceCategory(category) ? 0 : (prices[id] ?? category.price ?? 0),
        },
      ];
    });
  });

  isFreePriceCategory(category: EventPriceCategory): boolean {
    return stringValue(category.name).trim().toLowerCase() === 'free';
  }

  ngOnInit(): void {
    this.eventId = stringValue(this.route.snapshot.paramMap.get('eventid'));
    this.ticketTypeId = stringValue(this.route.snapshot.paramMap.get('tickettypeid'));

    this.loadAttributes();
    // Load categories first, then the ticket, so the multiselect has its data before its value.
    // this.loadPriceCategories(() => {
    //   if (this.eventId && this.ticketTypeId) {
    //     this.loadTicketType();
    //   }
    // });
    this.loadPriceCategories();

    if (this.eventId && this.ticketTypeId) this.loadTicketType();
  }

  saveTicketType(): void {
    const session = this.sessions.session();

    if (this.saving()) return;

    if (this.ticketTypeForm.invalid) {
      this.ticketTypeForm.markAllAsTouched();
      this.setStatus('error', 'Select an event attribute and complete the required ticket fields.');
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
        categories.some((category) => !Number.isFinite(category.price) || category.price < 0))
    ) {
      this.setStatus('error', 'Select valid price categories and amounts.');
      return;
    }

    const selectedAttribute = this.attributes().find(
      (attribute) =>
        stringValue(attribute.ticket_attribute_id ?? attribute.id).trim() ===
        stringValue(value.ticket_attribute_id).trim(),
    ) ?? this.selectedAttribute;

    const name = stringValue(value.name).trim() || stringValue(selectedAttribute?.name).trim();

    const description = stringValue(value.description).trim() || stringValue(selectedAttribute?.description).trim();

    const maxCapacity = Number(value.max_capacity ?? 0);
    const maxAllowed = Number(value.max_allowed ?? 0);
    const minAllowed = Number(value.min_allowed ?? 0);
    const price = Number(value.price ?? 0);

    const ticketType = {
      name,
      description,
      available: value.available,
      max_capacity: Number.isFinite(maxCapacity) ? maxCapacity : 0,
      max_allowed: Number.isFinite(maxAllowed) ? maxAllowed : 0,
      min_allowed: Number.isFinite(minAllowed) ? minAllowed : 1,
      price: value.has_price_categories ? 0 : Number.isFinite(price) ? price : 0,
      ticket_attribute_id: stringValue(value.ticket_attribute_id).trim(),
      event_id: this.eventId,
      has_price_categories: value.has_price_categories,
      price_categories: value.has_price_categories ? categories : [],
      require_additional_info: value.required_additional_info,
      ...(this.ticketTypeId ? { ticket_type_id: this.ticketTypeId } : {}),
    };

    const request = {
      ...(this.ticketTypeId ? { ticket_type: ticketType } : { ticket_types: [ticketType] }),
      ...(session?.accountType.toLowerCase() === 'staff'
        ? { owner_account_id: this.organizationId() }
        : {}),
    };

    // Keep both branches as Observables. Do not subscribe inside this condition.
    const request$ = this.ticketTypeId
      ? this.eventService.updateOrganizationEventTicketType(this.eventId, this.ticketTypeId, request)
      : this.eventService.saveOrganizationEventTicketType(this.eventId, request);

    this.saveNotice.begin('Saving ticket type…');

    saveChannelRequest({
      saving: this.saving,
      request: () => request$,
      next: () => {
        this.setStatus(
          'success',
          this.ticketTypeId ? 'Ticket type updated successfully.' : 'Ticket type saved successfully.',
        );

        void this.router.navigate(this.eventRoute(['/event', this.eventId, 'tickettypes']));
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to save ticket type.', true)),
      current: () => session !== null && sessionMatches(session, this.sessions.session()),
    });
  }

  onAttributeChange(event: unknown): void {
    const args = event as {
      value?: unknown;
      itemData?: EventAttribute;
    };

    const attributeId = stringValue(args?.value).trim();

    if (!attributeId) return;

    // Find the selected attribute using its ID.
    // Prefer the loaded attribute list over the dropdown event data.
    const selected =
      this.attributes().find(
        (attribute) =>
          stringValue(
            attribute.ticket_attribute_id ?? attribute.id,
          ).trim() === attributeId,
      ) ?? args?.itemData;

    if (!selected) {
      this.setStatus('error', 'Unable to find the selected event attribute.');
      return;
    }

    const previousAttributeId = stringValue(
      this.selectedAttribute?.ticket_attribute_id ?? this.selectedAttribute?.id,
    ).trim();

    const isGeneralAdmission = attributeId === '00000000-0000-0000-0000-000000000000';
    if (this.ticketTypeId && selected.default && !isGeneralAdmission && attributeId !== previousAttributeId) {
      if (previousAttributeId) {
        this.ticketTypeForm.controls.ticket_attribute_id.setValue(previousAttributeId);
      }

      this.setStatus('error', 'Default event attributes cannot be changed when editing a ticket type.');
      return;
    }

    this.selectedAttribute = selected;

    // Update only these four fields.
    this.ticketTypeForm.patchValue({
      ticket_attribute_id: attributeId,
      name: stringValue(selected.name).trim(),
      description: stringValue(selected.description).trim(),
      max_capacity: Number(selected.max_capacity ?? 0),
    });

    const capacity = Number(selected?.max_capacity ?? 0);
    if (Number.isFinite(capacity) && capacity > 0) {
      this.ticketTypeForm.controls.max_capacity.setValue(capacity);
      this.ticketTypeForm.controls.max_capacity.updateValueAndValidity();
    }

    this.attributes.set(this.attributeChoices(this.attributes()));
  }

  onAttributeOptionsBound(): void {
    const control = this.ticketTypeForm.controls.ticket_attribute_id;
    const selectedId = stringValue(control.value).trim();
    const selectedOption = this.attributes().find(
      (attribute) =>
        stringValue(attribute.ticket_attribute_id ?? attribute.id).trim() === selectedId,
    );

    if (selectedId && selectedOption) {
      control.setValue(selectedId, { emitEvent: false });
    }
  }

  // onAttributeChange(event: unknown): void {
  //   if (this.ticketTypeId) return;
  //   const attributeId = typeof event === 'object' && event !== null && 'value' in event ? event.value : event;
  //   const id = stringValue(attributeId).trim();
  //   if (!id) return;
  //   const selected = this.attributes().find(
  //     (attribute) => stringValue(attribute.ticket_attribute_id ?? attribute.id).trim() === id,
  //   );
  //   if (!selected) return;
  //   this.selectedAttribute = selected;
  //   this.ticketTypeForm.patchValue({
  //     name: stringValue(selected.name).trim(),
  //     description: stringValue(selected.description).trim(),
  //   });
  //   const capacity = Number(selected?.max_capacity ?? 0);
  //   if (Number.isFinite(capacity) && capacity > 0) {
  //     this.ticketTypeForm.controls.max_capacity.setValue(capacity);
  //     this.ticketTypeForm.controls.max_capacity.updateValueAndValidity();
  //   }
  // }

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

          const categories = ticketType.price_categories ?? [];

          this.loadedCategories.set(categories);

          this.categoryPrices.set(
            Object.fromEntries(
              categories.map((category) => [
                category.price_category_id ?? category.id ?? '',
                category.price ?? 0,
              ]),
            ),
          );

          this.ticketTypeForm.patchValue({
            ticket_attribute_id: stringValue(
              ticketType.ticket_attribute_id ??
                ticketType.ticket_attribute?.ticket_attribute_id,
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
            // price_categories: priceCategoryIds(categories),
          });
          this.restorePriceCategorySelection(priceCategoryIds(categories));

          this.restoreSelectedAttribute(ticketType);
          this.setStatus('info', '');
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to load ticket type.')),
      });
  }

  private attributeChoices(attributes: readonly EventAttribute[]): EventAttributeOption[] {
    const selectedId = stringValue(this.ticketTypeForm.controls.ticket_attribute_id.value).trim();
    if (!this.ticketTypeId) return eventAttributeOptions(attributes, selectedId);

    const availableAttributes = attributes.filter((attribute) =>
      !attribute.default || attribute.ticket_attribute_id === '00000000-0000-0000-0000-000000000000',
    );
    const selectedAttributeId = stringValue(
      this.selectedAttribute?.ticket_attribute_id ?? this.selectedAttribute?.id,
    ).trim();
    const currentAttribute =
      attributes.find(
        (attribute) =>
          stringValue(attribute.ticket_attribute_id ?? attribute.id).trim() === selectedId,
      ) ??
      (selectedAttributeId === selectedId ? this.selectedAttribute : undefined);
    const selectableAttributes = [...availableAttributes];

    if (this.selectedAttribute && this.selectedAttribute.default !== true) {
      selectableAttributes.push(this.selectedAttribute);
    }

    const choices = eventAttributeOptions(selectableAttributes, selectedId);

    if (currentAttribute?.default !== true || selectedId === '00000000-0000-0000-0000-000000000000') {
      return choices;
    }

    const currentName = currentAttribute.name?.trim() ?? '';
    const currentNameKey = currentName ? eventAttributeNameKey(currentName) : '';
    const hasSameNameCustom = !!currentNameKey && choices.some(
      (attribute) =>
        !!attribute.name?.trim() &&
        eventAttributeNameKey(attribute.name) === currentNameKey,
    );
    const visibleChoices = hasSameNameCustom
      ? choices.map((attribute) =>
          attribute.name?.trim() && eventAttributeNameKey(attribute.name) === currentNameKey
            ? { ...attribute, displayName: `${attribute.displayName} (Custom)` }
            : attribute,
        )
      : choices;

    return [
      {
        ...currentAttribute,
        displayName: hasSameNameCustom
          ? `${currentName || 'Unnamed attribute'} (Current default)`
          : currentName || 'Unnamed attribute',
      },
      ...visibleChoices,
    ];
  }

  private restoreSelectedAttribute(ticketType: EventTicketType): void {
    const id = this.ticketTypeForm.controls.ticket_attribute_id.value;

    if (!id) return;

    const apply = (attribute: EventAttribute) => {
      this.selectedAttribute = { ...attribute, ticket_attribute_id: id };

      this.attributes.set(this.attributeChoices(this.attributes()));
    };

    // if (ticketType.ticket_attribute?.name) {
    //   apply(ticketType.ticket_attribute);
    //   return;
    // }

    const savedAttribute =
      ticketType.ticket_attribute?.name
        ? ticketType.ticket_attribute
        : this.attributes().find(
            (attribute) =>
              stringValue(attribute.ticket_attribute_id ?? attribute.id).trim() === id.trim(),
          );

    if (savedAttribute) {
      apply(savedAttribute);
      return;
    }

    const organizationId = this.organizationId();

    this.eventService.getOrganizationEventAttributeDetails(organizationId, id)
      .subscribe({
        next: (response) => {
          if (organizationId !== this.organizationId()) return;

          apply(objectFromApi<EventAttribute>(response, 'attribute', 'ticketAttribute'));
        },
        error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load the saved ticket attribute.')),
    });
  }

  private loadAttributes(): void {
    const organizationId = this.organizationId();

    if (!organizationId) return;

    loadRecords({
      request: () =>
        this.eventService.getOrganizationEventAttributes(organizationId),
      rows: this.attributes,
      map: (response) =>
        this.attributeChoices(
          arrayFromApi<EventAttribute>(response, 'attributesList', 'ticketAttributes', 'attributes' ),
        ),
      failure: 'Unable to load event attributes. Reload before selecting an attribute.',
      status: (type, message) => this.setStatus(type, message),
      current: () => organizationId === this.organizationId(),
    });
  }
  // private loadPriceCategories(onLoaded?: () => void): void {
  private loadPriceCategories(): void {
    const organizationId = this.organizationId();

    if (!organizationId) {
      this.priceCategoriesLoaded.set(true);
      // onLoaded?.();
      this.applyPendingPriceCategorySelection();
      return;
    }

    this.eventService.getOrganizationEventPriceCategories(organizationId)
      .subscribe({
        next: (response) => {
          if (organizationId !== this.organizationId()) return;

          this.priceCategories.set(
            arrayFromApi<EventPriceCategory>(
              response,
              'priceCategoriesList',
              'pricecategories',
              'ticketcategories',
            ),
          );

          this.priceCategoriesLoaded.set(true);
          // onLoaded?.();
          this.applyPendingPriceCategorySelection();
        },
        error: (error: unknown) => {
          this.setStatus(
            'error',
            errorMessage(error, 'Unable to load price categories. Reload before selecting categories.'),
          );

          this.priceCategoriesLoaded.set(true);
          // onLoaded?.();
          this.applyPendingPriceCategorySelection();
        },
      });
  }

  private restorePriceCategorySelection(categoryIds: string[]): void {
    if (!this.priceCategoriesLoaded()) {
      this.pendingPriceCategoryIds = categoryIds;
      return;
    }

    this.ticketTypeForm.controls.price_categories.setValue(categoryIds);
  }

  private applyPendingPriceCategorySelection(): void {
    if (this.pendingPriceCategoryIds === null) return;

    this.ticketTypeForm.controls.price_categories.setValue(this.pendingPriceCategoryIds);
    this.pendingPriceCategoryIds = null;
  }

  private organizationId(): string {
    const session = this.sessions.session();

    return (
      this.supportContext?.value.organization.organization_id ??
      stringValue(organizationIdFor(session))
    );
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
    this.saveNotice.show(type, message);
  }

  selectedAttributeName(): string {
    return stringValue(this.selectedAttribute?.name).trim();
  }

  selectedAttributeLabel(): string {
    return stringValue(this.selectedAttribute?.label).trim();
  }

  selectedAttributeDescription(): string {
    return stringValue(this.selectedAttribute?.description).trim();
  }
}

function priceCategoryIds(categories: unknown): string[] {
  if (!Array.isArray(categories)) return [];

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