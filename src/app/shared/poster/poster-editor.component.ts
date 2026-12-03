import { DownloadCardComponent } from '../downloads/download-card.component';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { createGeneralFundPoster } from './general-fund-poster';
import { RouterLink } from '@angular/router';
import { recommendationImageUrl } from '../image-field/recommendation-image-policy';
import { Component, Input, OnDestroy, OnChanges, SimpleChanges, inject, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule, UploaderModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { arrayFromApi } from '../../core/api/api-response';
import { firstValueFrom, timeout } from 'rxjs';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { CampaignService } from '../../features/campaign/campaign.service';
import { EventService, objectFromApi } from '../../features/event/event.service';
import { ClassService } from '../../features/class/class.service';
import { StoreService } from '../../features/store/store.service';
import { RaffleService } from '../../features/raffle/raffle.service';
import { AuctionService } from '../../features/auction/auction.service';
import { getCampaignDownload } from '../downloads/campaign-download-api';
import { downloadValue } from '../downloads/download-response';
import { AssetDownloadService, fetchAssetWithFallback } from '../downloads/asset-download.service';
import { createPoster, PosterChannel, PosterDocument, PosterSettings, DEFAULT_POSTER_SETTINGS, POSTER_FORMATS, PosterStyle } from './poster-model';
import { PosterRenderer } from './poster-renderer';

@Component({
  selector: 'app-poster-editor',
  imports: [DownloadCardComponent, RouterLink, FormsModule, ButtonModule, CheckBoxModule, TextBoxModule, UploaderModule, DropDownListModule, DialogModule],
  templateUrl: './poster-editor.component.html',
  styleUrl: './poster-editor.component.css',
})
export class PosterEditorComponent implements OnDestroy, OnChanges {
  @Input() channel: PosterChannel | 'class' | 'general-fund' = 'campaign';
  @Input() channelId = '';
  @Input() draft = false;
  @Input() publishCard = false;
  @Input() downloadCard = false;
  @Input() recommendation: Record<string, unknown> = {};
  ngOnChanges(changes: SimpleChanges): void {
    if ((this.opened() || this.loading()) && (changes['channel'] || changes['channelId'] || changes['draft'])) this.close();
  }
  private readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  private organizationId(): string { return this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()); }
  private readonly sessions = inject(AuthSessionService);
  private readonly api = inject(ApiClientService);
  private readonly campaigns = inject(CampaignService);
  private readonly events = inject(EventService);
  private readonly classes = inject(ClassService);
  private readonly stores = inject(StoreService);
  private readonly raffles = inject(RaffleService);
  private readonly auctions = inject(AuctionService);
  private readonly downloads = inject(AssetDownloadService);
  private readonly renderer = new PosterRenderer();
  readonly opened = signal(false);
  readonly loading = signal(false);
  readonly exporting = signal(false);
  readonly rendering = signal(false);
  readonly error = signal('');
  readonly warnings = signal<string[]>([]);
  readonly preview = signal('');
  readonly previewPages = signal<string[]>([]);
  readonly status = signal('');
  document: PosterDocument | null = null;
  private original: PosterDocument | null = null;
  settings: PosterSettings = { ...DEFAULT_POSTER_SETTINGS };
  private canvas: HTMLCanvasElement | null = null;
  private generation = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private owner = '';
  private ownerSession: ReturnType<AuthSessionService['session']> = null;
  get isStaff(): boolean {
    return this.sessions.session()?.accountType.trim().toLowerCase() === 'staff';
  }
  get canEditOrganizationProfile(): boolean {
    const session = this.sessions.session();
    return session?.accountType.trim().toLowerCase() === 'organization'
      && this.organizationId() === organizationIdFor(session);
  }
  readonly fields = { text: 'label', value: 'value' };
  readonly styles = [{ label: 'Photo + White — Ink Saver', value: 'photo' }, { label: 'Minimal Black & White', value: 'minimal' }, { label: 'Full Color', value: 'color' }];
  get formats() {
    return Object.entries(POSTER_FORMATS).filter(([value]) => this.channel !== 'general-fund' || value === 'letter' || value === 'a4')
      .map(([value, format]) => ({ value, label: format.label }));
  }
  constructor() {
    effect(() => {
      const organization = this.organizationId();
      if (this.owner && (organization !== this.owner || this.sessions.session() !== this.ownerSession)) this.close();
    });
  }
  async downloadSavedPoster(): Promise<void> {
    if (this.loading() || !this.channelId) return;
    const organization = this.organizationId();
    if (!organization) { this.error.set('Select an authorized organization first.'); return; }
    this.close();
    const session = this.sessions.session();
    const id = this.channelId;
    const channel = this.channel;
    const generation = ++this.generation;
    this.owner = organization;
    this.ownerSession = session;
    const current = () => generation === this.generation && session === this.sessions.session()
      && organization === this.organizationId() && id === this.channelId && channel === this.channel;
    this.loading.set(true);
    this.error.set('');
    this.status.set('Preparing download...');
    try {
      const response = await firstValueFrom(getCampaignDownload(this.api, organization,
        'campaign_poster', id, channel === 'general-fund' ? 'organization-dashboard' : 'campaigns')
        .pipe(timeout(30000)));
      if (!current()) return;
      const blob = await firstValueFrom(fetchAssetWithFallback(this.downloads, downloadValue(response, 'poster'), {
        isCurrent: current,
        onFallback: () => this.status.set('If the file opens in your browser, save it from there.'),
      }), { defaultValue: null });
      if (current() && blob) {
        this.downloads.save(blob, 'poster');
        this.status.set('Download started.');
      }
    } catch (error) {
      if (current()) this.error.set(error instanceof Error ? error.message : 'Unable to download the poster.');
    } finally {
      if (current()) this.loading.set(false);
    }
  }
  async open(): Promise<void> {
    if (this.channel === 'campaign' || this.channel === 'general-fund') {
      await this.downloadSavedPoster();
      return;
    }
    if (this.loading() || !this.channelId) return;
    const session = this.sessions.session();
    const organization = this.organizationId();
    if (!organization) { this.error.set('Select an authorized organization first.'); return; }
    this.close();
    this.owner = organization; this.ownerSession = session;
    const generation = ++this.generation;
    this.opened.set(true); this.loading.set(true); this.error.set('');
    const channel = this.channel === 'class' ? 'workshop' : this.channel;
    const id = this.channelId;
    try {
      const requests = {
        campaign: () => this.campaigns.getCampaignInfo(id),
        event: () => this.events.getOrganizationEventDetails(organization, id),
        workshop: () => this.classes.getOrganizationClassDetails(organization, id),
        store: () => this.stores.getOrganizationStoreDetails(organization, id),
        raffle: () => this.raffles.getOrganizationRaffleDetails(organization, id),
        auction: () => this.auctions.getOrganizationAuctionDetails(organization, id),
      };
      const inventoryRequest = channel === 'raffle' ? firstValueFrom(this.raffles.getOrganizationRafflePrizes(organization, id))
        : channel === 'auction' ? firstValueFrom(this.auctions.getOrganizationAuctionItems(organization, id)) : Promise.resolve(null);
      const [response, profileResponse, inventory] = await Promise.all([
        firstValueFrom(requests[channel]()),
        firstValueFrom(this.api.get<Record<string, unknown>>(`/organization/${organization}/profile`)),
        inventoryRequest,
      ]);
      if (generation !== this.generation || session !== this.sessions.session() || id !== this.channelId) return;
      const record = { ...structuredClone(objectFromApi<Record<string, any>>(response, channel, 'class', 'campaign_info', 'event', 'store') || {}) };
      if (inventory) {
        const items = arrayFromApi<Record<string, unknown>>(inventory, 'rafflePrizeList', 'prizes', 'rafflePrizes', 'auctionItemList', 'items', 'auctionItems');
        if (items.length) record[channel === 'raffle' ? 'featured_prize' : 'featured_item'] = items[0];
      }
      const profile = objectFromApi<Record<string, any>>(profileResponse, 'profile', 'organization') || {};
      this.original = createPoster(channel, id, organization, record, profile, this.draft);
      if (this.original.image === this.original.defaultImage) {
        this.original.image = recommendationImageUrl(this.recommendation) || this.original.image;
      }
      this.document = structuredClone(this.original);
      this.settings = { ...DEFAULT_POSTER_SETTINGS };
      this.loading.set(false);
      this.changed();
    } catch (error) {
      if (generation === this.generation) this.error.set(error instanceof Error ? error.message : 'Unable to load this channel. Please retry.');
    } finally { if (generation === this.generation) this.loading.set(false); }
  }
  changeStyle(style: PosterStyle): void {
    this.settings.style = style;
    this.settings.showImage = style !== 'minimal';
    this.settings.grayscale = style === 'minimal';
    this.settings.inkSaver = style !== 'color';
    this.changed();
  }
  selectImage(event: any): void {
    event.cancel = true;
    const file = event.filesData?.[0]?.rawFile as File | undefined;
    if (!file || !this.document) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) {
      this.error.set('Choose a PNG, JPEG, or WebP image smaller than 8 MB.'); return;
    }
    const version = this.generation;
    const reader = new FileReader();
    reader.onload = () => {
      if (version !== this.generation || !this.document) return;
      this.document.image = String(reader.result); this.settings.showImage = true; this.changed();
    };
    reader.onerror = () => this.error.set('Unable to read this image.');
    reader.readAsDataURL(file);
  }
  reset(): void {
    if (!this.original) return;
    this.document = structuredClone(this.original); this.settings = { ...DEFAULT_POSTER_SETTINGS, showOrganizationLogo: true, showWebsite: true }; this.changed();
  }
  changed(): void {
    clearTimeout(this.timer);
    this.canvas = null; this.rendering.set(true); this.error.set('');
    const generation = ++this.generation;
    this.timer = setTimeout(() => void this.render(generation), 200);
  }
  private async render(generation: number): Promise<void> {
    if (!this.document) return;
    const started = performance.now();
    try {
      const result = await this.renderer.render(structuredClone(this.document), { ...this.settings });
      if (generation !== this.generation) return;
      this.canvas = result.canvas; this.preview.set(result.canvas.toDataURL('image/png')); this.previewPages.set((result.pages || [result.canvas]).map(page => page.toDataURL('image/png'))); this.warnings.set(result.warnings);
      this.status.set(`Preview ready in ${Math.round(performance.now() - started)} ms.`);
    } catch (error) {
      if (generation === this.generation) { this.preview.set(''); this.previewPages.set([]); this.error.set(error instanceof Error ? error.message : 'Unable to render poster.'); }
    } finally { if (generation === this.generation) this.rendering.set(false); }
  }
  async download(): Promise<void> {
    if (!this.canvas || this.rendering() || this.exporting() || !this.document?.published || this.owner !== this.organizationId()) return;
    const generation = this.generation;
    this.exporting.set(true); this.error.set('');
    const started = performance.now();
    try {
      const blob = await this.renderer.export(this.canvas, { ...this.settings });
      if (generation !== this.generation || this.owner !== this.organizationId()) return;
      this.downloads.save(blob, 'poster');
      this.status.set(`Download prepared in ${Math.round(performance.now() - started)} ms.`);
    } catch { this.error.set('Unable to export the poster. Please retry.'); }
    finally { this.exporting.set(false); }
  }
  close(): void {
    ++this.generation; clearTimeout(this.timer); this.renderer.clear(); this.canvas = null;
    this.document = null; this.original = null; this.preview.set(''); this.opened.set(false);
    this.loading.set(false); this.rendering.set(false); this.owner = ''; this.ownerSession = null;
  }
  ngOnDestroy(): void { this.close(); }
}

