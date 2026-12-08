import { SaveNoticeService } from '../ui/save-notice.service';
import { validationErrorMessage } from '../../core/api/api-error';
import { ThankYouGiftSetupComponent } from '../intake-editor/thank-you-gift-setup.component';
import { DONOR_REQUEST_CATALOG, DonorRequestPreset } from './donor-request-catalog';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { dateValue } from '../forms/value-conversion';
import { StoreService } from '../../features/store/store.service';
import { AuctionService } from '../../features/auction/auction.service';
import { RaffleService } from '../../features/raffle/raffle.service';
import { Component, DestroyRef, Input, Output, EventEmitter, OnChanges, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule, CheckBoxModule, RadioButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { finalize } from 'rxjs';
import { arrayFromApi } from '../../core/api/api-response';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { EventService } from '../../features/event/event.service';
import { ClassService } from '../../features/class/class.service';
import { confirmAction } from '../ui/confirm-action';

export interface RegistrationField {
  intake_condition?: { minimum_amount: number; exclusive_minimum?: boolean; frequency: string; depends_on?: string };
  datafield_id: string;
  label: string;
  type: string;
  required: boolean;
  display_order: number;
  source?: string;
  source_id?: string;
  private_id?: string;
  privacy_state?: string;
  list_items?: {
    list_item_text: string;
    data_ext?: string;
    data_ext_type?: string;
  }[];
  [key: string]: unknown;
}

type RegistrationDateField = 'min_date' | 'max_date' | 'default_date';

/**
 * Phrases that ask donors for a government-issued identifier. The Donation
 * Intake question guidelines forbid these ("Do not request medical
 * information, government identifiers, payment credentials, or marketing
 * consent."), so a question that requests one is blocked at save time with a
 * validation message instead of being added to the draft.
 */
export const GOVERNMENT_ID_REQUEST_PATTERNS: readonly RegExp[] = [
  /\bgovernment[\s-]*id/,
  /\bgovt\.?[\s-]*id/,
  /\bgov[\s-]*id\b/,
  /\bgovernment[\s-]*identifier/,
  /\bgovernment[\s-]*issued/,
  /\bgovernment[\s-]*identification/,
  /\bnational[\s-]*id\b/,
  /\bsocial[\s-]*security/,
  /\bssn\b/,
  /\bdriver'?s[\s-]*licen[cs]e/,
  /\bdriving[\s-]*licen[cs]e/,
  /\bpassport/,
  /\bstate[\s-]*id\b/,
];

export function requestsGovernmentId(text: string): boolean {
  const normalized = text.toLowerCase().replace(/[’‘]/g, "'");
  return GOVERNMENT_ID_REQUEST_PATTERNS.some((pattern) => pattern.test(normalized));
}

@Component({
  selector: 'app-registration-additional-info',
  imports: [
    ReactiveFormsModule,
    ThankYouGiftSetupComponent,
    RadioButtonModule,
    ButtonModule,
    CheckBoxModule,
    SwitchModule,
    DatePickerModule,
    TimePickerModule,
    DropDownListModule,
    GridModule,
    NumericTextBoxModule,
    TextBoxModule,
    DialogModule,
  ],
  providers: [PageService, SortService],
  templateUrl: './registration-additional-info.component.html',
  styleUrl: './registration-additional-info.component.css',
})
export class RegistrationAdditionalInfoComponent implements OnChanges {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  @Input() source: 'event' | 'tickettype' | 'class' | 'raffle' | 'auction' | 'store' | 'campaign' = 'event';
  @Input() moduleId = '';
  @Output() readonly givingOptionsRequested = new EventEmitter<void>();
  @Input() readOnly = false;
  @Input() draftFields: RegistrationField[] = [];
  @Output() readonly draftFieldsChange = new EventEmitter<RegistrationField[]>();
  readonly campaignFieldTypes = [
    { type: 'Text', name: 'Short text' }, { type: 'LongText', name: 'Long text' },
    { type: 'List', name: 'Dropdown' }, { type: 'SingleChoice', name: 'Single choice' },
    { type: 'MultipleChoice', name: 'Multiple choice' }, { type: 'Boolean', name: 'Checkbox / Yes or No' },
    { type: 'Phone', name: 'Phone' }, { type: 'Email', name: 'Email' },
    { type: 'Address', name: 'Address' }, { type: 'Numeric', name: 'Number' },
  ];
  get previewFields(): RegistrationField[] {
    return this.fields().filter(field => field['enabled'] !== false);
  }
  readonly previewAddressLabels = ['Street address', 'Apartment / suite (optional)', 'City', 'State / province', 'Postal code', 'Country'];
  readonly requestCatalog = DONOR_REQUEST_CATALOG;
  readonly previewOpen = signal(false);
  readonly giftSetupOpen = signal(false);
  private draggedFieldId = '';

  chooseRequest(preset: DonorRequestPreset): void {
    if (this.readOnly || this.busy()) return;
    if (preset.id === 'monthly') { this.givingOptionsRequested.emit(); return; }
    if (preset.id === 'gift') { this.giftSetupOpen.set(true); return; }
    if (this.fields().length >= 20) return;
    this.openEditor();
    if (preset.type) this.form.patchValue({ label: preset.label ?? preset.title, type: preset.type, help_text: preset.help ?? '' });
  }

  addGiftRequests(requests: RegistrationField[]): void {
    if (this.readOnly || this.busy()) return;
    const fields = [...this.fields(), ...requests.map((field, index) => ({
      ...field, source: 'campaign', source_id: this.moduleId, display_order: this.fields().length + index + 1,
    }))];
    if (fields.length > 20 || fields.filter(field => field.required).length > 10) {
      this.fieldError.set('The gift exceeds the limit of 20 questions or 10 required questions. Remove requests and try again.');
      this.giftSetupOpen.set(false);
      return;
    }
    this.publishDraft(fields);
    this.giftSetupOpen.set(false);
  }
  requestIcon(field: RegistrationField): string {
    return this.requestCatalog.find(item => item.type === field.type)?.icon ?? 'bi-card-text';
  }

  beginReorder(field: RegistrationField, event: DragEvent): void {
    if (this.readOnly || !this.canEdit(field)) { event.preventDefault(); return; }
    this.draggedFieldId = field.datafield_id;
    event.dataTransfer?.setData('text/plain', field.datafield_id);
  }

  dropRequest(target: RegistrationField, event: DragEvent): void {
    event.preventDefault();
    const index = this.fields().findIndex(item => item.datafield_id === target.datafield_id);
    this.reorderRequest(this.draggedFieldId, index);
    this.draggedFieldId = '';
  }

  moveRequest(field: RegistrationField, offset: number): void {
    this.reorderRequest(field.datafield_id, this.fields().findIndex(item => item.datafield_id === field.datafield_id) + offset);
  }

  private reorderRequest(id: string, target: number): void {
    const fields = [...this.fields()];
    const source = fields.findIndex(item => item.datafield_id === id);
    if (this.readOnly || this.busy() || source < 0 || target < 0 || target >= fields.length || !this.canEdit(fields[source])) return;
    if (fields.slice(Math.min(source, target), Math.max(source, target) + 1).some(item => !this.canEdit(item))) return;
    const [field] = fields.splice(source, 1);
    fields.splice(target, 0, field);
    this.publishDraft(fields.map((item, index) => ({ ...item, display_order: index + 1 })));
  }

  readonly suggestedFields = [
    { label: 'Mailing address', type: 'Address' },
    { label: 'Phone number', type: 'Phone' },
    { label: 'How did you hear about us?', type: 'Text' },
    { label: 'Comments', type: 'LongText' },
  ];

  addSuggestedField(preset: { label: string; type: string }): void {
    if (this.fields().length >= 20) return;
    this.openEditor();
    this.form.patchValue({ label: preset.label, type: preset.type });
  }

  updateFieldToggle(field: RegistrationField, key: 'enabled' | 'required', checked: boolean | undefined): void {
    // Native change events also bubble from Syncfusion's checkbox input.
    // Only its component event carries the selected state; missing is not false.
    if (typeof checked !== 'boolean') return;
    if (this.source !== 'campaign' || this.readOnly || !this.canEdit(field) || this.busy()) return;
    const fields = this.fields().map(item => item.datafield_id === field.datafield_id ? { ...item, [key]: checked } : item);
    if (fields.filter(item => item.required).length > 10) {
      this.fieldError.set('You can make up to 10 questions required.');
      return;
    }
    this.fieldError.set('');
    this.publishDraft(fields);
  }

  requiredLimitReached(field: RegistrationField): boolean {
    return !field.required && this.fields().filter(item => item.required).length >= 10;
  }

  fieldTypeName(type: string): string {
    return this.campaignFieldTypes.find(item => item.type === type)?.name ?? type;
  }

  duplicateField(field: RegistrationField): void {
    if (this.readOnly) return;
    this.openEditor();
    this.form.patchValue({ ...field, label: field.label + ' (copy)', display_order: this.fields().length + 1 });
    this.options.set(structuredClone(field.list_items ?? []));
  }
  private publishDraft(fields: RegistrationField[]): void {
    const ordered = fields.sort((a, b) => a.display_order - b.display_order)
      .map((field, index) => ({ ...field, display_order: index + 1 }));
    this.fields.set(ordered);
    this.draftFieldsChange.emit(ordered);
    this.editorOpen.set(false);
  }
  @Input() enabled = false;
  @Input() heading = 'Attendee Information Request';
  @Input() availableDonationFrequencies: string[] = ['onetime'];
  private readonly raffle = inject(RaffleService);
  private readonly auction = inject(AuctionService);
  private readonly store = inject(StoreService);
  private readonly events = inject(EventService);
  private readonly classes = inject(ClassService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private loadedContext = '';
  private requestVersion = 0;
  private editingField: RegistrationField | null = null;
  readonly fields = signal<RegistrationField[]>([]);
  readonly loading = signal(false);
  readonly busy = signal(false);
  private readonly saveNotice = inject(SaveNoticeService);
  readonly error = signal('');
  readonly editorOpen = signal(false);
  readonly fieldError = signal('');
  readonly fieldValidationError = signal('');
  readonly dateInputErrors = signal<Partial<Record<RegistrationDateField, string>>>({});
  readonly options = signal<NonNullable<RegistrationField['list_items']>>([]);
  readonly promoCodes = signal<string[]>([]);
  readonly loadingPromoCodes = signal(false);
  readonly optionText = this.fb.nonNullable.control('');
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly sortSettings = {
    columns: [{ field: 'display_order', direction: 'Ascending' }],
  };
  readonly typeFields = { text: 'name', value: 'type' };
  readonly fieldTypes = [
    { type: 'Text', name: 'Text' },
    { type: 'Date', name: 'Date' },
    { type: 'Phone', name: 'Phone' },
    { type: 'Boolean', name: 'Yes/No' },
    { type: 'Email', name: 'Email' },
    { type: 'Numeric', name: 'Number' },
    { type: 'Time', name: 'Time' },
  ];
  readonly classFieldTypes = [...this.fieldTypes, { type: 'List', name: 'Options' }];
  readonly form = this.fb.nonNullable.group({
    eligibility_enabled: [false],
    eligibility_minimum: [0],
    eligibility_exclusive: [false],
    eligibility_frequency: ['both'],
    help_text: [''],
    placeholder: [''],
    enabled: [true],
    require_true: [false],
    label: ['', [Validators.required, Validators.pattern(/\S/)]],
    type: ['Text', Validators.required],
    required: [false],
    display_order: [1, [Validators.required, Validators.min(1)]],
    min_len: [null as number | null],
    max_len: [null as number | null],
    default_text: [''],
    min_number: [null as number | null],
    max_number: [null as number | null],
    default_number: [null as number | null],
    min_date: [null as Date | null],
    max_date: [null as Date | null],
    default_date: [null as Date | null],
    min_timeofday: [null as Date | null],
    max_timeofday: [null as Date | null],
    default_timeofday: [null as Date | null],
  });

  get eligibilityFrequencyOptions(): { text: string; value: string }[] {
    const frequencies = new Set(this.availableDonationFrequencies.map(value =>
      value.toLowerCase().replace(/[-_]/g, '')));
    const supportsOneTime = frequencies.has('onetime');
    const supportsRecurring = [...frequencies].some(value => value !== 'onetime');
    return [
      ...(supportsOneTime && supportsRecurring ? [{ text: 'One-time and recurring', value: 'both' }] : []),
      ...(supportsOneTime ? [{ text: 'One-time', value: 'onetime' }] : []),
      ...(supportsRecurring ? [{ text: 'Any recurring', value: 'recurring' }] : []),
      ...(frequencies.has('monthly') ? [{ text: 'Monthly', value: 'monthly' }] : []),
    ];
  }

  get organizationId(): string {
    return (this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())) || '';
  }
  get service(): EventService | ClassService | RaffleService | AuctionService | StoreService {
    if (this.source === 'raffle') return this.raffle;
    if (this.source === 'auction') return this.auction;
    if (this.source === 'store') return this.store;
    return this.source === 'class' ? this.classes : this.events;
  }
  get isEditing(): boolean {
    return this.editingField !== null;
  }

  get minimumOrder(): number {
    return this.fields().filter((field) => !this.canEdit(field)).length + 1;
  }

  ngOnChanges(): void {
    if (this.source === 'campaign') {
      this.fields.set(structuredClone(this.draftFields));
      return;
    }
    const context = `${this.source}:${this.organizationId}:${this.moduleId}`;
    if (context !== this.loadedContext) {
      this.requestVersion++;
      this.fields.set([]);
      this.error.set('');
      this.editorOpen.set(false);
      this.loadedContext = '';
    }
    if (this.enabled && this.moduleId && this.organizationId && context !== this.loadedContext) {
      this.load();
    }
  }

  load(): void {
    if (this.source === 'campaign') return;
    if (!this.moduleId || !this.organizationId) return;
    const version = ++this.requestVersion;
    this.loading.set(true);
    this.error.set('');
    this.service
      .getRegistrationFields(this.organizationId, this.moduleId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          if (version === this.requestVersion) this.loading.set(false);
        }),
      )
      .subscribe({
        next: (response) => {
          if (version !== this.requestVersion) return;
          this.fields.set([...arrayFromApi<RegistrationField>(response, 'datafields', 'fields')]);
          this.loadedContext = `${this.source}:${this.organizationId}:${this.moduleId}`;
        },
        error: () => {
          if (version === this.requestVersion)
            this.error.set('Unable to load data requests. Please retry.');
        },
      });
  }

  canEdit(field: RegistrationField): boolean {
    return !field.private_id?.trim() && (!field.privacy_state || field.privacy_state === 'public');
  }

  openGridEditor(id: string): void {
    // Grid template contexts include UI functions; edit the original API record.
    const field = this.fields().find((record) => record.datafield_id === id);
    if (field) this.openEditor(field);
  }

  openEditor(field?: RegistrationField): void {
    if (this.readOnly || this.busy() || this.loading() || !this.moduleId || (field && !this.canEdit(field))) return;
    this.editingField = field ? structuredClone(field) : null;
    const savedEligibilityFrequency = field?.intake_condition?.frequency ?? 'both';
    const eligibilityFrequency = this.eligibilityFrequencyOptions.some(option => option.value === savedEligibilityFrequency)
      ? savedEligibilityFrequency
      : this.eligibilityFrequencyOptions[0]?.value ?? 'onetime';
    this.fieldError.set('');
    this.fieldValidationError.set('');
    this.dateInputErrors.set({});
    this.options.set(structuredClone(field?.list_items ?? []));
    this.optionText.reset();
    this.form.reset({
      eligibility_enabled: !!field?.intake_condition,
      eligibility_minimum: field?.intake_condition?.minimum_amount ?? 0,
      eligibility_exclusive: field?.intake_condition?.exclusive_minimum ?? false,
      eligibility_frequency: eligibilityFrequency,
      help_text: String(field?.['help_text'] ?? ''),
      placeholder: String(field?.['placeholder'] ?? ''),
      enabled: field?.['enabled'] !== false,
      require_true: field?.['require_true'] === true,
      label: field?.label ?? '',
      type: field?.type ?? 'Text',
      required: field?.required ?? false,
      display_order:
        field && field.display_order !== 2147483647
          ? field.display_order
          : this.fields().length + (field ? 0 : 1),
      min_len: this.number(field?.['min_len']),
      max_len: this.number(field?.['max_len']),
      default_text: String(field?.['default_text'] ?? '').trim(),
      min_number: this.number(field?.['min_number']),
      max_number: this.number(field?.['max_number']),
      default_number: this.number(field?.['default_number']),
      min_date: this.date(field?.['min_date']),
      max_date: this.date(field?.['max_date']),
      default_date: this.date(field?.['default_date']),
      min_timeofday: this.date(field?.['min_timeofday']),
      max_timeofday: this.date(field?.['max_timeofday']),
      default_timeofday: this.date(field?.['default_timeofday']),
    });
    this.editorOpen.set(true);
    if (field?.type === 'List') this.loadPromoCodes();
  }

  closeEditor(): void {
    if (!this.busy()) this.editorOpen.set(false);
  }

  addOption(): void {
    const text = this.optionText.value.trim();
    if (
      !text ||
      this.options().some((option) => option.list_item_text.toLowerCase() === text.toLowerCase())
    ) {
      this.fieldError.set('Enter a unique, non-empty option.');
      return;
    }
    this.options.update((options) => [...options, { list_item_text: text }]);
    this.optionText.reset();
    this.fieldError.set('');
  }

  removeOption(index: number): void {
    this.options.update((options) => options.filter((_, i) => i !== index));
  }

  setOptionPromo(index: number, value: string): void {
    this.options.update((options) =>
      options.map((option, i) =>
        i === index
          ? {
              ...option,
              data_ext: value.trim(),
              data_ext_type: value.trim() ? 'promocode' : '',
            }
          : option,
      ),
    );
  }

  trackDateInput(field: RegistrationDateField, event: unknown): void {
    const text = this.nativeInputText(event).trim();
    if (!text || this.isFormattedCalendarDate(text)) {
      this.setDateInputError(field, '');
      return;
    }
    this.setDateInputError(field, 'Enter a valid date in MM/DD/YYYY format.');
  }

  datePickerValueChanged(field: RegistrationDateField, event: unknown): void {
    if (
      typeof event === 'object' &&
      event !== null &&
      'value' in event &&
      this.isValidDate(event.value)
    ) {
      this.setDateInputError(field, '');
    }
  }

  clearDateInputError(field: RegistrationDateField): void {
    this.setDateInputError(field, '');
  }

  private nativeInputText(event: unknown): string {
    if (typeof event !== 'object' || event === null || !('target' in event)) return '';
    const target = event.target;
    if (
      typeof target === 'object' &&
      target !== null &&
      'value' in target &&
      typeof target.value === 'string'
    ) {
      return target.value;
    }
    return '';
  }

  private setDateInputError(field: RegistrationDateField, message: string): void {
    this.dateInputErrors.update((errors) => {
      const updated = { ...errors };
      if (message) updated[field] = message;
      else delete updated[field];
      return updated;
    });
  }

  private isValidDate(value: unknown): value is Date {
    return value instanceof Date && Number.isFinite(value.getTime());
  }

  private isFormattedCalendarDate(value: string): boolean {
    const parts = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
    if (!parts) return false;
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    const year = Number(parts[3]);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  }

  loadPromoCodes(): void {
    if (this.source !== 'class' || !this.moduleId || this.loadingPromoCodes()) return;
    this.loadingPromoCodes.set(true);
    this.classes
      .getOrganizationPromoCodes(this.organizationId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loadingPromoCodes.set(false)),
      )
      .subscribe({
        next: (response) => {
          const codes = arrayFromApi<{
            code: string;
            category?: string;
            category_items?: { category_id: string }[];
          }>(response, 'promocodes', 'promo_codes');
          this.promoCodes.set(
            codes
              .filter(
                (code) =>
                  code.category?.toLowerCase() === 'class' &&
                  code.category_items?.some((item) => item.category_id === this.moduleId),
              )
              .map((code) => code.code),
          );
        },
        error: () =>
          this.fieldError.set(
            'Unable to load class promo codes. Existing option selections are preserved.',
          ),
      });
  }

  saveField(): void {
    if (this.busy() || !this.moduleId || !this.organizationId) return;
    this.fieldError.set('');
    this.fieldValidationError.set('');
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.fieldError.set('Complete the field label, type, and display order.');
      return;
    }
    const value = this.form.getRawValue();
    if (
      !Number.isInteger(value.display_order) ||
      value.display_order < this.minimumOrder ||
      value.display_order > this.fields().length + (this.isEditing ? 0 : 1)
    ) {
      this.fieldError.set('Display order must be a whole number within the available fields.');
      return;
    }
    const field: RegistrationField = {
      ...this.editingField,
      datafield_id: this.editingField?.datafield_id ?? '',
      label: value.label.trim(),
      type: value.type,
      required: value.required,
      display_order: value.display_order,
      source: this.source,
      source_id: this.moduleId,
    };
    if (value.type === 'Date') {
      const dateFields: RegistrationDateField[] = ['min_date', 'max_date', 'default_date'];
      const invalidDateField = dateFields.find((key) => {
        const date: unknown = value[key];
        return date !== null && date !== '' && !this.isValidDate(date);
      });
      if (invalidDateField) {
        this.setDateInputError(invalidDateField, 'Enter a valid date in MM/DD/YYYY format.');
        return;
      }
      if (Object.values(this.dateInputErrors()).some(Boolean)) return;
    }
    if (this.source === 'class' || this.source === 'campaign') {
      const ranges: Record<string, [string, string, string]> = {
        Text: ['min_len', 'max_len', 'default_text'],
        Numeric: ['min_number', 'max_number', 'default_number'],
        Date: ['min_date', 'max_date', 'default_date'],
        Time: ['min_timeofday', 'max_timeofday', 'default_timeofday'],
      };
      const range = ranges[value.type];
      if (range) {
        const values = value as Record<string, unknown>;
        const [minKey, maxKey, defaultKey] = range;
        const minimum = values[minKey] as number | Date | null;
        const maximum = values[maxKey] as number | Date | null;
        const fallback = values[defaultKey];
        const comparableDefault =
          value.type === 'Text' ? String(fallback).length : (fallback as number | Date | null);
        if (
          value.type === 'Text' &&
          ((minimum !== null && Number(minimum) < 0) || (maximum !== null && Number(maximum) < 1))
        ) {
          this.fieldValidationError.set(
            'Minimum Length must be zero or greater, and Maximum Length must be at least one.',
          );
          return;
        }
        if (minimum !== null && maximum !== null && minimum > maximum) {
          this.fieldValidationError.set(
            value.type === 'Text'
              ? `Minimum Length (${minimum}) must not exceed Maximum Length (${maximum}).`
              : value.type === 'Date'
                ? 'Minimum Date must not be after Maximum Date.'
                : 'Minimum value must not exceed maximum value.',
          );
          return;
        }
        if (
          fallback !== null &&
          fallback !== '' &&
          comparableDefault !== null &&
          minimum !== null &&
          comparableDefault < minimum
        ) {
          this.fieldValidationError.set(
            value.type === 'Text'
              ? `Default Text length (${comparableDefault}) is below Minimum Length (${minimum}).`
              : value.type === 'Date'
                ? 'Default Date must not be before Minimum Date.'
                : 'Default value is below the minimum value.',
          );
          return;
        }
        if (
          fallback !== null &&
          fallback !== '' &&
          comparableDefault !== null &&
          maximum !== null &&
          comparableDefault > maximum
        ) {
          this.fieldValidationError.set(
            value.type === 'Text'
              ? `Default Text length (${comparableDefault}) exceeds Maximum Length (${maximum}).`
              : value.type === 'Date'
                ? 'Default Date must not be after Maximum Date.'
                : 'Default value exceeds the maximum value.',
          );
          return;
        }
        for (const key of range) field[key] = values[key];
      }
      if (['List', 'SingleChoice', 'MultipleChoice'].includes(value.type)) {
        if (!this.options().length) {
          this.fieldError.set('Add at least one option.');
          return;
        }
        field.list_items = this.options();
      }
    }
    if (this.source === 'campaign') {
      field.datafield_id ||= crypto.randomUUID();
      if (value.eligibility_enabled && (!Number.isFinite(value.eligibility_minimum) || value.eligibility_minimum < 0)) {
        this.fieldError.set('Enter a minimum donation amount of zero or more.');
        return;
      }
      field.intake_condition = value.eligibility_enabled ? {
        minimum_amount: value.eligibility_minimum,
        exclusive_minimum: value.eligibility_exclusive,
        frequency: value.eligibility_frequency,
        depends_on: this.editingField?.intake_condition?.depends_on,
      } : this.editingField?.intake_condition?.depends_on ? { minimum_amount: 0, frequency: 'both', depends_on: this.editingField.intake_condition.depends_on } : undefined;
      if (this.fields().some(item => item.intake_condition?.depends_on === field.datafield_id) &&
          (value.type !== 'Boolean' || value.require_true)) {
        this.fieldError.set('A gift with dependent questions must remain a yes/no question.');
        return;
      }
      field['enabled'] = value.enabled;
      field['help_text'] = value.help_text;
      field['placeholder'] = value.placeholder;
      field['require_true'] = value.require_true;
      field['reg_ex'] = '';
      field['max_len'] = value.max_len ?? (value.type === 'LongText' ? 2000 : 500);
      if (
        requestsGovernmentId(
          [field.label, value.help_text, value.placeholder, ...this.options().map((option) => option.list_item_text)].join('\n'),
        )
      ) {
        this.fieldError.set(
          "Do not request government ID information. Remove any request for a government ID number, Social Security number, driver's license, or passport number.",
        );
        return;
      }
      const changes = this.isEditing ? this.reorderedFields(field) : [field];
      const fields = [...this.fields().filter(item => !changes.some(change => change.datafield_id === item.datafield_id)), ...changes].map(item => {
          if (item.intake_condition?.depends_on !== field.datafield_id) return item;
          return { ...item, intake_condition: {
            ...(field.intake_condition ?? { minimum_amount: 0, frequency: 'both' }),
            depends_on: field.datafield_id,
          } };
        });
      if (fields.length > 20 || fields.filter(item => item.required).length > 10 ||
          field.label.length > 160 || value.help_text.length > 500 || value.placeholder.length > 160 ||
          /[<>]/.test(field.label + value.help_text + value.placeholder) || this.options().length > 30) {
        this.fieldError.set('Use plain text, at most 20 questions (10 required), labels up to 160 characters, help up to 500 characters, and at most 30 options.');
        return;
      }
      this.publishDraft(fields);
      return;
    }
    const request = this.isEditing
      ? this.service.updateRegistrationFields(this.organizationId, this.moduleId, {
          source_id: this.moduleId,
          datafields: this.reorderedFields(field),
        })
      : this.service.saveRegistrationField(this.organizationId, this.moduleId, {
          source_id: this.moduleId,
          source: this.source,
          datafield: field,
        });
    this.busy.set(true);
    this.form.controls.required.disable();
    this.fieldError.set('');
    if (this.source === 'event') this.saveNotice.begin('Saving additional information…');
    request
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.busy.set(false);
          this.form.controls.required.enable();
        }),
      )
      .subscribe({
        next: () => {
          this.editorOpen.set(false);
          if (this.source === 'event') this.saveNotice.show('success', 'Additional information saved successfully.');
          this.load();
        },
        error: (error: unknown) => {
          const message = validationErrorMessage(error, 'Unable to save this data request. Your changes are still here; please retry.');
          this.fieldError.set(message);
          if (this.source === 'event') this.saveNotice.show('error', message);
        },
      });
  }

  private reorderedFields(field: RegistrationField): RegistrationField[] {
    const previousOrder = this.editingField?.display_order ?? field.display_order;
    const changes = [field];
    for (const sibling of this.fields()) {
      if (sibling.datafield_id === field.datafield_id || !this.canEdit(sibling)) continue;
      let order = sibling.display_order;
      if (
        previousOrder < field.display_order &&
        order > previousOrder &&
        order <= field.display_order
      )
        order--;
      if (
        previousOrder > field.display_order &&
        order >= field.display_order &&
        order < previousOrder
      )
        order++;
      if (order !== sibling.display_order) changes.push({ ...sibling, display_order: order });
    }
    return changes;
  }

  async deleteField(field: RegistrationField): Promise<void> {
    if (this.readOnly || this.busy() || !this.canEdit(field) || !field.datafield_id) return;
    if (!(await confirmAction(`Delete the data request “${field.label}” and any dependent gift questions?`))) return;
    if (this.source === 'campaign') {
      this.publishDraft(this.fields().filter(item => item.datafield_id !== field.datafield_id && item.intake_condition?.depends_on !== field.datafield_id));
      return;
    }
    this.busy.set(true);
    this.service
      .deleteRegistrationField(this.organizationId, this.moduleId, field.datafield_id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: () => this.load(),
        error: () => this.error.set('Unable to delete this data request. Please retry.'),
      });
  }

  private number(value: unknown): number | null {
    return typeof value === 'number' ? value : null;
  }
  private date(value: unknown): Date | null {
    return dateValue(value);
  }
}
