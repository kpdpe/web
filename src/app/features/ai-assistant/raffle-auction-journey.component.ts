import { raffleBundleError } from '../../shared/sponsorship/raffle-bundle-validation';
import { RecommendationImageComponent } from '../../shared/image-field/recommendation-image.component';
import { imagePublicationBlocked, isChannelPublishAction } from '../../shared/image-field/recommendation-image-policy';
import { CampaignSelectorComponent } from '../../shared/campaign-selector/campaign-selector.component';
import { FormControl } from '@angular/forms';
import { recommendedJourneyImage } from './journey-image';
import { dateString } from '../../shared/forms/calendar-date';
import { DatePickerModule, DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { admissionSuggestions, repriceAdmissions } from './admission-packages';
import { RafflePrizesComponent } from './raffle-prizes.component';
import { draftActionLabel, isCreateDraftAction, isSecondaryJourneyAction, isForwardJourneyAction } from './journey-action-presentation';
import { CampaignPublishedComponent } from './campaign-published.component';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';

type Values = Record<string, any>;
const record = (value: unknown): Values =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Values) : {};
const clone = (value: Values): Values => JSON.parse(JSON.stringify(value));

@Component({
  selector: 'app-raffle-auction-journey',
  imports: [RecommendationImageComponent, CampaignSelectorComponent,
    RafflePrizesComponent,
    CampaignPublishedComponent,
    CommonModule,
    FormsModule,
    RouterLink,
    ButtonModule, SwitchModule,
    DialogModule,
    TextBoxModule,
    NumericTextBoxModule,
    DropDownListModule,
    MultiSelectModule,
    DatePickerModule,
    DateTimePickerModule,
  ],
  templateUrl: './raffle-auction-journey.component.html',
  styleUrl: './raffle-auction-journey.component.css',
})
export class RaffleAuctionJourneyComponent implements OnChanges {
  @Input() organizationId = '';
  readonly campaignControl = new FormControl<string | null>('__general_fund');
  get campaignOrganizationId(): string { return this.organizationId || String(this.data['organization_id'] || ''); }

  readonly admissionTicketTypes = ['General Admission', 'Couples Admission', 'Group of 4', 'Table of 8', 'Table of 10', 'Other'];
  readonly admissionFormats = ['General Admission', 'Gala', 'Dinner', 'Luncheon', 'Other'];
  admissionTicketType = 'General Admission';
  readonly isSecondaryJourneyAction = isSecondaryJourneyAction;
  readonly draftActionLabel = draftActionLabel;
  readonly isCreateDraftAction = isCreateDraftAction;
  readonly isForwardJourneyAction = isForwardJourneyAction;
  @Input() data: Values = {};
  @Input() type = '';
  @Input() busy = false;
  publicationImageReady = false;
  get imagePublishPending(): boolean { return imagePublicationBlocked(this.data, this.publicationImageReady); }
  get showPublishNotice(): boolean {
    return this.guided || this.visibleActions.some(isChannelPublishAction);
  }

  imageBlocksAction(action: Record<string, unknown>): boolean { return isChannelPublishAction(action) && this.imagePublishPending; }

  @Input() guided = false;
  @Output() action = new EventEmitter<Values>();
  values: Values = {};
  original: Values = {};
  @Output() validationError = new EventEmitter<string>();
  private errorText = '';
  get error(): string { return this.errorText; }
  set error(message: string) {
    this.errorText = message;
    if (message) this.validationError.emit(message);
  }
  prizeEditing = false;
  editor: { key: string; index: number | null; values: Values } | null = null;
  readonly formats = ['in_person', 'online', 'hybrid'];
  readonly frequencies = [
    { label: 'One time', value: 'onetime' }, { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' }, { label: 'Every 2 weeks', value: 'biweekly' },
    { label: 'Monthly', value: 'monthly' }, { label: 'Custom schedule', value: 'custom' },
  ];
  readonly weekdays = [
    { label: 'Monday', value: 'MO' }, { label: 'Tuesday', value: 'TU' },
    { label: 'Wednesday', value: 'WE' }, { label: 'Thursday', value: 'TH' },
    { label: 'Friday', value: 'FR' }, { label: 'Saturday', value: 'SA' }, { label: 'Sunday', value: 'SU' },
  ];
  readonly optionFields = { text: 'label', value: 'value' };
  readonly classTypes = ['class', 'workshop', 'seminar', 'training', 'course', 'other'];
  private receivedSignature = '';
  readonly defaultClassImage = 'https://gany-content-145505076425.s3.amazonaws.com/00000000-0000-0000-0000-000000000000/image/class/default_class_image.png';
  private readonly failedClassImages = new Set<string>();
  get recommendedClassImage(): string {
    return recommendedJourneyImage(record(this.data['result']), this.values, this.defaultClassImage, this.failedClassImages);
  }
  get classImage(): string { return this.recommendedClassImage || this.defaultClassImage; }
  classImageLoadFailed(url: string): void { this.failedClassImages.add(url); }
  get classImagePending(): boolean { return ['pending', 'processing'].includes(String(record(this.data['result'])['image_status'] || '')); }
  get classImageFailed(): boolean { return record(this.data['result'])['image_status'] === 'failed'; }
  get classSchedule(): string { return String(this.values['schedule_summary'] || (this.values['is_recurring'] ? this.label(this.values['workshop_frequency'] || 'Recurring') : 'One-time class')); }
  get classStartLabel(): string {
    const value = String(this.values['start_date'] || '');
    const hasOffset = /(?:Z|[+-]\d{2}:?\d{2})$/.test(value);
    const parsed = new Date(hasOffset ? value : `${value}Z`);
    if (!value || Number.isNaN(parsed.getTime())) return 'To be confirmed';
    if (hasOffset && !this.values['time_zone']) return 'Set the organization time zone';
    // Zone-free strings already represent the organization's wall clock. UTC here
    // is only a formatting carrier, never a substitute scheduling time zone.
    return parsed.toLocaleString(undefined, {
      dateStyle: 'long', timeStyle: 'short',
      timeZone: hasOffset ? this.values['time_zone'] : 'UTC',
    });
  }
  scheduleDateValue(key: string): Date | null {
    const value = String(this.scheduleValues[key] || '');
    if (!value) return null;
    const parsed = new Date(value.length === 10 ? `${value}T00:00:00` : value);
    if (Number.isNaN(parsed.getTime())) return null;
    if (/(?:Z|[+-]\d{2}:?\d{2})$/.test(value) && this.values['time_zone']) {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: this.values['time_zone'], year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      }).formatToParts(parsed);
      const part = (type: string) => parts.find(item => item.type === type)?.value || '';
      return new Date(`${part('year')}-${part('month')}-${part('day')}T${part('hour')}:${part('minute')}:00`);
    }
    return parsed;
  }
  setScheduleDate(key: string, value: Date | null): void {
    const valid = value && !Number.isNaN(value.getTime());
    if (key === 'recurrence_end_date') {
      this.setEnding(key, valid ? dateString(value) : null);
      return;
    }
    this.scheduleValues[key] = valid
      ? `${dateString(value)}T${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}:00`
      : null;
    this.scheduleValues['start_time'] = null;
  }
  get learningOutcomes(): string[] { return Array.isArray(this.values['learning_outcomes']) ? this.values['learning_outcomes'] : []; }
  get recommendationReasons(): string[] { return Array.isArray(this.values['recommendation_reasons']) ? this.values['recommendation_reasons'] : []; }
  setLines(key: string, value: string): void { if (this.editor) this.editor.values[key] = value.split('\n').map(line => line.trim()).filter(Boolean); }
  scheduleChanged(): void { this.scheduleValues['schedule_edited'] = true; }
  setEnding(key: string, value: unknown): void {
    this.scheduleValues[key] = value || null;
    this.scheduleValues[key === 'occurrence_count' ? 'recurrence_end_date' : 'occurrence_count'] = null;
    this.scheduleChanged();
  }

  readonly auctionTypes = ['silent', 'live', 'online'];
  get channel(): 'raffle' | 'auction' | 'workshop' {
    return this.type.startsWith('workshop')
      ? 'workshop'
      : this.type.startsWith('auction')
        ? 'auction'
        : 'raffle';
  }
  get title(): string {
    return this.channel === 'workshop'
      ? 'Class / Workshop'
      : this.channel === 'raffle'
        ? 'Raffle'
        : 'Auction';
  }
  get usesPopupEditor(): boolean {
    return true;
  }
  get editorHeading(): string {
    if (!this.editor?.key) return `Edit ${this.title} Details`;
    const item =
      this.editor.key === 'prizes'
        ? 'Raffle Prize'
        : this.editor.key === 'items'
          ? 'Auction Item'
          : (this.editor.key === 'ticket_levels' || this.editor.key === 'ticket_types')
            ? 'Ticket'
            : this.editor.key === 'session_outline'
              ? 'Session'
              : 'Sponsorship';
    return `${this.editor.index === null ? 'Add' : 'Edit'} ${item}`;
  }
  get completed(): boolean {
    return this.type.endsWith('_created');
  }
  get review(): boolean {
    return this.type.includes('draft') && !this.completed;
  }
  get failed(): boolean {
    return this.type.endsWith('_failed');
  }
  get dirty(): boolean {
    return JSON.stringify(this.values) !== JSON.stringify(this.original);
  }
  get heading(): string {
    return `${this.title} ${this.failed ? 'Recommendation Failed' : this.completed ? 'Draft Saved' : this.review ? 'Draft Review' : 'Recommendation'}`;
  }
  get actions(): Values[] {
    const result = record(this.data['result']);
    const explicit = this.data['actions'] || result['actions'];
    if (Array.isArray(explicit) && explicit.length) return explicit;
    return (this.data['available_actions'] || []).map((type: string) => ({
      action_type: type,
      label: this.label(type),
    }));
  }
  private isUpdateAction(action: Values): boolean {
    const type = String(action['action_type'] || action['actionType'] || action['type'] || '');
    return type === `modify_${this.channel}_recommendation` || type === `edit_${this.channel}_draft`;
  }
  get visibleActions(): Values[] {
    if (this.guided) return [];
    const actions = this.actions.filter(action => !this.isUpdateAction(action) &&
      !(this.channel === 'workshop' && ['back_workshop_discovery', 'regenerate_workshop_recommendation'].includes(action['action_type'])));
    if (!this.review || this.channel === 'workshop') return actions;
    // Historical cards retain their supported save action; its creation behavior
    // is the same as Publish Raffle (availability is managed separately).
    const reviewActions = actions.map(action =>
      action['action_type'] === `approve_${this.channel}_draft`
        ? { ...action, label: `Publish ${this.title}` }
        : action,
    );
    if (!reviewActions.some(action => action['action_type'] === `undo_${this.channel}_draft`))
      reviewActions.push({ action_type: `undo_${this.channel}_draft`, label: 'Undo Changes',
        style: 'secondary', disabled: true });
    return reviewActions;
  }
  private refreshEditedDraft(): void {
    if (this.guided || !this.review || !this.dirty || this.busy) return;
    const update = this.actions.find(action => this.isUpdateAction(action));
    if (update) this.submit(update);
    else this.error = 'Unable to save these edits. Reopen the conversation and try again.';
  }
  ticketIcon(index: number): string {
    return ['bi bi-ticket-perforated', 'bi bi-collection', 'bi bi-heart-fill'][Math.min(index, 2)];
  }
  ngOnChanges(changes: Record<string, unknown>): void {
    if (!changes['data'] && !changes['type']) return;
    const result = record(this.data['result']);
    if (this.channel === 'workshop') {
      const signatureData = clone(this.data);
      const signatureResult = record(signatureData['result']);
      for (const key of ['image_url', 'imageurl', 'image_uri', 'image_id', 'image_prompt', 'image_status', 'image_error']) {
        delete signatureResult[key];
        delete record(signatureResult['recommended_values'])[key];
      }
      const signature = JSON.stringify(signatureData) + this.type;
      if (signature === this.receivedSignature) return;
      this.receivedSignature = signature;
    }
    const draft = record(this.data['draft'] || result['draft']);
    this.values = clone({
      ...record(this.data['parameters']),
      ...draft,
      ...record(result['recommended_values'] || this.data['recommended_values']),
    });
    if (this.channel === 'workshop') delete this.values['sponsorships'];
    if (this.review && Object.keys(draft).length && this.channel !== 'workshop') {
      // Generated drafts use domain field names; keep the draft authoritative in review.
      const recommendedInventory = this.rows(this.inventoryKey);
      this.values = { ...this.values, ...draft };
      this.values['name'] =
        draft['name'] ?? draft['raffle_name'] ?? draft['auction_name'] ?? this.values['name'];
      this.values['tagline'] = draft['tagline'] ?? draft['headline'] ?? this.values['tagline'];
      this.values['description'] =
        draft['description'] ?? draft['story'] ?? this.values['description'];
      if (this.channel === 'raffle') {
        this.values['suggested_draw_date'] =
          draft['drawing_date'] ?? this.values['suggested_draw_date'];
        if (Array.isArray(draft['raffle_prizes']))
          this.values['prizes'] = draft['raffle_prizes'].map((prize: Values) => ({
            ...record(recommendedInventory.find((row) => row['name'] === prize['name'])),
            ...prize,
            estimated_value: prize['estimated_value'] ?? prize['prize_value'],
          }));
      } else if (Array.isArray(draft['items'])) {
        this.values['items'] = draft['items'].map((item: Values) => ({
          ...record(
            recommendedInventory.find((row) => row['name'] === (item['name'] ?? item['item_name'])),
          ),
          ...item,
          name: item['name'] ?? item['item_name'],
        }));
      }
    }
    if (this.channel !== 'workshop' && !this.completed && !this.rows('ticket_types').length) {
      this.values['admission_type'] = 'general_admission';
      this.values['ticket_types'] = [{
        name: 'General Admission', label: 'General Admission', price: 50,
        description: 'Admission only. Raffle entries and auction purchases are separate.', admissions_per_ticket: 1,
        min_allowed: 1, max_allowed: 0, max_capacity: 0, available: true,
      }];
    }
    if (this.channel !== 'workshop' && !this.completed && !this.failed &&
        !this.values['admission_options_reviewed'] && this.rows('ticket_types').length === 1 &&
        this.rows('ticket_types')[0]['name'] === 'General Admission' && Number(this.rows('ticket_types')[0]['price']) > 0) {
      this.values['ticket_types'] = [this.rows('ticket_types')[0], ...admissionSuggestions(this.rows('ticket_types')[0]['admission_format'] || 'General Admission', Number(this.rows('ticket_types')[0]['price'])).slice(1)];
    }
    if (this.channel !== 'workshop' && !this.completed && this.rows('ticket_types').length && Number(this.rows('ticket_types')[0]['price']) === 0) {
      this.values['ticket_types'] = repriceAdmissions(this.rows('ticket_types'), 0, this.rows('ticket_types')[0]);
    }
    if (this.channel === 'raffle' && !this.completed && !this.failed &&
        !this.rows('ticket_levels').length && this.values['raffle_bundles_explicitly_cleared'] !== true) {
      const prefix = String(this.data['journey_instance_id'] || 'raffle');
      this.values['ticket_levels'] = [
        { bundle_id: `${prefix}-single-ticket`, name: 'Single Ticket', quantity: 1, price: 5 },
        { bundle_id: `${prefix}-saver-pack`, name: 'Saver Pack', quantity: 5, price: 20 },
        { bundle_id: `${prefix}-supporter-bundle`, name: 'Supporter Bundle', quantity: 20, price: 75 },
      ];
    }
    if (this.channel === 'workshop' && !this.values['workshop_frequency'] && this.values['recurrence_rule']) {
      // Read legacy persisted rules only; all rule generation stays in the backend.
      const frequency = String(this.values['recurrence_rule']).match(/(?:^|;)FREQ=([^;]+)/i)?.[1];
      if (frequency) this.values['workshop_frequency'] = frequency.toLowerCase();
    }
    if (this.channel === 'workshop')
      this.values['time_zone'] =
        record(this.data['parameters'])['organization_time_zone'] ||
        record(this.data['parameters'])['time_zone'] ||
        this.values['time_zone'] ||
        '';
    this.editor = null;
    if (this.channel === 'raffle') {
      for (const bundle of this.rows('ticket_levels')) bundle['bundle_id'] ||= crypto.randomUUID();
      for (const prize of this.rows('prizes')) prize['prize_id'] ||= crypto.randomUUID();
    }
    this.original = clone(this.values);
    this.error = '';
  }
  label(key: string): string {
    return key.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
  }
  get fields(): string[] {
    if (this.channel === 'workshop')
      return [
        'name',
        'tagline',
        'description',
        'workshop_topic',
        'class_type',
        'audience',
        'learning_outcomes',
        'promotional_message',
        'format',
        'instructor',
        'location',
        'duration_minutes',
        'capacity',
        'goal_amount',
        'call_to_action',
      ];
    return [
      'name',
      'tagline',
      'description',
      'goal_amount',
      ...(this.channel === 'raffle'
        ? ['suggested_draw_date']
        : ['auction_type', 'start_date', 'end_date']),
      'suggested_duration_weeks',
      'call_to_action',
    ];
  }
  get collections(): string[] {
    if (this.channel === 'workshop') return ['ticket_levels', 'session_outline'];
    return [
      ...(this.channel === 'raffle' ? ['ticket_types', 'ticket_levels', 'prizes'] : ['ticket_types', 'items']),
      'sponsorships',
    ];
  }
  collectionFields(key: string): string[] {
    if (key === 'session_outline') return ['section', 'activity'];
    if (key === 'ticket_types') return ['name', 'admission_format', 'description', 'price', 'admissions_per_ticket'];
    if (key === 'ticket_levels') return this.channel === 'workshop' ? ['name', 'price'] : ['name', 'quantity', 'price'];
    if (key === 'sponsorships')
      return [
        'name',
        'description',
        'price',
        'quantity',
        'included_admissions',
        'benefits',
        'display_order',
      ];
    return [
      'name',
      'description',
      'quantity',
      'estimated_value',
      ...(key === 'items'
        ? ['category', 'starting_bid', 'reserve_price', 'bid_increment', 'donor_name']
        : []),
      'display_order',
    ];
  }
  numeric(key: string): boolean {
    return [
      'admissions_per_ticket',
      'goal_amount',
      'duration_minutes',
      'capacity',
      'suggested_duration_weeks',
      'quantity',
      'price',
      'estimated_value',
      'included_admissions',
      'starting_bid',
      'reserve_price',
      'bid_increment',
      'display_order',
    ].includes(key);
  }
  updatePrizes(change: { prizes: Values[]; drawingLevel: string }): void {
    if (this.busy) return;
    this.values[this.inventoryKey] = this.channel === 'raffle'
      ? change.prizes.map(prize => ({ ...prize, prize_id: prize['prize_id'] || crypto.randomUUID() })) : change.prizes;
    if (this.channel === 'raffle') this.values['drawing_level'] = change.drawingLevel;
    this.refreshEditedDraft();
  }
  rows(key: string): Values[] {
    return Array.isArray(this.values[key]) ? this.values[key] : [];
  }
  add(key: string): void {
    this.values[key] = [
      ...this.rows(key),
      {
        name: '',
        quantity: 1,
        ...(key === 'ticket_types' || key === 'ticket_levels' || key === 'sponsorships'
          ? { price: 0 }
          : { estimated_value: 0 }),
        ...(key === 'sponsorships' ? { benefits: [], included_admissions: 0 } : {}),
        ...(key === 'items' ? { bid_increment: 1 } : {}),
      },
    ];
  }
  remove(key: string, index: number): void {
    if (this.busy || this.editor) return;
    this.values[key] = this.rows(key).filter((_, i) => i !== index);
    if (key === 'ticket_types') this.values['admission_options_reviewed'] = true;
    if (key === 'ticket_levels') this.values['raffle_bundles_explicitly_cleared'] = !this.rows(key).length;
    this.refreshEditedDraft();
  }
  undo(): void {
    this.editor = null;
    this.values = clone(this.original);
    this.error = '';
  }
  get inventoryKey(): string {
    return this.channel === 'workshop' ? '' : this.channel === 'raffle' ? 'prizes' : 'items';
  }
  collectionTitle(key: string): string {
    if (key === 'ticket_types') return 'Admission Tickets';
    if (key === 'session_outline') return 'Session Outline';
    if (key === 'ticket_levels' && this.channel === 'workshop') return 'Registration & Tuition';
    return key === 'prizes'
      ? 'Raffle Prizes'
      : key === 'items'
        ? 'Auction Items'
        : key === 'ticket_levels'
          ? 'Raffle Entry Bundles'
          : 'Sponsorship Opportunities';
  }
  openEditor(key = '', index: number | null = null): void {
    if (this.busy || this.completed || this.editor || this.prizeEditing) return;
    const source = !key
      ? this.values
      : index === null
        ? {
            name: key === 'ticket_types' ? 'General Admission' : '',
            ...(key === 'ticket_types' ? {
              label: 'General Admission',
              description: 'Admission only. Raffle entries and auction purchases are separate.', admissions_per_ticket: 1,
              min_allowed: 1,
              max_allowed: 0,
              max_capacity: 0,
              available: true,
            } : {}),
            quantity: 1,
            ...(key === 'ticket_types' || key === 'ticket_levels' || key === 'sponsorships'
              ? { price: 0 }
              : { estimated_value: 0 }),
            ...(key === 'items' ? { bid_increment: 1 } : {}),
            ...(key === 'sponsorships' ? { benefits: [], included_admissions: 0 } : {}),
          }
        : this.rows(key)[index];
    if (this.channel === 'workshop' && key === 'ticket_levels' && index === null && this.rows(key).length) return;
    if (key === 'ticket_types')
      this.admissionTicketType = this.admissionTicketTypes.includes(source['name']) ? source['name'] : 'Other';
    if (!key) this.campaignControl.reset(source['campaign_id'] || '__general_fund');
    this.editor = {
      key,
      index,
      values: clone(
        key === 'session_outline' && index === null ? { section: '', activity: '' } : source,
      ),
    };
    this.error = '';
  }
  selectAdmissionTicketType(type: string): void {
    if (!this.editor || this.busy) return;
    this.admissionTicketType = type;
    this.editor.values['name'] = type === 'Other' ? '' : type;
    this.editor.values['label'] = this.editor.values['name'];
    this.editor.values['admissions_per_ticket'] = ({ 'Couples Admission':2, 'Group of 4':4, 'Table of 8':8, 'Table of 10':10 } as Record<string,number>)[type] || 1;
  }
  readonly raffleBundleFields = { text: 'name', value: 'bundle_id' };
  readonly rafflePrizeFields = { text: 'name', value: 'prize_id' };
  get availableRaffleBundles(): Values[] { return this.rows('ticket_levels').filter(row => row['available'] !== false); }
  allocations(row: Values): Values[] { return Array.isArray(row['included_raffle_bundles']) ? row['included_raffle_bundles'] : []; }
  addRaffleAllocation(): void {
    if (!this.editor || this.busy) return;
    this.editor.values['included_raffle_bundles'] = [...this.allocations(this.editor.values), { bundle_id: '', prize_id: '', bundle_quantity: 1 }];
  }
  removeRaffleAllocation(index: number): void {
    if (this.editor && !this.busy) this.editor.values['included_raffle_bundles'] = this.allocations(this.editor.values).filter((_, i) => i !== index);
  }
  raffleAllocationText(line: Values): string {
    const bundle = this.rows('ticket_levels').find(row => row['bundle_id'] === line['bundle_id']);
    const prize = this.rows('prizes').find(row => row['prize_id'] === line['prize_id']);
    return (bundle?.['name'] || 'Unavailable bundle') + ' × ' + line['bundle_quantity'] + ' · ' +
      (Number(bundle?.['quantity'] || 0) * Number(line['bundle_quantity'])) + ' entries · ' +
      (line['prize_id'] ? prize?.['name'] || 'Unavailable prize' : 'Entire raffle');
  }
  rafflePlanError(plan: Values = this.values): string {
    if (this.channel !== 'raffle') return '';
    const bundles: Values[] = plan['ticket_levels'] || [];
    const error = raffleBundleError(bundles.map(row => ({ bundle_id: row['bundle_id'], name: row['name'],
      entries_per_bundle: Number(row['quantity']), price: Number(row['price']), available: row['available'] !== false })));
    if (error) return error;
    for (const sponsor of plan['sponsorships'] || []) {
      const keys = new Set<string>();
      let entries = 0;
      for (const line of this.allocations(sponsor)) {
        const bundle = bundles.find(row => row['bundle_id'] === line['bundle_id'] && row['available'] !== false);
        const key = (line['prize_id'] || '') + ':' + line['bundle_id'];
        const prizeValid = plan['drawing_level'] === 'prize'
          ? (plan['prizes'] || []).some((prize: Values) => prize['prize_id'] === line['prize_id']) : !line['prize_id'];
        if (!bundle || !prizeValid || keys.has(key) || !Number.isSafeInteger(line['bundle_quantity']) || line['bundle_quantity'] < 1)
          return 'Check sponsorship raffle allocations: select an available bundle, a whole quantity, and a prize only for prize-level drawings. Remove duplicate allocations.';
        keys.add(key);
        entries += Number(bundle['quantity']) * line['bundle_quantity'];
      }
      if (entries > 10000) return 'A sponsorship package cannot include more than 10,000 raffle entries.';
    }
    return '';
  }
  cancelEditor(): void {
    this.editor = null;
    this.error = '';
  }
  saveEditor(): void {
    if (!this.editor || this.busy) return;
    const { key, index, values } = this.editor;
    if (!key) values['campaign_id'] = this.campaignControl.value || '__general_fund';
    const fields = key ? this.collectionFields(key) : this.fields;
    if (
      !String(values[key === 'session_outline' ? 'section' : 'name'] || '').trim() ||
      fields.some(
        (field) =>
          this.numeric(field) &&
          values[field] != null &&
          (!Number.isFinite(Number(values[field])) || Number(values[field]) < 0),
      ) ||
      (key &&
        key !== 'session_outline' &&
        key !== 'sponsorships' && key !== 'ticket_types' &&
        Number(values['quantity']) < 1) ||
      (key === 'ticket_levels' && this.channel !== 'workshop' && Number(values['price']) <= 0) ||
      (key === 'ticket_types' && (!Number.isInteger(Number(values['admissions_per_ticket'] || 1)) || Number(values['admissions_per_ticket'] || 1) < 1 || !Number.isInteger(Number(values['price'])))) ||
      (key === 'items' && Number(values['bid_increment']) <= 0)
    ) {
      this.error = 'Enter a name and valid amounts and quantities before updating.';
      return;
    }
    if (!key && this.channel === 'workshop') {
      values['time_zone'] = this.values['time_zone'];
      if (values['is_recurring'] && (!values['workshop_frequency'] || !values['time_zone'])) {
        this.error = 'Choose a repeat schedule and time zone.';
        return;
      }
      if (!values['is_recurring']) values['recurrence_rule'] = null;
    }
    if (this.channel === 'raffle' && key === 'ticket_levels' && index !== null) {
      const previous = this.rows(key)[index];
      const oldPrice = Number(previous['price']);
      const newPrice = Number(values['price']);
      if (oldPrice !== newPrice) {
        if (Number(previous['quantity']) === 1 && Number(values['quantity']) === 1) {
          this.values[key] = this.rows(key).map((row, i) => {
            const multiplier = row['name'] === 'Saver Pack' && Number(row['quantity']) === 5 ? 4
              : row['name'] === 'Supporter Bundle' && Number(row['quantity']) === 20 ? 15 : null;
            return i !== index && multiplier !== null && !row['price_manually_edited'] &&
              Number(row['price']) === Math.round(oldPrice * multiplier)
              ? { ...row, price: Math.round(newPrice * multiplier) } : row;
          });
        } else {
          values['price_manually_edited'] = true;
        }
      }
    }
    if (key === 'ticket_types') { values['label'] = values['name']; this.values['admission_options_reviewed'] = true; }
    if (key === 'ticket_types' && index !== null) {
      this.values[key] = repriceAdmissions(this.rows(key), index, values);
      this.cancelEditor();
      this.refreshEditedDraft();
      return;
    }
    if (this.channel === 'raffle') {
      if (key === 'ticket_levels') values['bundle_id'] ||= crypto.randomUUID();
      const candidate = clone(this.values);
      if (!key) Object.assign(candidate, clone(values));
      else candidate[key] = index === null ? [...this.rows(key), clone(values)] : this.rows(key).map((row, i) => i === index ? clone(values) : row);
      const validation = this.rafflePlanError(candidate);
      if (validation) { this.error = validation; return; }
    }
    if (!key) this.values = clone(values);
    else if (index === null) this.values[key] = [...this.rows(key), clone(values)];
    else this.values[key] = this.rows(key).map((row, i) => (i === index ? clone(values) : row));
    this.cancelEditor();
    this.refreshEditedDraft();
  }
  benefits(row: Values): string {
    return Array.isArray(row['benefits']) ? row['benefits'].join('\n') : '';
  }
  setBenefits(row: Values, value: string): void {
    row['benefits'] = value
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  get scheduleValues(): Values {
    return this.editor && !this.editor.key ? this.editor.values : this.values;
  }
  setFrequency(value: string): void {
    const frequency = value.toLowerCase();
    this.scheduleValues['is_recurring'] = frequency !== 'onetime';
    this.scheduleValues['workshop_frequency'] = frequency;
    this.scheduleValues['schedule_interval'] = frequency === 'biweekly' ? 2 : 1;
    if (frequency === 'onetime') this.scheduleValues['recurrence_rule'] = null;
    this.scheduleChanged();
  }
  submit(action: Values): void {
    if (this.imageBlocksAction(action)) return;
    if (this.busy || action['disabled']) return;
    if (this.editor || this.prizeEditing) {
      this.error = 'Update or cancel the open editor before continuing.';
      return;
    }
    let type = String(action['action_type'] || action['actionType'] || action['type'] || '');
    if (!type) {
      this.error = 'This action is unavailable. Reload the conversation and try again.';
      return;
    }
    if (this.channel === 'workshop' && type === 'publish_workshop' &&
        this.values['format'] !== 'online' && !String(this.values['location'] || '').trim()) {
      this.error = 'Enter a location in Class Details before publishing an in-person or hybrid class.';
      return;
    }
    if ((type.startsWith('approve_') || type.startsWith('publish_')) && this.dirty) {
      this.refreshEditedDraft();
      return;
    }
    if (
      this.review &&
      this.channel !== 'workshop' &&
      type === `modify_${this.channel}_recommendation`
    )
      type = `edit_${this.channel}_draft`;
    const editing =
      type === `modify_${this.channel}_recommendation` ||
      type === `generate_${this.channel}_draft` ||
      type === `edit_${this.channel}_draft`;
    if (editing && this.channel === 'workshop') {
      if (!this.values['name']?.trim()) {
        this.error = 'Enter a class name.';
        return;
      }
      if (
        this.values['is_recurring'] &&
        (!this.values['workshop_frequency'] || !this.values['time_zone'])
      ) {
        this.error = 'Choose a repeat schedule and time zone.';
        return;
      }
      if (!this.values['is_recurring']) this.values['recurrence_rule'] = null;
    }
    if (editing && this.channel !== 'workshop') {
      if (
        !String(this.values['name'] || '').trim() ||
        Number(this.values['goal_amount'] || 0) < 0
      ) {
        this.error = 'Enter a name and a nonnegative fundraising goal.';
        return;
      }
      for (const key of this.collections) {
        for (const row of this.rows(key)) {
          if (
            !String(row['name'] || '').trim() ||
            this.collectionFields(key).some(
              (field) =>
                this.numeric(field) &&
                row[field] != null &&
                (!Number.isFinite(Number(row[field])) || Number(row[field]) < 0),
            ) ||
            (key !== 'sponsorships' && key !== 'ticket_types' && Number(row['quantity']) < 1) ||
            (key === 'ticket_levels' && Number(row['price']) <= 0) ||
            (key === 'items' && row['bid_increment'] != null && Number(row['bid_increment']) <= 0)
          ) {
            this.error = `Check ${this.label(key)}: names, valid quantities and prices are required.`;
            return;
          }
        }
      }
    }
    const raffleError = this.rafflePlanError();
    if (raffleError) { this.error = raffleError; return; }
    this.error = '';
    this.action.emit({
      ...action,
      action_type: type,
      payload: {
        journey_instance_id: this.data['journey_instance_id'],
        conversation_id: this.data['conversation_id'],
        ...record(action['payload']),
        ...(editing ? { 'channel-data-updates': clone(this.values) } : {}),
      },
    });
  }
}
