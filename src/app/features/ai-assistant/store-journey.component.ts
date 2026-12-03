import { RecommendationImageComponent } from '../../shared/image-field/recommendation-image.component';
import { imagePublicationBlocked, isChannelPublishAction } from '../../shared/image-field/recommendation-image-policy';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { StoreService, arrayFromApi } from '../store/store.service';
import { Component, DestroyRef, EventEmitter, Input, OnChanges, OnInit, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { RafflePrizesComponent } from './raffle-prizes.component';
import { CampaignPublishedComponent } from './campaign-published.component';
import { DEFAULT_STORE_IMAGE, recommendedJourneyImage } from './journey-image';
type Values = Record<string, any>;
@Component({
  selector: 'app-store-journey',
  imports: [RecommendationImageComponent, FormsModule, ButtonModule, TextBoxModule, DropDownListModule, DialogModule, RafflePrizesComponent, CampaignPublishedComponent],
  templateUrl: './store-journey.component.html', styleUrl: './store-journey.component.css',
})
export class StoreJourneyComponent implements OnChanges, OnInit {
  private readonly sessions = inject(AuthSessionService);
  private readonly stores = inject(StoreService);
  private readonly destroyRef = inject(DestroyRef);
  readonly attributes = signal<Values[]>([]);
  readonly attributeError = signal('');
  readonly attributesLoading = signal(false);
  private readonly dashboard = inject(HomePageConfigurationService);
  readonly campaigns = signal<Values[]>([{ campaign_id: '__general_fund', name: 'General Fund' }]);
  readonly campaignFields = { text: 'name', value: 'campaign_id' };
  readonly campaignError = signal('');
  ngOnInit(): void { this.loadAttributes(); this.loadCampaigns(); }
  loadCampaigns(): void {
    const org = organizationIdFor(this.sessions.session());
    if (!org) return;
    this.campaignError.set('');
    this.dashboard.getDashboardInfo(org).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: response => {
        if (org !== organizationIdFor(this.sessions.session())) return;
        const rows = ((response as Values)['open_campaigns'] || []).map((c: Values) => ({ campaign_id: String(c['qrcode_id'] || ''), name: String(c['campaign'] || '') })).filter((c: Values) => c['campaign_id']);
        const general = rows.find((c: Values) => c['name'].toLowerCase() === 'general fund') || { campaign_id: '__general_fund', name: 'General Fund' };
        this.campaigns.set([general, ...rows.filter((c: Values) => c !== general)]);
        if (this.draft?.['campaign_id'] === '__general_fund') this.draft['campaign_id'] = general['campaign_id'];
      },
      error: () => { if (org === organizationIdFor(this.sessions.session())) this.campaignError.set('Unable to load campaigns. General Fund is still available. Retry to choose another campaign.'); },
    });
  }
  get campaignOptions(): Values[] {
    const selected = this.draft?.['campaign_id'] || this.values['campaign_id'];
    return selected && !this.campaigns().some(c => c['campaign_id'] === selected)
      ? [...this.campaigns(), { campaign_id: selected, name: 'Current campaign association' }] : this.campaigns();
  }
  loadAttributes(): void {
    const org = organizationIdFor(this.sessions.session());
    if (!org) return;
    this.attributesLoading.set(true); this.attributeError.set('');
    this.stores.getOrganizationStoreAttributes(org).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: response => {
        if (org !== organizationIdFor(this.sessions.session())) return;
        this.attributes.set([...arrayFromApi<Values>(response, 'storeItemAttributesList', 'attributes', 'storeitemattributes')]);
        this.attributesLoading.set(false);
      },
      error: () => { if (org !== organizationIdFor(this.sessions.session())) return; this.attributesLoading.set(false); this.attributeError.set('Unable to load attributes. Please retry.'); },
    });
  }
  @Input() type = '';
  @Input() data: Values = {};
  @Input() busy = false;
  publicationImageReady = false;
  get imagePublishPending(): boolean { return imagePublicationBlocked(this.data, this.publicationImageReady); }
  get showPublishNotice(): boolean {
    return this.guided || this.footerActions.some(isChannelPublishAction);
  }

  imageBlocksAction(action: Record<string, unknown>): boolean { return isChannelPublishAction(action) && this.imagePublishPending; }

  @Input() guided = false;
  @Output() readonly action = new EventEmitter<Values>();
  @Output() readonly validationError = new EventEmitter<string>();
  readonly durationOptions = [{ label: 'Ongoing', value: 'ongoing' }, { label: 'Limited duration (close manually)', value: 'limited' }];
  readonly optionFields = { text: 'label', value: 'value' };
  values: Values = {};
  draft: Values | null = null;
  inventoryEditing = false;
  error = '';
  private signature = '';
  private readonly failedImages = new Set<string>();
  get result(): Values { return this.data['result'] || this.data; }
  get completed(): boolean { return this.type === 'store_published'; }
  get review(): boolean { return this.type === 'store_draft_review'; }
  get items(): Values[] { return Array.isArray(this.values['items']) ? this.values['items'] : []; }
  get image(): string { return recommendedJourneyImage(this.result, this.values, DEFAULT_STORE_IMAGE, this.failedImages) || DEFAULT_STORE_IMAGE; }
  imageFailed(): void { this.failedImages.add(this.image); }
  get actions(): Values[] { return Array.isArray(this.result['actions']) ? this.result['actions'] : []; }
  get footerActions(): Values[] { if (this.guided) return []; return this.actions.filter(a => /^(generate_store_draft|publish_store|undo_store_)/.test(a['action_type'])); }
  get fulfillment(): string { const shipping = this.items.filter(i => i['require_shipping_address'] !== false).length; return !this.items.length ? 'Set per item' : shipping === this.items.length ? 'Shipping address required' : shipping ? 'Varies by item' : 'No shipping address required'; }
  ngOnChanges(): void {
    const signature = JSON.stringify(this.result['recommended_values'] || {});
    if (signature !== this.signature) { this.signature = signature; this.values = JSON.parse(signature); }
  }
  edit(): void { if (!this.busy) { this.draft = { ...JSON.parse(JSON.stringify(this.values)), campaign_id: this.values['campaign_id'] || this.campaigns()[0]['campaign_id'] }; this.error = ''; } }
  cancel(): void { if (!this.busy) { this.draft = null; this.error = ''; } }
  save(): void {
    if (!this.draft || this.busy) return;
    if (!String(this.draft['name'] || '').trim() || !String(this.draft['description'] || '').trim()) { this.error = 'Enter a Store name and description.'; return; }
    this.values = this.draft; this.draft = null; this.update();
  }
  itemsChanged(event: { prizes: Values[] }): void { this.values = { ...this.values, items: event.prizes }; this.update(); }
  private update(): void { if (this.guided) return; this.submit({ action_type: this.review ? 'edit_store_draft' : 'modify_store_recommendation', label: 'Update Store' }); }
  submit(item: Values): void {
    if (this.imageBlocksAction(item)) return;
    if (this.busy || this.inventoryEditing || this.draft) return;
    if (['generate_store_draft', 'publish_store'].includes(item['action_type'])) {
      if (!this.items.length) { this.validationError.emit('Add at least one Store item before continuing.'); return; }
    }
    this.validationError.emit('');
    this.action.emit({ ...item, payload: { ...item['payload'], journey_instance_id: this.data['journey_instance_id'], conversation_id: this.data['conversation_id'],
      ...(!String(item['action_type']).startsWith('undo_') ? { 'channel-data-updates': JSON.parse(JSON.stringify(this.values)) } : {}) } });
  }
}
