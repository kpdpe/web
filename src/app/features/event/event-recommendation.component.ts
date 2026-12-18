import { organizationDisplayZone } from '../../shared/ui/organization-display-zone';
import { organizationDateTime } from '../../shared/ui/organization-date';
import { RecommendationImageComponent } from '../../shared/image-field/recommendation-image.component';
import { CampaignSelectorComponent } from '../../shared/campaign-selector/campaign-selector.component';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, UntypedFormGroup, Validators } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { recordArray, numberValue, dateValue } from '../../shared/forms/value-conversion';

type EventEditKind = 'event' | 'ticket' | 'sponsorship';
@Component({
  selector: 'app-event-recommendation',
  imports: [RecommendationImageComponent, CampaignSelectorComponent,
    CurrencyPipe,
    ReactiveFormsModule,
    ButtonModule,
    TextBoxModule,
    NumericTextBoxModule,
    DateTimePickerModule,
    DropDownListModule,
    DialogModule,
  ],
  templateUrl: './event-recommendation.component.html',
  styleUrl: './event-recommendation.component.css',
})
export class EventRecommendationComponent {
  @Input({ required: true }) event!: Record<string, unknown>;
  @Input() showPublishNotice = false;
  @Input() busy = false;
  @Output() readonly imageReadyChange = new EventEmitter<boolean>();
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  get campaignOrganizationId(): string { return organizationIdFor(this.sessions.session()); }
  readonly arrayData = recordArray;
  readonly numberValue = numberValue;
  readonly eventEditVisible = signal(false);
  readonly eventEditKind = signal<EventEditKind>('event');
  readonly campaignControl = this.fb.control<string | null>('__general_fund');
  readonly eventEditForm: UntypedFormGroup = this.fb.group({
    campaign_id: this.campaignControl,
    name: [''],
    description: ['', Validators.required],
    fundraising_goal: [null],
    event_date: [''],
    event_location: [''],
    price: [null],
    attendees_per_ticket: [1],
    type: ['individual'],
    quantity: [1],
    benefits: [''],
  });

  readonly addingEventItem = signal(false);
  private eventEditTarget: Record<string, unknown> | null = null;
  eventImage(item: Record<string, unknown>, event?: Record<string, unknown>): string {
    return (
      this.firstText(
        item['icon_url'],
        item['imageurl'],
        item['image_url'],
        item['event_type_icon_url'],
        item['event_type_image_url'],
      ) ||
      (event
        ? this.firstText(
            event['event_type_icon_url'],
            event['event_type_image_url'],
            event['icon_url'],
            event['imageurl'],
            event['image_url'],
          )
        : '') ||
      '/assets/images/new-ui-image/event-placeholder.jpg'
    );
  }

  eventTypeImage(event: Record<string, unknown>): string {
    return (
      this.firstText(
        event['event_type_icon_url'],
        event['event_type_image_url'],
        event['event_icon_url'],
        event['event_icon_image_url'],
      ) || '/assets/images/new-ui-image/event-placeholder.jpg'
    );
  }

  useEventFallback(domEvent: Event, recommendation?: Record<string, unknown>): void {
    const image = domEvent.target as HTMLImageElement | null;
    const eventTypeIcon = recommendation
      ? this.firstText(
          recommendation['event_type_icon_url'],
          recommendation['event_type_image_url'],
          recommendation['icon_url'],
        )
      : '';

    if (image && eventTypeIcon && image.src !== eventTypeIcon) {
      image.src = eventTypeIcon;
      return;
    }

    if (image && !image.src.endsWith('/assets/images/new-ui-image/event-placeholder.jpg')) {
      image.src = '/assets/images/new-ui-image/event-placeholder.jpg';
    }
  }

  eventDate(event: Record<string, unknown>): unknown {
    return event['event_date'] ?? event['event_datetime'] ?? event['event_start_date'] ?? '';
  }

  eventLocation(event: Record<string, unknown>): string {
    return this.firstText(event['event_location'], event['location'], event['venue']);
  }

  openEventEditor(target: Record<string, unknown>, kind: EventEditKind): void {
    if (this.busy) return;
    this.addingEventItem.set(false);
    this.eventEditTarget = target;
    this.eventEditKind.set(kind);
    this.eventEditForm.reset({
      campaign_id: target['campaign_id'] || '__general_fund',
      name: target['name'] ?? '',
      description: target['description'] ?? '',
      fundraising_goal: target['fundraising_goal'] ?? null,
      event_date: this.dateTimeLocalValue(this.eventDate(target)),
      event_location: this.eventLocation(target),
      price: target['price'] ?? null,
      attendees_per_ticket: target['attendees_per_ticket'] ?? 1,
      type: target['type'] ?? 'individual',
      quantity: target['quantity'] ?? 1,
      benefits: Array.isArray(target['benefits']) ? target['benefits'].join('\n') : '',
    });
    Object.values(this.eventEditForm.controls).forEach((control) => control.clearValidators());
    this.eventEditForm.controls['description'].setValidators([Validators.required]);
    if (kind === 'event') {
      this.eventEditForm.controls['event_date'].setValidators([Validators.required]);
      this.eventEditForm.controls['event_location'].setValidators([
        Validators.required,
        Validators.pattern(/\S/),
      ]);
      this.eventEditForm.controls['name'].setValidators([Validators.required]);
      this.eventEditForm.controls['fundraising_goal'].setValidators([
        Validators.required,
        Validators.min(1),
        Validators.pattern(/^[0-9]+$/),
      ]);
    } else {
      this.eventEditForm.controls['name'].setValidators([Validators.required]);
      this.eventEditForm.controls['price'].setValidators([
        Validators.required,
        Validators.min(1),
        Validators.pattern(/^[0-9]+$/),
      ]);
      if (kind === 'ticket')
        this.eventEditForm.controls['attendees_per_ticket'].setValidators([
          Validators.required,
          Validators.min(1),
        ]);
      if (kind === 'sponsorship')
        this.eventEditForm.controls['quantity'].setValidators([
          Validators.required,
          Validators.min(1),
        ]);
    }
    Object.values(this.eventEditForm.controls).forEach((control) =>
      control.updateValueAndValidity(),
    );
    this.eventEditVisible.set(true);
  }

  addEventItem(kind: 'ticket' | 'sponsorship'): void {
    if (this.busy || this.eventEditVisible()) return;
    this.openEventEditor({}, kind);
    this.addingEventItem.set(true);
  }

  closeEventEditor(): void {
    this.addingEventItem.set(false);
    this.eventEditVisible.set(false);
    this.eventEditTarget = null;
  }

  saveEventEditor(): void {
    if (this.busy || !this.eventEditTarget) return;
    if (this.eventEditForm.invalid) {
      this.eventEditForm.markAllAsTouched();
      return;
    }
    const value = this.eventEditForm.getRawValue();
    const keys =
      this.eventEditKind() === 'event'
        ? ['name', 'description', 'fundraising_goal', 'event_date', 'event_location', 'campaign_id']
        : this.eventEditKind() === 'ticket'
          ? ['name', 'description', 'price', 'attendees_per_ticket', 'type']
          : ['name', 'description', 'price', 'quantity', 'benefits'];
    for (const key of keys) {
      this.eventEditTarget[key] =
        key === 'benefits'
          ? String(value[key] ?? '')
              .split(/\r?\n/)
              .map((item) => item.trim())
              .filter(Boolean)
          : value[key];
    }
    if (this.addingEventItem()) {
      const key = this.eventEditKind() === 'ticket' ? 'tickets' : 'sponsorships';
      this.event[key] = [...this.arrayData(this.event[key]), this.eventEditTarget];
    }
    this.closeEventEditor();
  }

  eventEditorDate(): Date | null {
    const value = this.eventEditForm.controls['event_date'].value;
    const date = value ? new Date(String(value)) : null;
    return date && !isNaN(date.getTime()) ? date : null;
  }

  dateTimeLocalValue(value: unknown): string {
    if (!value) return '';
    const date = new Date(String(value));
    if (Number.isNaN(date.getTime())) return String(value);
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  }

  benefitSummary(sponsor: Record<string, unknown>): string {
    const benefits = Array.isArray(sponsor['benefits']) ? sponsor['benefits'] : [];
    return (
      benefits
        .map((benefit) =>
          typeof benefit === 'object' && benefit !== null
            ? String(
                (benefit as Record<string, unknown>)['label'] ??
                  (benefit as Record<string, unknown>)['name'] ??
                  (benefit as Record<string, unknown>)['value'] ??
                  '',
              )
            : String(benefit ?? ''),
        )
        .filter(Boolean)
        .join(' | ') || 'Benefits included'
    );
  }

  removeEventItem(
    event: Record<string, unknown>,
    key: 'tickets' | 'sponsorships',
    index: number,
  ): void {
    if (this.busy) return;
    const items = event[key];
    if (Array.isArray(items)) items.splice(index, 1);
  }

  private firstText(...values: unknown[]): string {
    return values.map((value) => String(value ?? '').trim()).find(Boolean) ?? '';
  }
  private readonly displayZone = organizationDisplayZone(() => this.campaignOrganizationId);
  formatDate(value: unknown): string {
    return value ? organizationDateTime(value, this.displayZone()) : '';
  }
  titleCase(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }
}
