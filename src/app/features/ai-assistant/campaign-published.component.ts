import { PosterEditorComponent } from '../../shared/poster/poster-editor.component';
import { ApiClientService } from '../../core/api/api-client.service';
import { formatEventTime, organizationTimeZone } from '../event/event-time-zone';
import { recommendationImageUrl } from '../../shared/image-field/recommendation-image-policy';
import { ClassService } from '../class/class.service';
import { StoreService } from '../store/store.service';
import { channelShareLink } from '../../shared/channel-share-link';
import { AuctionService } from '../auction/auction.service';
import { RaffleService, arrayFromApi } from '../raffle/raffle.service';
import { appEnvironment } from '../../core/config/app-environment';
import { DownloadFallbackComponent } from '../../shared/downloads/download-fallback.component';
import {
  AssetDownloadService,
  fetchAssetWithFallback,
} from '../../shared/downloads/asset-download.service';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { toDataURL } from 'qrcode';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import {
  Component,
  ViewChild,
  DestroyRef,
  Input,
  OnChanges,
  Output,
  EventEmitter,
  Injector,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CampaignService } from '../campaign/campaign.service';
import { EventService, EventRecord, objectFromApi } from '../event/event.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

type RecordValue = Record<string, any>;
@Component({
  selector: 'app-campaign-published',
  imports: [PosterEditorComponent, DownloadFallbackComponent, CurrencyPipe, ButtonModule],
  templateUrl: './campaign-published.component.html',
  styleUrl: './campaign-published.component.css',
})
export class CampaignPublishedComponent implements OnChanges {
  @ViewChild(PosterEditorComponent) posterEditor?: PosterEditorComponent;
  private readonly downloads = inject(AssetDownloadService);
  readonly downloadError = signal('');
  @Input() data: RecordValue = {};
  @Input() actions: readonly RecordValue[] = [];
  @Input() busy = false;
  @Input() resourceType: 'campaign' | 'event' | 'raffle' | 'auction' | 'workshop' | 'store' =
    'campaign';
  @Input() generatedImageUrl = '';
  @Input() savedDraft = false;
  @Input() guidedAvailable = false;
  @Output() action = new EventEmitter<RecordValue>();
  private readonly campaigns = inject(CampaignService);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private loadedId = '';
  readonly info = signal<RecordValue>({});
  readonly loading = signal(false);
  readonly eventTimeZone = signal<string | null>(null);
  readonly failedImages = signal<string[]>([]);
  readonly qrFailed = signal(false);
  readonly savedPrizeCount = signal<number | null>(null);
  readonly generatedQr = signal('');
  private qrTarget = '';
  readonly copied = signal(false);
  readonly copyError = signal('');
  readonly descriptionExpanded = signal(false);
  readonly suggestionsExpanded = signal(false);
  get campaignId(): string {
    return String(
      this.result[this.resourceType + '_id'] ||
        this.result['class_id'] ||
        this.result['resource_id'] ||
        this.result['resource']?.resource_id ||
        this.data['parameters']?.[this.resourceType + '_resource_id'] ||
        '',
    ).trim();
  }
  get campaignMetadata(): { icon: string; label: string; value: string }[] {
    if (this.resourceType !== 'campaign') return this.channelMetadata;
    const info = this.info();
    const metadata: { icon: string; label: string; value: string }[] = [];
    const end = info['end_date'] || this.result['end_date'];
    if (end && info['has_target_timeframe'] !== false) {
      // A campaign deadline is a calendar date, not a browser-local timestamp.
      const match = String(end).match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (match) {
        const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
        metadata.push({
          icon: 'bi-calendar3',
          label: 'End Date',
          value: date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'UTC',
          }),
        });
      }
    }
    const model = String(info['giving_model'] || this.result['giving_model'] || '');
    const giving: Record<string, string> = {
      both: 'One-time & Monthly',
      one_time: 'One-time',
      onetime: 'One-time',
      recurring: 'Monthly',
      monthly: 'Monthly',
    };
    if (giving[model])
      metadata.push({ icon: 'bi-heart', label: 'Giving Model', value: giving[model] });
    const category = info['category'] || this.result['category'];
    if (typeof category === 'string' && category.trim())
      metadata.push({ icon: 'bi-people', label: 'Category', value: category });
    return metadata;
  }
  get managementChannel(): string {
    return this.resourceType === 'workshop' ? 'class' : this.resourceType;
  }
  get channelValues(): RecordValue {
    return {
      ...this.data['parameters'],
      ...this.result['draft'],
      ...this.result['recommended_values'],
      ...this.result,
      ...this.info(),
    };
  }
  get channelMetadata(): { icon: string; label: string; value: string }[] {
    const values = this.channelValues;
    const rows: { icon: string; label: string; value: string }[] = [];
    const add = (label: string, value: unknown, icon = 'bi-info-circle') => {
      if (value !== undefined && value !== null && String(value).trim())
        rows.push({ label, value: String(value), icon });
    };
    if (this.resourceType === 'event') {
      add('Event Date', this.eventDate, 'bi-calendar3');
      add('Location', this.location, 'bi-geo-alt');
    }
    if (this.resourceType === 'raffle') {
      add('Drawing', values['drawing_date'] || values['suggested_draw_date'], 'bi-calendar3');
      if (this.savedPrizeCount() !== null) add('Prizes', this.savedPrizeCount(), 'bi-gift');
    }
    if (this.resourceType === 'auction') {
      add('Auction Type', values['auction_type']);
      add('Starts', values['start_date'], 'bi-calendar3');
      add('Ends', values['end_date'], 'bi-calendar3');
      if (this.savedPrizeCount() !== null) add('Auction Items', this.savedPrizeCount(), 'bi-gift');
    }
    if (this.resourceType === 'workshop') {
      const zone = String(values['time_zone'] || values['organization_time_zone'] || '').trim();
      let firstSession = 'Organization time zone unavailable';
      if (zone) {
        try {
          new Intl.DateTimeFormat('en-US', { timeZone: zone });
          firstSession = formatEventTime(values['start_date'] || values['workshop_date'], zone)
            .replace(', ', ' / ')
            .replace(/ ([^ ]+)$/, ' ($1)');
        } catch {
          // Do not substitute the viewer's time zone for the organization's setting.
        }
      }
      add('First Session', firstSession, 'bi-calendar3');
      add('Location', values['location'], 'bi-geo-alt');
      add(
        'Schedule',
        values['schedule_summary'] || (values['is_recurring'] ? 'Recurring class' : 'One-time class'),
      );
      add('Capacity', values['capacity'], 'bi-people');
    }
    if (this.resourceType !== 'workshop') add(
      'Organization Time Zone',
      values['time_zone'] || values['organization_time_zone'],
      'bi-clock',
    );
    return rows;
  }
  get hasSharing(): boolean {
    return !!(this.url || this.qr || this.sharingActions.length);
  }
  isViewAction(item: RecordValue): boolean {
    return [
      'viewcampaign',
      'viewevent',
      'viewraffle',
      'viewauction',
      'viewclass',
      'viewworkshop',
      'viewstore',
    ].includes(this.type(item));
  }
  get finishAction(): RecordValue {
    // Completion cards share the same exit action even when older responses
    // omitted it from their channel-specific action list.
    return this.actions.find((item) => this.finish(item)) ?? {
      action_type: 'stop_journey',
      label: "I'm Done for Now",
      style: 'secondary',
      payload: {
        journey_instance_id: this.data['journey_instance_id'],
        conversation_id: this.data['conversation_id'],
        journey_type: this.data['journey_type'],
      },
    };
  }
  get viewAction(): RecordValue | undefined {
    return this.actions.find((item) => this.isViewAction(item));
  }
  get sharingActions(): readonly RecordValue[] {
    const actions = this.actions.filter(
      (item) => this.type(item).includes('poster') || this.type(item).includes('qr'),
    );
    if (((this.resourceType === 'event' && this.guidedAvailable) || (this.resourceType === 'workshop' && !this.savedDraft)) && this.url && !actions.some(item => this.type(item).includes('poster'))) {
      return [...actions, { action_type: `download_${this.resourceType}_poster`, label: 'Download Poster' }];
    }
    return actions;
  }
  get nextActions(): readonly RecordValue[] {
    return this.actions.filter(
      (item) =>
        !this.finish(item) &&
        !this.isViewAction(item) &&
        !this.type(item).includes('poster') &&
        !this.type(item).includes('qr'),
    );
  }
  runAction(item: RecordValue): void {
    if (this.busy) return;
    if (this.type(item).includes('poster')) void this.downloadPoster();
    else if (this.type(item).includes('qr') && this.qr) this.downloadQr();
    else this.action.emit(item);
  }
  async downloadPoster(): Promise<void> {
    if (!this.busy) await this.posterEditor?.open();
  }
  viewCampaign(): void {
    if (this.busy) return;
    if (this.url) window.open(this.url, '_blank', 'noopener,noreferrer');
    else if (this.viewAction) this.runAction(this.viewAction);

  }
  openCampaignManagement(): void {
    if (!this.busy && this.campaignId)
      void this.injector
        .get(Router)
        .navigate(['/' + this.managementChannel + '/edit', this.campaignId]);
  }
  backToCampaigns(): void {
    if (!this.busy) void this.injector.get(Router).navigate(['/' + this.managementChannel]);
  }
  qrImageFailed(): void {
    this.qrFailed.set(true);
    void this.generateQr();
  }
  get result(): RecordValue {
    return this.data['result'] || this.data;
  }
  get summaryIcon(): string {
    return {
      campaign: 'bi-megaphone', event: 'bi-calendar-event', raffle: 'bi-ticket-perforated',
      auction: 'bi-hammer', workshop: 'bi-easel', store: 'bi-shop',
    }[this.resourceType];
  }

  get resourceLabel(): string {
    return {
      campaign: 'Campaign',
      event: 'Event',
      raffle: 'Raffle',
      auction: 'Auction',
      workshop: 'Class / Workshop',
      store: 'Store',
    }[this.resourceType];
  }
  get heading(): string {
    if (!this.savedDraft && (this.guidedAvailable || this.channelValues['open'] === true))
      return `Your ${this.resourceLabel} Is Published!`;
    if (this.resourceType === 'store' && !this.savedDraft) return 'Your store is live!';
    if (this.resourceType === 'workshop' && !this.savedDraft) return 'Your Class / Workshop Is Published!';
    return `Your ${this.resourceLabel} Has Been Created!`;
  }
  get successMessage(): string {
    if (this.savedDraft)
      return `${this.title} has been saved as a closed draft. Complete setup in ${this.resourceLabel} Management before opening it.`;
    if (this.guidedAvailable || this.channelValues['open'] === true)
      return `${this.title} is published and open to supporters.`;
    if (this.resourceType === 'store') return `${this.title} is published and available for supporters.`;
    if (this.resourceType === 'workshop') return `${this.title} is published and registration is open. Share the link or promote your class.`;
    if (this.resourceType === 'campaign')
      return `${this.title} is published and ready to accept donations.`;
    return `${this.title} has been created. Review its settings and availability in ${this.resourceLabel} Management.`;
  }
  get statusLabel(): string {
    if (this.savedDraft) return 'Draft - Closed';
    if (this.guidedAvailable) return 'Available on Web';
    if (this.resourceType === 'workshop') return 'Registration Open';
    if (this.resourceType === 'store') return 'Open';
    if (!['event', 'campaign'].includes(this.resourceType))
      return this.channelValues['open'] === true
        ? 'Open'
        : this.channelValues['open'] === false
          ? 'Closed'
          : 'Created';
    return this.resourceType === 'event'
      ? this.info()['open'] === true
        ? 'Registration Open'
        : this.info()['open'] === false
          ? 'Registration Closed'
          : 'Created'
      : 'Live';
  }
  get title(): string {
    return (
      this.info()['name'] ||
      this.info()['campaign'] ||
      this.result['resource']?.resource_name ||
      this.result['name'] ||
      this.result['event_name'] ||
      this.result['campaign_name'] ||
      this.channelValues['name'] ||
      this.channelValues['raffle_name'] ||
      this.channelValues['auction_name'] ||
      this.channelValues['class_name'] ||
      this.channelValues['workshop_name'] ||
      this.resourceLabel
    );
  }
  get tagline(): string {
    return this.info()['tagline'] || this.result['headline'] || this.result['tagline'] || '';
  }
  get description(): string {
    return (
      this.info()['description'] ||
      this.result['description'] ||
      this.channelValues['description'] ||
      ''
    );
  }
  get goal(): number {
    return Number(
      this.info()['goal_amount'] ??
        this.result['goal_amount'] ??
        this.channelValues['goal_amount'] ??
        this.data['parameters']?.fundraising_goal ??
        0,
    );
  }
  get url(): string {
    const shortLink = channelShareLink(this.info(), this.result, this.result['resource'], this.data['parameters']);
    if (shortLink) return shortLink;
    return [this.result['short_url'], this.result[this.resourceType + '_url'],
      this.result['class_url'], this.result['resource']?.resource_url, this.legacyRaffleUrl]
      .find(value => typeof value === 'string' && value.trim())?.trim() || '';
  }
  private get legacyRaffleUrl(): string {
    if (!['raffle', 'auction'].includes(this.resourceType) || !this.campaignId) return '';
    const organization = this.data['organization_id'] || this.data['account_id'] ||
      this.data['parameters']?.organization_id || this.data['parameters']?.account_id;
    if (!organization) return '';
    // Same public route as FormatValue.RaffleUrl; no publication or sales state changes.
    return `${appEnvironment.campaignSiteUrl}/${this.resourceType}/${encodeURIComponent(this.campaignId)}?organizationid=${encodeURIComponent(organization)}`;
  }
  get eventDate(): string {
    const values = this.channelValues;
    const zone = this.eventTimeZone() || 'UTC';
    if (values['event_datetime']) return formatEventTime(values['event_datetime'], zone);
    if (values['event_datetime_str']) return `${values['event_datetime_str']} (${zone})`;
    const date = String(values['event_date'] || '');
    if (!date) return '';
    if (/(Z|[+-]\d{2}:?\d{2})$/i.test(date)) return formatEventTime(date, zone);
    // Recommendation dates without an offset are organization-local wall times.
    // Use UTC solely to format those clock fields without shifting them.
    return `${formatEventTime(date, 'UTC').replace(/\sUTC$/, '')} (${zone})`;
  }
  get location(): string {
    return (
      this.info()['location_name'] ||
      this.channelValues['event_location'] ||
      this.channelValues['location_name'] ||
      ''
    );
  }
  get qr(): string {
    const saved = [
      this.result['qr_code_url'],
      this.result['qrcode_url'],
      this.info()['qrcode_url'],
      this.info()['qr_code_url'],
    ].find((value) => typeof value === 'string' && value.trim());
    return !this.qrFailed() && saved ? saved.trim() : this.generatedQr();
  }
  private async generateQr(): Promise<void> {
    if (
      this.resourceType === 'campaign' &&
      !this.qrFailed() &&
      (this.result['qr_code_url'] ||
        this.result['qrcode_url'] ||
        this.info()['qr_code_url'] ||
        this.info()['qrcode_url'])
    )
      return;
    const target = this.url;
    if (target === this.qrTarget) return;
    this.qrTarget = target;
    this.generatedQr.set('');
    if (!/^https?:\/\//i.test(target)) return;
    try {
      const image = await toDataURL(target, {
        width: 320,
        margin: 4,
        errorCorrectionLevel: 'M',
        color: { dark: '#000000', light: '#ffffff' },
      });
      if (this.qrTarget === target) this.generatedQr.set(image);
    } catch {
      /* Keep the unavailable state if the real link cannot be encoded. */
    }
  }
  readonly downloadFallbackUrl = signal('');
  readonly downloadStatus = signal('');
  private downloadQrData(target: string): string {
    let result = '';
    let failure: Error | null = null;
    // The browser renderer invokes its callback synchronously, preserving the click gesture.
    toDataURL(target, { width: 320, margin: 4 }, (error, data) => {
      failure = error || null;
      result = data || '';
    });
    if (failure || !result) throw failure || new Error('Unable to generate the QR code.');
    return result;
  }
  downloadQr(): void {
    this.downloadStatus.set('');
    this.downloadError.set('');
    if (this.resourceType === 'event') {
      try {
        if (!this.url) throw new Error('The event link is unavailable. Reload the saved event and try again.');
        const data = this.downloadQrData(this.url);
        const bytes = Uint8Array.from(atob(data.split(',')[1]), character => character.charCodeAt(0));
        this.downloads.save(new Blob([bytes], { type: 'image/png' }), 'qrcode');
        this.downloadStatus.set('QR download requested. Check your browser Downloads.');
      } catch (error) {
        this.downloadError.set(error instanceof Error ? error.message : 'Unable to download the QR code.');
      }
      return;
    }
    this.downloadFallbackUrl.set('');
    const source = this.qr;
    if (!source) return;
    this.downloadError.set('');
    if (source.startsWith('data:image/png;base64,')) {
      const link = document.createElement('a');
      link.href = source;
      link.download = this.resourceType + '-qr.png';
      document.body.appendChild(link);
      try {
        link.click();
      } finally {
        link.remove();
      }
      return;
    }
    let url: string;
    try {
      url = new URL(source, document.baseURI).href;
    } catch {
      this.downloadError.set(
        'No QR download link was returned. Open channel management and try Downloads again.',
      );
      return;
    }
    fetchAssetWithFallback(this.downloads, url, {
      onFallback: (link) => this.downloadFallbackUrl.set(link),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (blob) => {
          try {
            this.downloads.save(blob, 'qrcode');
          } catch {
            this.downloadError.set('Unable to save the QR code. Please retry.');
          }
        },
        error: () =>
          this.downloadError.set(
            'No QR download link was returned. Open channel management and try Downloads again.',
          ),
      });
  }
  get image(): string {
    return (
      [
        this.generatedImageUrl,
        recommendationImageUrl(this.data),
        this.result['recommended_values']?.image_url,
        this.result['draft']?.image_url,
        this.data['parameters']?.image_url,
        this.result['hero_image_url'],
        this.result['image_url'],
        this.result['imageurl'],
        this.result['image_uri'],
        this.info()['image_url'],
        this.info()['imageurl'],
        this.result['recommendation_drawing_url'],
        this.data['parameters']?.image_url,
        this.data['parameters']?.imageurl,
        `/assets/management-console/${this.resourceType === 'raffle' ? 'raffel' : this.resourceType === 'workshop' ? 'painting' : this.managementChannel}.webp`,
      ].find(
        (value) =>
          typeof value === 'string' && value.trim() && !this.failedImages().includes(value),
      ) || ''
    );
  }
  ngOnChanges(): void {
    this.downloadFallbackUrl.set('');
    void this.generateQr();
    if (!['campaign', 'event', 'raffle', 'auction', 'workshop', 'store'].includes(this.resourceType)) return;
    const id = this.campaignId;
    if (!id || id === this.loadedId) return;
    this.loadedId = id;
    this.info.set({});
    this.loading.set(true);
    this.failedImages.set([]);
    this.qrFailed.set(false);
    if (this.resourceType === 'workshop' || this.resourceType === 'store') {
      const session = this.injector.get(AuthSessionService).session();
      const organization = organizationIdFor(session);
      if (!organization) { this.loading.set(false); return; }
      const details = this.resourceType === 'workshop'
        ? this.injector.get(ClassService).getOrganizationClassDetails(organization, id)
        : this.injector.get(StoreService).getOrganizationStoreDetails(organization, id);
      details.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: response => {
          if (id !== this.loadedId) return;
          this.info.set(objectFromApi<RecordValue>(response, this.resourceType, 'class', 'store_front', 'store') || {});
          this.loading.set(false);
          void this.generateQr();
        },
        error: () => { if (id === this.loadedId) this.loading.set(false); },
      });
      return;
    }
    if (this.resourceType === 'raffle' || this.resourceType === 'auction') {
      this.savedPrizeCount.set(null);
      const session = this.injector.get(AuthSessionService).session();
      if (!session) { this.loading.set(false); return; }
      const organization = organizationIdFor(session);
      if (!organization) { this.loading.set(false); return; }
      const auction = this.resourceType === 'auction';
      const details = auction ? this.injector.get(AuctionService).getOrganizationAuctionDetails(organization, id)
        : this.injector.get(RaffleService).getOrganizationRaffleDetails(organization, id);
      details
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: response => {
            if (id !== this.loadedId) return;
            this.info.set(objectFromApi<RecordValue>(response, this.resourceType, 'event') || {});
            void this.generateQr();
            this.loading.set(false);
          },
          error: () => { if (id === this.loadedId) this.loading.set(false); },
        });
      const inventory = auction ? this.injector.get(AuctionService).getOrganizationAuctionItems(organization, id)
        : this.injector.get(RaffleService).getOrganizationRafflePrizes(organization, id);
      inventory
        .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: response => {
            if (id !== this.loadedId) return;
            this.savedPrizeCount.set(arrayFromApi(response, ...(auction ? ['auctionItemList', 'items', 'auctionItems'] : ['rafflePrizeList', 'prizes', 'rafflePrizes'])).length);
          },
          error: () => { if (id === this.loadedId) this.savedPrizeCount.set(null); },
        });
      return;
    }
    if (this.resourceType === 'event') {
      const session = this.injector.get(AuthSessionService).session();
      if (!session) {
        this.loading.set(false);
        return;
      }
      this.eventTimeZone.set(null);
      this.injector.get(ApiClientService)
        .get<Record<string, unknown>>(`/organization/${organizationIdFor(session)}/profile`)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: profile => { if (id === this.loadedId) this.eventTimeZone.set(organizationTimeZone(profile)); },
          error: () => { if (id === this.loadedId) this.eventTimeZone.set(null); },
        });
      this.injector
        .get(EventService)
        .getOrganizationEventDetails(organizationIdFor(session), id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response) => {
            if (id !== this.loadedId) return;
            this.info.set(objectFromApi<EventRecord>(response, 'event', 'ticket') || {});
            void this.generateQr();
            this.loading.set(false);
          },
          error: () => {
            if (id === this.loadedId) this.loading.set(false);
          },
        });
      return;
    }
    this.campaigns
      .getCampaignInfo(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (id !== this.loadedId) return;
          const value = response['campaign_info'] || response['data'] || response;
          this.info.set(typeof value === 'object' && value ? (value as RecordValue) : {});
          void this.generateQr();
          this.loading.set(false);
        },
        error: () => {
          if (id === this.loadedId) this.loading.set(false);
        },
      });
  }
  imageFailed(): void {
    this.failedImages.update((values) => [...values, this.image]);
  }
  async copyLink(): Promise<void> {
    this.copied.set(false);
    this.copyError.set('');
    try {
      await navigator.clipboard.writeText(this.url);
      this.copied.set(true);
    } catch {
      this.copyError.set('Select and copy the link above. Automatic copying is unavailable.');
    }
  }
  type(item: RecordValue): string {
    return String(item['action_type'] || '')
      .replace(/[^a-z]/gi, '')
      .toLowerCase();
  }
  primary(item: RecordValue): boolean {
    return this.type(item) === 'createoutreachplan';
  }
  finish(item: RecordValue): boolean {
    return this.type(item) === 'stopjourney';
  }
  icon(item: RecordValue): string {
    const type = this.type(item);
    return type.includes('outreach')
      ? 'bi-calendar-event'
      : type.includes('stop')
        ? 'bi-flag'
        : type.includes('poster')
          ? 'bi-image'
          : type.includes('download')
            ? 'bi-download'
            : 'bi-eye';
  }
  stepTitle(step: any): string {
    return typeof step === 'string' ? step : step?.title || step?.label || '';
  }
  stepDescription(step: any): string {
    return typeof step === 'object' ? step?.description || '' : '';
  }
}

