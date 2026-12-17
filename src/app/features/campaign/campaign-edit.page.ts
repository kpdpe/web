import { legacyAmountsForInterval } from '../../shared/intake-editor/donation-intervals';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { GuidedDetailsRequired, guidedDetailFields } from '../../shared/ui/guided-required-details';
import { GuidedRequiredDetailsComponent } from '../../shared/ui/guided-required-details.component';
import { CampaignRecommendationCardComponent } from './campaign-recommendation-card.component';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { confirmAction } from '../../shared/ui/confirm-action';
import { CampaignPublishedComponent } from '../ai-assistant/campaign-published.component';
import { channelShareLink } from '../../shared/channel-share-link';
import { GuidedCreationShellComponent } from '../../shared/ui/guided-creation-shell.component';
import { CampaignGivingComponent, GivingModel } from './campaign-giving.component';
import { MyAccountService } from '../my-account/my-account.service';
import { includesTier, isReligiousGivingContext } from './campaign-giving-policy';
import { channelImageRequest, imageS3Uri } from '../../shared/image-field/channel-image-source';
import { showControlError } from '../../shared/forms/control-state';
import { copyCodeSnippet } from '../../shared/downloads/code-snippet-clipboard';
import {
  CampaignDownloadWorkflow,
  downloadCampaignAsset,
} from '../../shared/downloads/campaign-download-workflow';
import * as campaignAdmin from '../../shared/teams/campaign-admin-workflow';
import {
  IntakeWorkflow,
  saveIntakeSettings,
  resetIntakeSettings,
  loadIntakeSettings,
  patchIntakeSettings,
} from '../../shared/intake-editor/intake-workflow';
import { toggleUpdateEditor } from '../../shared/teams/campaign-admin-forms';
import { parseDate, recordValue } from '../../shared/forms/value-conversion';
import { stringValue } from '../../shared/forms/value-conversion';

import { DownloadFallbackComponent } from '../../shared/downloads/download-fallback.component';
import {
  createUpdateForm,
  createContributionForm,
  createTeamForm,
  syncTeamGoal,
} from '../../shared/teams/campaign-admin-forms';
import { DownloadsComponent } from '../../shared/downloads/downloads.component';
import { TeamsComponent } from '../../shared/teams/teams.component';
import { OutsideContributionComponent } from '../../shared/outside-contribution/outside-contribution.component';
import { CampaignUpdatesComponent } from '../../shared/campaign-updates/campaign-updates.component';
import {
  createIntakeForm,
  createDonationAmount,
  intakePayload,
  normalizeIntakeSettings,
} from '../../shared/intake-editor/intake-form';
import { IntakeEditorComponent } from '../../shared/intake-editor/intake-editor.component';
import { IntakeBankAccount } from '../../shared/ui/intake-bank-account.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import {
  AI_PURPOSE_MIN_WORDS, purposeWordCount,
  aiPurposeMinWords,
} from '../../core/config/ai-purpose-settings';
import {
  CodeSnippetDialogComponent,
  DownloadSnippet,
} from '../../shared/downloads/code-snippet-dialog.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { DatePickerComponent, DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { organizationTimeZone } from '../event/event-time-zone';

import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass } from '@angular/common';
import {
  Component,
  DestroyRef,
  OnInit,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  ButtonModule,
  SwitchModule,
  CheckBoxModule,
  RadioButtonModule,
} from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, MultiSelectAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AccordionModule, TabModule } from '@syncfusion/ej2-angular-navigations';
import {
  Subject,
  exhaustMap,
  filter,
  finalize,
  map,
  switchMap,
  take,
  takeWhile,
  takeUntil,
  timeout,
  timer,
} from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import {
  Campaign,
  CampaignCallToActionButtons,
  CampaignDetails,
  CampaignService,
  CampaignTeam,
  CampaignUpdate,
} from './campaign.service';

type CampaignTabId = 'information' | 'updates' | 'intake' | 'outside' | 'teams' | 'downloads';

interface CampaignTab {
  readonly id: CampaignTabId;
  readonly label: string;
  readonly icon: string;
}

@Component({
  selector: 'app-campaign-edit-page',
  imports: [CampaignSupportBannerComponent, CampaignRecommendationCardComponent, DialogModule, CampaignPublishedComponent,
    DownloadFallbackComponent,
    DownloadsComponent,
    TeamsComponent,
    OutsideContributionComponent,
    CampaignUpdatesComponent,
    IntakeEditorComponent,
    ModuleGuideComponent,
    CodeSnippetDialogComponent,
    TabModule,
    GuidedCreationShellComponent,
    GuidedRequiredDetailsComponent,
    CampaignGivingComponent,
    AccountWorkspaceHeaderComponent,
    CheckBoxModule,
    RadioButtonModule,
    DatePickerModule,
    FilePickerComponent,
    AccordionModule,
    ButtonModule,
    DropDownListModule,
    GridModule,
    MultiSelectAllModule,
    NgClass,
    NumericTextBoxModule,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TabSectionHeadingComponent,
    TextBoxModule,
  ],
  providers: [PageService, SortService],
  templateUrl: './campaign-edit.page.html',
  styleUrl: './campaign-edit.page.css',
})
export class CampaignEditPage implements OnInit {
  readonly downloadFallbackUrl = signal('');
  readonly campaignDownloadNotice = signal('');

  readonly purposeWordCount = purposeWordCount;
  readonly purposeMinimum = AI_PURPOSE_MIN_WORDS;
  readonly compareGridDates = compareGridDates;
  @ViewChild('fileInput') private readonly fileInput?: FilePickerComponent;

  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly managementPath = this.supportContext ? '/operations/campaigns/all' : '/campaign';
  private readonly sessions = inject(AuthSessionService);
  private readonly accounts = inject(MyAccountService);
  private readonly campaignService = inject(CampaignService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly assetDownloads = inject(AssetDownloadService);
  private readonly downloadDestroyRef = inject(DestroyRef);
  private readonly cancelDownloads = new Subject<void>();
  private downloadSession = this.sessions.session();
  private downloadCampaign = '';
  readonly downloadingAsset = signal(false);
  readonly copyingDownloadCode = signal(false);

  readonly campaignId = signal('');
  readonly openedForEditing = Boolean(this.route.snapshot.paramMap.get('campaignId'));
  readonly activeTab = signal<CampaignTabId>('information');
  readonly imagePreview = signal('');
  private imageRevision = 0;
  @ViewChild(GuidedRequiredDetailsComponent) requiredDetails?: GuidedRequiredDetailsComponent;
  readonly requestedDetails = signal<Record<string, unknown> | null>(null);
  private detailsPurpose = '';
  private moreDetailAnswers: Record<string, unknown> = {};
  private imageRecommendationId = "";
  private contentRecommendationId = "";
  private imageRecommendationRevision = 0;
  readonly requiresRecommendationImage = signal(false);
  private readonly displayedCampaignImage = signal('');
  readonly campaignImageMayPublish = signal(false);
  readonly recommendationImageStatus = signal('');
  readonly publishImagePending = computed(() => this.requiresRecommendationImage() && !this.campaignImageMayPublish());
  campaignImageLoaded(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (image.naturalWidth > 0 && image.getAttribute('src') === this.imagePreview()) {
      this.displayedCampaignImage.set(this.imagePreview());
      if (this.imagePreview() !== this.defaultCampaignImage) this.campaignImageMayPublish.set(true);
    }
  }
  useDefaultCampaignImage(): void {
    this.imagePreview.set(this.defaultCampaignImage);
    this.campaignForm.patchValue({ image: '', image_uri: this.defaultCampaignImage });
    this.recommendationImageStatus.set('failed');
    this.campaignImageMayPublish.set(true);
  }
  campaignImageFailed(): void {
    this.displayedCampaignImage.set('');
    this.recommendationImageStatus.set('failed');
    this.campaignImageMayPublish.set(true);
  }

  readonly defaultCampaignImage = 'https://gany-content-145505076425.s3.amazonaws.com/00000000-0000-0000-0000-000000000000/image/campaign/default_campaign_image.png';
  readonly statusMessage = signal('');
  readonly statusType = signal<'success' | 'info' | 'error'>('info');
  readonly saving = signal(false);
  readonly publishing = signal(false);
  readonly aiRecommendationLoading = signal(false);
  private readonly cancelRecommendation = new Subject<void>();
  private generatedGivingModel: string | null = null;
  private savedGivingIntake: Record<string, unknown> | null = null;
  private campaignGivingLoaded = false;
  private givingEdited = false;
  recommendedGivingModel = '';
  get givingModel(): GivingModel {
    if (this.generatedGivingModel === 'one_time' || this.generatedGivingModel === 'recurring') return this.generatedGivingModel;
    return 'both';
  }
  selectGivingModel(model: GivingModel): void {
    this.givingEdited = true;
    this.generatedGivingModel = model;
    this.campaignForm.patchValue({ give_now: model !== 'recurring', recurring_donation: model !== 'one_time' });
  }
  updateGivingAmount(change: { index: number; amount: number | null }): void {
    this.givingEdited = true;
    this.generatedDonationTiers = this.generatedDonationTiers.map((tier, index) => index !== change.index ? tier :
      typeof tier === 'object' && tier !== null ? { ...tier, amount: change.amount } : change.amount);
  }
  private activeDonationTiers(): readonly unknown[] {
    return this.generatedDonationTiers.filter(tier => includesTier(this.givingModel, tier));
  }

  // Intake can arrive after campaign details without changing the giving model.
  // Track the tier replacement so the form refreshes even without a user edit.
  private readonly donationTiers = signal<readonly unknown[]>([]);
  get generatedDonationTiers(): readonly unknown[] { return this.donationTiers(); }
  set generatedDonationTiers(tiers: readonly unknown[]) { this.donationTiers.set(tiers); }
  readonly guidedDetailsEditing = signal(false);
  private cancelGuidedDetailsChanges: (() => void) | null = null;
  readonly guidedTierEditing = signal(false);
  private newGuidedTierFrequency = 'monthly';
  private guidedTierIndex: number | null = null;
  readonly guidedTierForm = this.fb.group({
    name: [''], description: [''], amount: [null as number | null, [Validators.required, Validators.min(1), Validators.pattern(/^[0-9]+$/)]],
  });
  get guidedCampaignCard(): Record<string, unknown> {
    const value = this.campaignForm.getRawValue();
    const tiers = this.generatedDonationTiers.map((tier, index) => ({
      ...(typeof tier === 'object' && tier !== null ? tier : { amount: tier, frequency: 'onetime' }),
      source_index: index,
    })).filter(tier => includesTier(this.givingModel, tier));
    return {
      name: value.name, tagline: value.tagline, story: value.description,
      goal_amount: value.goal_amount, has_target_goal: value.has_target_goal,
      is_open_ended: !value.has_target_timeframe,
      end_date: value.has_target_timeframe ? this.formatDisplayDate(value.end_date) : '',
      donation_tiers: tiers,
    };
  }
  private captureGuidedCampaignState(): () => void {
    const original = structuredClone(this.campaignForm.getRawValue());
    const tiers = structuredClone(this.generatedDonationTiers);
    const model = this.generatedGivingModel;
    const preview = this.imagePreview();
    const revision = this.imageRevision;
    return () => {
      // Keep an image that finished generating while the dialog was open. Manual
      // upload/removal edits are rolled back with the other staged fields.
      const current = this.campaignForm.getRawValue();
      const preserveGeneratedImage = this.imageRevision === revision;
      this.campaignForm.patchValue({
        ...original, ...(preserveGeneratedImage ? {
          image: current.image, image_uri: current.image_uri, delete_image: current.delete_image,
        } : {})
      });
      if (!preserveGeneratedImage) { this.imageRevision++; this.imagePreview.set(preview); }
      this.generatedDonationTiers = tiers;
      this.generatedGivingModel = model;
    };
  }
  openGuidedCampaignDetails(): void {
    if (this.saving() || this.guidedTierEditing()) return;
    this.cancelGuidedDetailsChanges = this.captureGuidedCampaignState();
    this.guidedDetailsEditing.set(true);
  }
  undoGuidedCampaignChanges(): void {
    if (this.saving() || this.guidedDetailsEditing() || this.guidedTierEditing()) return;
    this.undoGuidedRecommendationChanges?.();
  }
  cancelGuidedCampaignDetails(): void {
    if (this.saving()) return;
    this.cancelGuidedDetailsChanges?.();
    this.cancelGuidedDetailsChanges = null;
    this.guidedDetailsEditing.set(false);
  }
  saveGuidedCampaignDetails(): void {
    this.campaignForm.markAllAsTouched();
    if (this.saving() || this.campaignForm.invalid) return;
    this.cancelGuidedDetailsChanges = null;
    this.guidedDetailsEditing.set(false);
  }
  get guidedTierHeading(): string {
    return this.guidedTierIndex === null ? 'Add Giving Amount' : 'Edit Giving Amount';
  }

  openGuidedCampaignTier(tier?: Record<string, unknown>, frequency = 'monthly'): void {
    if (this.saving() || this.guidedDetailsEditing()) return;
    this.newGuidedTierFrequency = frequency;
    this.guidedTierIndex = tier ? Number(tier['source_index']) : null;
    this.guidedTierForm.reset({
      name: String(tier?.['name'] || tier?.['title'] || ''),
      description: String(tier?.['description'] || ''), amount: tier ? Number(tier['amount']) : null
    });
    this.guidedTierEditing.set(true);
  }
  saveGuidedCampaignTier(): void {
    const value = this.guidedTierForm.getRawValue();
    this.guidedTierForm.markAllAsTouched();
    if (this.saving() || this.guidedTierForm.invalid || !Number.isInteger(value.amount)) return;
    if (this.guidedTierIndex === null) {
      this.generatedDonationTiers = [...this.generatedDonationTiers, { ...value, frequency: this.newGuidedTierFrequency }];
      this.selectGivingModel(
        (this.newGuidedTierFrequency !== 'onetime' && this.givingModel === 'one_time') ||
          (this.newGuidedTierFrequency === 'onetime' && this.givingModel === 'recurring') ? 'both' : this.givingModel,
      );
    } else {
      this.generatedDonationTiers = this.generatedDonationTiers.map((tier, index) => index !== this.guidedTierIndex ? tier : {
        ...(typeof tier === 'object' && tier !== null ? tier : { frequency: 'onetime' }), ...value,
      });
    }
    this.guidedTierEditing.set(false);
  }
  async deleteGuidedCampaignTier(tier: Record<string, unknown>): Promise<void> {
    if (this.saving() || this.guidedDetailsEditing() || this.guidedTierEditing()) return;
    if (!(await confirmAction('Delete this donation tier?'))) return;
    this.generatedDonationTiers = this.generatedDonationTiers.filter((_, index) => index !== Number(tier['source_index']));
  }

  readonly aiRecommendationMessage = signal('');
  readonly aiCampaignDataReady = signal(false);
  readonly currentCampaignStep = signal(1);
  readonly expertModeToggle = signal(false);
  readonly campaignPublished = signal(false);
  readonly guidedSavedOnly = signal(false);
  private undoGuidedRecommendationChanges: (() => void) | null = null;
  readonly publicCampaignUrl = signal('');
  readonly updates = signal<readonly CampaignUpdate[]>([]);
  readonly updateSearch = signal('');
  readonly showUpdateForm = signal(false);
  readonly editingUpdateId = signal('');
  readonly teams = signal<readonly CampaignTeam[]>([]);
  readonly teamSearch = signal('');
  readonly showTeamForm = signal(false);
  readonly editingTeamId = signal('');
  readonly teamLoading = signal(false);
  readonly teamLoadFailed = signal(false);

  readonly teamEditorTab = signal(0);
  readonly downloadOutput = signal('');
  readonly downloadSnippet = signal<DownloadSnippet | null>(null);
  readonly session = this.sessions.session;
  readonly organizationId = computed(() => this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session()));
  campaignPageUrl(): string {
    const campaignId = this.campaignId().trim();
    const organizationId = this.organizationId().trim();
    if (!campaignId || !organizationId) return '';

    const page = this.session()?.accountType.toLowerCase() === 'individual' ? 'individualhome' : 'home';
    const query = new URLSearchParams({ organizationid: organizationId, qrcode_id: campaignId });
    const campaignSiteUrl = appEnvironment.campaignSiteUrl.replace(/\/$/, '');
    return `${campaignSiteUrl}/${page}?${query.toString()}`;
  }
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  readonly selectFields = { text: 'Contribution', value: 'Contribution' };
  readonly outsideContributionSources = [
    { Id: 'OC1', Contribution: 'Grant' },
    { Id: 'OC2', Contribution: 'Individual' },
    { Id: 'OC3', Contribution: 'Nonprofit Religious' },
    { Id: 'OC4', Contribution: 'Nonprofit' },
    { Id: 'OC5', Contribution: 'Organization' },
  ];
  readonly campaignTabs: readonly CampaignTab[] = [
    {
      id: 'information',
      label: 'Information',
      icon: PLATFORM_ICONS.generalInformation,
    },
    {
      id: 'updates',
      label: 'Campaign Updates',
      icon: PLATFORM_ICONS.manageCampaignUpdates,
    },
    {
      id: 'intake',
      label: 'Donation Intake',
      icon: PLATFORM_ICONS.donationIntake,
    },
    {
      id: 'outside',
      label: 'Record Offline Donations',
      icon: PLATFORM_ICONS.addOutsideContributions,
    },
    {
      id: 'teams',
      label: 'Team Fundraising',
      icon: PLATFORM_ICONS.teamsFundraising,
    },
    { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
  ];
  readonly visibleTabs = computed(() =>
    this.isEditMode()
      ? this.campaignTabs
      : this.campaignTabs.filter((tab) => tab.id === 'information'),
  );
  readonly navigationSections = computed(() =>
    [
      {
        heading: 'Campaign',
        tabs: this.visibleTabs().filter((tab) => tab.id === 'information' || tab.id === 'updates'),
      },
      {
        heading: 'Fundraising',
        tabs: this.visibleTabs().filter((tab) => ['intake', 'outside', 'teams'].includes(tab.id)),
      },
      {
        heading: 'Resources',
        tabs: this.visibleTabs().filter((tab) => tab.id === 'downloads'),
      },
    ].filter((section) => section.tabs.length > 0),
  );

  readonly activeTabLabel = computed(
    () =>
      this.campaignTabs.find((tab) => tab.id === this.activeTab())?.label ?? 'Campaign Management',
  );
  readonly filteredUpdates = computed(() => filterRows(this.updates(), this.updateSearch()));
  readonly filteredTeams = computed(() => filterRows(this.teams(), this.teamSearch()));

  readonly campaignForm = this.fb.group({
    expert_mode: [false],
    campaign_ai_input: ['', [aiPurposeMinWords, Validators.maxLength(500)]],
    name: ['', [requiredTrimmedValidator]],
    tagline: ['', [requiredTrimmedValidator]],
    description: ['', [requiredTrimmedValidator]],
    has_target_timeframe: [false],
    start_date: [null as Date | null],
    end_date: [null as Date | null],
    has_target_goal: [true],
    goal_amount: [null as number | null],
    image: [''],
    image_uri: [''],
    delete_image: [false],
    show_details: [true],
    show_campaign: [false],
    social_media_sharing: [true],
    video_url: [''],
    give_now: [true],
    recurring_donation: [true],
    pledge_future_donation: [true],
    sponsor: [true],
  });
  readonly campaignTimeZone = signal('');
  readonly campaignTimeZoneStatus = signal<'loading' | 'ready' | 'missing'>('loading');
  private readonly startDateSelection = signal<Date | null>(null);
  // Saved campaign dates: edit must show them as-is even when in the past;
  // only changing to a different past date is blocked.
  private readonly originalStartDate = signal<Date | null>(null);
  private readonly originalEndDate = signal<Date | null>(null);
  readonly campaignDateMinimum = computed(() => {
    const today = organizationCalendarDate(this.campaignTimeZone()) ?? localCalendarToday();
    const original = this.originalStartDate();
    return original && original < today ? original : today;
  });
  readonly campaignEndMinimum = computed(() => {
    const today = organizationCalendarDate(this.campaignTimeZone()) ?? localCalendarToday();
    const original = this.originalEndDate();
    return original && original < today ? original : today;
  });
  readonly campaignEndDateMinimum = computed(() => {
    const min = this.campaignEndMinimum();
    const start = this.startDateSelection();
    if (start instanceof Date && !Number.isNaN(start.getTime())) {
      const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      if (startDay.getTime() > min.getTime()) return startDay;
    }
    return min;
  });
  readonly sharedUpdateDate = (value: string | undefined) => this.formatDisplayDate(value);
  readonly updateForm = createUpdateForm(this.fb);
  readonly intakeIntervals = [
    'onetime',
    'daily',
    'weekly',
    'bi-weekly',
    '1st and 16th',
    'monthly',
    'quarterly',
    'annually',
  ];
  readonly intakeButtonLabels = ['donate', 'give', 'pay'];
  readonly intakePreviewRevision = signal(0);
  readonly intakeLoaded = signal(false);
  readonly intakeBankAccount = signal<IntakeBankAccount | null>(null);
  readonly intakeForm = createIntakeForm(this.fb, 'campaign');
  readonly contributionForm = createContributionForm(this.fb);
  readonly teamForm = createTeamForm(this.fb);

  constructor() {
    effect(() => {
      const session = this.sessions.session();
      this.downloadFallbackUrl.set('');
      const campaign = this.campaignId();
      if (session !== this.downloadSession || campaign !== this.downloadCampaign) {
        this.downloadSession = session;
        this.downloadCampaign = campaign;
        untracked(() => {
          this.cancelDownloads.next();
          this.downloadOutput.set('');
          this.downloadSnippet.set(null);
        });
      }
    });
  }

  readonly religiousOrganization = signal(false);
  get showPledge(): boolean {
    const value = this.campaignForm.getRawValue();
    return this.religiousOrganization() || isReligiousGivingContext([
      this.supportContext ? undefined : this.session()?.organizationType, value.campaign_ai_input, value.name, value.description,
    ]);
  }

  ngOnInit(): void {
    if (this.supportContext?.creationChannel) this.setCampaignMode(true);
    if (this.supportContext) {
      this.setCampaignTimeZone(this.supportContext.value.organization.time_zone);
    }
    const session = this.session();
    if (session) {
      (this.supportContext ? this.campaignService.getOrganizationEditorProfile(this.organizationId()) : this.accounts.getProfile(session)).pipe(takeUntilDestroyed(this.downloadDestroyRef)).subscribe({
        next: profile => {
          if (session !== this.session()) return;
          if (!this.supportContext) {
            const zone = organizationTimeZone(profile) ?? stringValue(profile['time_zone']);
            if (zone) {
              this.setCampaignTimeZone(zone);
            } else {
              // Staff logins carry no organization time zone on their own
              // profile (GIVE-3100); read it from the organization profile.
              this.campaignService.getOrganizationEditorProfile(this.organizationId())
                .pipe(takeUntilDestroyed(this.downloadDestroyRef))
                .subscribe({
                  next: orgProfile => this.setCampaignTimeZone(
                    organizationTimeZone(orgProfile) ?? stringValue(orgProfile['time_zone']),
                  ),
                  error: () => this.setCampaignTimeZone(''),
                });
            }
          }
          const types = Array.isArray(profile['types']) ? profile['types'] : [];
          this.religiousOrganization.set(isReligiousGivingContext(types.map(type => type?.['category_name'])));
        },
        error: () => {
          if (!this.supportContext) this.setCampaignTimeZone('');
          // Campaign context can still establish Pledge eligibility.
        },
      });
    }
    this.syncTeamGoal();
    this.teamForm.controls.has_target_goal.valueChanges
      .pipe(takeUntilDestroyed(this.downloadDestroyRef))
      .subscribe(() => this.syncTeamGoal());
    this.campaignId.set(this.route.snapshot.paramMap.get('campaignId') ?? '');
    const requestedTab = this.route.snapshot.data['campaignTab'];
    if (isCampaignTabId(requestedTab)) this.activeTab.set(requestedTab);
    if (this.route.snapshot.data['showUpdateForm'] === true) this.showUpdateForm.set(true);
    this.syncConditionalValidators();
    this.campaignForm.controls.expert_mode.valueChanges.subscribe((expertMode) =>
      this.setCampaignMode(Boolean(expertMode), false),
    );
    this.campaignForm.controls.has_target_goal.valueChanges.subscribe(() =>
      this.syncConditionalValidators(),
    );
    this.campaignForm.controls.has_target_timeframe.valueChanges.subscribe(() =>
      this.syncConditionalValidators(),
    );
    this.campaignForm.controls.start_date.valueChanges
      .pipe(takeUntilDestroyed(this.downloadDestroyRef))
      .subscribe((value) => {
        this.startDateSelection.set(value instanceof Date && !Number.isNaN(value.getTime()) ? value : null);
        this.campaignForm.controls.end_date.updateValueAndValidity({ emitEvent: false });
      });
    if (this.isEditMode()) {
      this.loadCampaign();
      this.loadTabData();
    }
  }

  isEditMode(): boolean {
    return Boolean(this.campaignId());
  }

  selectTab(tab: CampaignTabId): void {
    if (!this.isEditMode() && tab !== 'information') return;
    this.activeTab.set(tab);
    if (tab === 'updates') this.loadUpdates();
    if (tab === 'intake') this.loadIntake();
    if (tab === 'teams') this.loadTeams();
  }

  showFieldError(controlName: keyof typeof this.campaignForm.controls): boolean {
    return showControlError(this.campaignForm.controls[controlName]);
  }

  campaignDateEnabled(): boolean {
    return this.campaignTimeZoneStatus() !== 'missing';
  }

  openCampaignDatePicker(picker: DatePickerComponent): void {
    if (this.campaignDateEnabled()) picker.show();
  }

  campaignDateError(controlName: 'start_date' | 'end_date'): string {
    const control = this.campaignForm.controls[controlName];
    if (!showControlError(control)) return '';
    if (control.errors?.['required']) {
      return controlName === 'start_date' ? 'Start Date is required' : 'End Date is required';
    }
    if (control.errors?.['organizationTimeZoneRequired']) {
      return 'A valid organization time zone is required for campaign dates.';
    }
    if (control.errors?.['pastCampaignDate']) {
      return 'Select today or a future date.';
    }
    if (control.errors?.['endBeforeStartDate']) {
      return 'End Date must be on or after Start Date.';
    }
    return 'Enter a valid date.';
  }

  inputValue(event: Event): string {
    return event.target instanceof HTMLInputElement ? event.target.value : '';
  }

  formatDisplayDate(value: unknown): string {
    return formatDisplayDate(value);
  }

  generateAiRecommendation(): void {
    if (this.aiRecommendationLoading()) return;
    const organizationId = this.organizationId();
    const cause = stringValue(this.campaignForm.controls.campaign_ai_input.value).trim();
    if (!organizationId || purposeWordCount(cause) < AI_PURPOSE_MIN_WORDS || cause.length > 500) {
      this.aiRecommendationMessage.set(
        `Enter a purpose with at least ${AI_PURPOSE_MIN_WORDS} words and no more than 500 characters before generating.`,
      );
      return;
    }
    if (cause !== this.detailsPurpose) { this.requestedDetails.set(null); this.moreDetailAnswers = {}; }
    const details = this.requestedDetails() ? this.requiredDetails?.values() : {};
    if (!details) { this.aiRecommendationMessage.set('Complete the requested details below.'); return; }
    this.moreDetailAnswers = { ...this.moreDetailAnswers, ...details };
    this.cancelRecommendation.next();
    this.requiresRecommendationImage.set(true);
    this.campaignImageMayPublish.set(false);
    this.recommendationImageStatus.set('pending');
    this.displayedCampaignImage.set('');
    let applied = false;
    const imageRevision = this.imageRevision;
    this.aiRecommendationLoading.set(true);
    this.aiCampaignDataReady.set(false);
    this.aiRecommendationMessage.set('Generating recommendation...');
    this.campaignService
      .generateCampaignRecommendation(organizationId, {
        account_id: organizationId,
        channel: 'campaign',
        cause_statement: cause,
        ...(this.requestedDetails() ? { recommendation_id: this.imageRecommendationId } : {}),
        requested_fields: [
          'name',
          'tagline',
          'description',
          'goal_amount',
          'start_date',
          'end_date',
          'image',
          'image_uri',
          'giving_model',
        ],
        existing_values: { ...this.campaignForm.getRawValue(), ...this.moreDetailAnswers },
        generate_images: true,
      })
      .pipe(
        switchMap((response) => {
          if (response['success'] === false || !response['recommendation_id']) {
            throw new Error(
              stringValue(response['message']) || 'Unable to start campaign generation.',
            );
          }
          this.imageRecommendationId = String(response['recommendation_id']);
          this.imageRecommendationRevision = imageRevision;
          return timer(0, 3000).pipe(
            exhaustMap(() =>
              this.campaignService.getCampaignRecommendationStatus(
                organizationId,
                String(response['recommendation_id']),
              ),
            ),
            map((statusResponse) => {
              const result = recordValue(statusResponse['recommendation_result'] ?? statusResponse);
              if (
                statusResponse['success'] === false ||
                ['failed', 'error'].includes(stringValue(result?.['status']).toLowerCase())
              ) {
                throw new Error(
                  stringValue(statusResponse['message'] || result?.['image_error']) ||
                  'Campaign generation failed. Please retry.',
                );
              }
              if (result && guidedDetailFields(result).length &&
                (result['status'] === 'needs_input' || result['recommendation_ready'] === false)) {
                throw new GuidedDetailsRequired(result);
              }
              return result;
            }),
            filter((result): result is Record<string, unknown> =>
              Boolean(
                result?.['recommended_values'] &&
                !['pending', 'processing'].includes(stringValue(result['status']).toLowerCase()),
              ),
            ),
            takeWhile(result => ['pending', 'processing'].includes(stringValue(result['image_status']).toLowerCase()), true),
            takeUntil(timer(600000)),
          );
        }),
        timeout(180000),
        takeUntil(this.cancelRecommendation),
        takeUntilDestroyed(this.downloadDestroyRef),
        finalize(() => {
          this.aiRecommendationLoading.set(false);
          if (applied && ['pending', 'processing'].includes(this.recommendationImageStatus()))
            this.recommendationImageStatus.set('timed_out');
        }),
      )
      .subscribe({
        next: (response) => {
          this.recommendationImageStatus.set(stringValue(response['image_status']));
          if (!applied) {
            this.requestedDetails.set(null);
            this.applyAiRecommendation(response);
            this.contentRecommendationId = this.imageRecommendationId;
            applied = true;
            if (!this.imagePreview().trim()) this.imagePreview.set(this.defaultCampaignImage);
            this.aiRecommendationLoading.set(false);
            this.aiCampaignDataReady.set(true);
            this.currentCampaignStep.set(2);
            this.aiRecommendationMessage.set('Recommendation applied. Review before publishing.');
          } else if (imageRevision === this.imageRevision) {
            this.applyRecommendationImage(response);
          }
        },
        error: (error: unknown) => {
          this.aiRecommendationLoading.set(false);
          if (error instanceof GuidedDetailsRequired) {
            this.requestedDetails.set(error.data);
            this.detailsPurpose = cause;
            this.currentCampaignStep.set(1);
            this.aiRecommendationMessage.set(error.message);
            return;
          }
          if (applied) { this.recommendationImageStatus.set('failed'); return; }
          this.aiRecommendationMessage.set(
            errorMessage(
              error,
              'The AI recommendation could not be loaded. Retry, or continue editing the campaign manually.',
            ),
          );
        },
      });
  }

  setCampaignMode(expertMode: boolean, patchControl = true): void {
    if (!this.isEditMode()) this.contentRecommendationId = "";
    this.cancelRecommendation.next();
    this.requiresRecommendationImage.set(false);
    this.displayedCampaignImage.set('');
    this.generatedGivingModel = null;
    this.recommendedGivingModel = "";
    this.generatedDonationTiers = [];
    this.expertModeToggle.set(Boolean(expertMode));
    if (patchControl && this.campaignForm.controls.expert_mode.value !== expertMode) {
      this.campaignForm.controls.expert_mode.setValue(expertMode, {
        emitEvent: false,
      });
    }
    this.aiCampaignDataReady.set(false);
    this.aiRecommendationMessage.set('');
    this.campaignPublished.set(false);
    this.currentCampaignStep.set(expertMode ? 2 : 1);
    if (!this.isEditMode()) {
      this.campaignForm.reset(
        {
          campaign_ai_input: '',
          expert_mode: expertMode,
          name: '',
          tagline: '',
          description: '',
          has_target_timeframe: false,
          start_date: null,
          end_date: null,
          has_target_goal: true,
          goal_amount: null,
          image: '',
          image_uri: '',
          delete_image: false,
          show_details: true,
          show_campaign: false,
          social_media_sharing: true,
          video_url: '',
          give_now: true,
          recurring_donation: true,
          pledge_future_donation: true,
          sponsor: true,
        },
        { emitEvent: false },
      );
      this.imagePreview.set('');
    }
  }

  nextCampaignStep(): void {
    if (this.aiRecommendationLoading()) return;
    if (this.currentCampaignStep() === 1 && !this.aiCampaignDataReady()) {
      this.generateAiRecommendation();
      return;
    }
    this.currentCampaignStep.set(Math.min(this.currentCampaignStep() + 1, 3));
  }

  backCampaignStep(): void {
    if (this.saving() || this.aiRecommendationLoading() || this.currentCampaignStep() !== 2) return;
    this.currentCampaignStep.set(1);
  }

  startNewCampaign(): void {
    if (this.supportContext) return;
    this.campaignId.set('');
    this.publicCampaignUrl.set('');
    this.setCampaignMode(false);
    void this.router.navigate(['/campaign/add']);
  }

  uploadImage(file: File): void {
    if (!file) return;
    if (this.imagePreview()) {
      this.setStatus('info', 'Delete the current campaign image before uploading a replacement.');
      return;
    }
    this.imageRevision++;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      this.imagePreview.set(result);
      this.campaignForm.patchValue({
        image: result.includes(',') ? (result.split(',')[1] ?? '') : result,
        image_uri: '',
        delete_image: false,
      });
    };
    reader.readAsDataURL(file);
  }

  openImagePicker(): void {
    if (this.imagePreview()) {
      this.setStatus('info', 'Delete the current campaign image before uploading a replacement.');
      return;
    }
    this.fileInput?.click();
  }

  removeImage(event?: Event): void {
    this.imageRevision++;
    event?.stopPropagation();
    this.imagePreview.set('');
    this.campaignForm.patchValue({
      image: '',
      image_uri: '',
      delete_image: true,
    });
    this.fileInput?.clear();
  }

  saveCampaign(publish: boolean): void {
    if (this.saving()) return;
    if (this.campaignForm.controls.has_target_timeframe.value) {
      if (this.campaignTimeZoneStatus() !== 'ready') {
        this.setStatus('error', 'Wait for a valid organization time zone before saving campaign dates.',);
        return;
      }
      const startDate = this.campaignForm.controls.start_date;
      const endDate = this.campaignForm.controls.end_date;
      startDate.updateValueAndValidity({ emitEvent: false });
      endDate.updateValueAndValidity({ emitEvent: false });
      if (startDate.invalid || endDate.invalid) {
        startDate.markAsTouched();
        endDate.markAsTouched();
        this.setStatus('error', 'Choose today or a future date for the campaign timeframe.');
        return;
      }
    }
    if (publish && this.publishImagePending()) {
      this.setStatus('info', 'Wait for your campaign image to be displayed before publishing.');
      return;
    }
    const session = this.sessions.session();
    if (!session) {
      this.setStatus('error', 'Your session is no longer available.');
      return;
    }
    if (publish && this.campaignForm.invalid) {
      this.campaignForm.markAllAsTouched();
      this.setStatus('error', 'Please complete required campaign fields.');
      return;
    }
    if (this.activeDonationTiers().some(tier => {
      const amount = typeof tier === 'object' && tier !== null ? (tier as Record<string, unknown>)['amount'] : tier;
      return !Number.isInteger(Number(amount)) || Number(amount) <= 0;
    })) {
      this.setStatus('error', 'Enter a positive whole-dollar amount for each suggested giving amount.');
      return;
    }
    this.publishing.set(publish);
    this.saving.set(true);
    this.setStatus('info', publish ? 'Publishing campaign...' : 'Saving campaign...');
    const action = this.isEditMode()
      ? this.campaignService.updateCampaign(
        session,
        this.campaignId(),
        this.toCampaignDetails(publish),
      )
      : this.campaignService.createCampaign(session, this.toCampaignDetails(publish));
    action.pipe(finalize(() => {
      this.saving.set(false);
      this.publishing.set(false);
    })).subscribe({
      next: (response) => this.handleSaveSuccess(response, publish),
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to save campaign.')),
    });
  }

  toggleUpdateForm(): void {
    toggleUpdateEditor(this);
  }

  private readonly adminWorkflow: campaignAdmin.CampaignAdminWorkflow = {
    context: 'campaign',
    campaignId: () => this.campaignId(),
    sessions: this.sessions,
    organizationId: () => this.organizationId(),
    saving: this.saving,
    service: this.campaignService,
    setStatus: (type, message) => this.setStatus(type, message),
    updateForm: this.updateForm,
    editingUpdateId: this.editingUpdateId,
    showUpdateForm: this.showUpdateForm,
    updates: this.updates,
    teamForm: this.teamForm,
    editingTeamId: this.editingTeamId,
    teamEditorTab: this.teamEditorTab,
    showTeamForm: this.showTeamForm,
    teamLoadFailed: this.teamLoadFailed,
    teamLoading: this.teamLoading,
    teams: this.teams,
    contributionForm: this.contributionForm,
    teamLoadVersion: 0,
    formatTeam: toCampaignTeamRow,
    compareTeams: sortByCreateDateDescending,
    normalizeUpdates: (response) => arrayFromResponse<CampaignUpdate>(response, 'updates'),
    normalizeTeams: (response) => arrayFromResponse<CampaignTeam>(response, 'teams'),
    selectedUpdateId: () => this.route.snapshot.paramMap.get('updateId') ?? '',
  };

  saveUpdate(): void {
    return campaignAdmin.saveUpdate(this.adminWorkflow);
  }

  editUpdate(update: CampaignUpdate): void {
    return campaignAdmin.editUpdate(this.adminWorkflow, update);
  }

  async deleteUpdate(update: CampaignUpdate): Promise<void> {
    return campaignAdmin.deleteUpdate(this.adminWorkflow, update);
  }

  private readonly intakeWorkflow: IntakeWorkflow = {
    context: 'campaign',
    form: this.intakeForm,
    builder: this.fb,
    loaded: this.intakeLoaded,
    saving: this.saving,
    bankAccount: this.intakeBankAccount,
    previewRevision: this.intakePreviewRevision,
    campaignId: () => this.campaignId(),
    identity: () => this.sessions.session(),
    status: (type, message) => this.setStatus(type, message),
    loadVersion: 0,
    load: (id) => this.campaignService.getCampaignIntakeSettings(id),
    save: (id, settings) =>
      this.campaignService.updateCampaignIntakeSettings(id, { intake_settings: settings }),
    reset: (id) => this.campaignService.resetCampaignIntakeSettings(id),
    normalize: (settings) => {
      const intake = normalizeIntakeSettings(settings);
      this.savedGivingIntake = intake;
      if (!this.intakeLoaded()) this.restoreGivingFromIntake();
      return intake;
    },
  };

  saveIntake(): void {
    saveIntakeSettings(this.intakeWorkflow);
  }

  async resetIntakeDefaults(): Promise<void> {
    await resetIntakeSettings(this.intakeWorkflow);
  }

  saveContribution(): void {
    return campaignAdmin.saveContribution(this.adminWorkflow);
  }

  private syncTeamGoal(): void {
    syncTeamGoal(this.teamForm);
  }

  saveTeam(): void {
    return campaignAdmin.saveTeam(this.adminWorkflow);
  }

  editTeam(team: CampaignTeam): void {
    return campaignAdmin.editTeam(this.adminWorkflow, team);
  }

  toggleTeamForm(): void {
    return campaignAdmin.toggleTeamForm(this.adminWorkflow);
  }

  cancelTeamEdit(): void {
    return campaignAdmin.cancelTeamEdit(this.adminWorkflow);
  }

  async deleteTeam(team: CampaignTeam): Promise<void> {
    return campaignAdmin.deleteTeam(this.adminWorkflow, team);
  }

  openTeamHome(team: CampaignTeam): void {
    return campaignAdmin.openTeamHome(this.adminWorkflow, team);
  }

  private readonly downloadWorkflow: CampaignDownloadWorkflow = {
    organizationId: () => this.organizationId(),
    campaignId: () => this.campaignId(),
    session: () => this.sessions.session(),
    service: this.campaignService,
    assetDownloads: this.assetDownloads,
    cancelDownloads: this.cancelDownloads,
    downloadDestroyRef: this.downloadDestroyRef,
    downloadFallbackUrl: this.downloadFallbackUrl,
    downloadingAsset: this.downloadingAsset,
    downloadSnippet: this.downloadSnippet,
    started: (session, campaignId) => {
      this.downloadSession = session;
      this.downloadCampaign = campaignId;
    },
    clearCode: () => {
      this.downloadOutput.set('');
    },
    setCode: (code, kind) => {
      this.downloadOutput.set(code);
    },
    setStatus: (type, message) => this.setStatus(type, message),
  };

  downloadAsset(
    eventType: string,
    resultType: 'poster' | 'qrcode' | 'donate_button' | 'iframe',
  ): void {
    downloadCampaignAsset(this.downloadWorkflow, eventType, resultType);
  }

  handlePublishedAction(action: Record<string, unknown>): void {
    const actionType = stringValue(action['action_type']).replace(/[^a-z]/gi, '').toLowerCase();
    if (actionType.includes('poster')) {
      this.downloadAsset('campaign_poster', 'poster');
      return;
    }

    if (actionType === 'stopjourney') {
      if (this.supportContext) {
        void this.router.navigate([this.managementPath], {
          queryParams: { organization: this.organizationId() },
        });
      } else {
        void this.router.navigate([this.managementPath]);
      }
    }
  }

  async copyDownloadCode(): Promise<void> {
    const session = this.sessions.session();
    const campaignId = this.campaignId();
    const code = this.downloadOutput();
    await copyCodeSnippet({
      code,
      copying: this.copyingDownloadCode,
      current: () =>
        !this.downloadDestroyRef.destroyed &&
        session === this.sessions.session() &&
        campaignId === this.campaignId() &&
        code === this.downloadOutput(),
      status: (type, message) => this.setStatus(type, message),
    });
  }

  private loadCampaign(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    this.setStatus('info', 'Loading campaign...');
    this.campaignService.getCampaign(this.campaignId()).subscribe({
      next: (campaign) => {
        if (!campaign || campaignIdOf(campaign) !== this.campaignId()) {
          this.setStatus('error', 'Campaign was not found.');
          return;
        }
        this.applyCampaign(campaign);
        this.setStatus('info', '');
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load campaign.')),
    });
  }

  /** Donation Intake owns the saved checkout amounts, including AI-created campaigns. */
  private restoreGivingFromIntake(): void {
    const settings = this.savedGivingIntake;
    if (!settings || !this.campaignGivingLoaded || this.givingEdited) return;
    const frequencies = Array.isArray(settings['recurring_frequencies'])
      ? settings['recurring_frequencies'].map(value => String(value).toLowerCase().replace(/[-_]/g, ''))
      : [];
    const oneTime = frequencies.includes('onetime');
    const recurring = frequencies.some(value => value && value !== 'onetime');
    if (oneTime || recurring) {
      const model = oneTime && recurring ? 'both' : oneTime ? 'one_time' : 'recurring';
      if (this.generatedGivingModel !== model) {
        this.campaignForm.patchValue({ give_now: oneTime, recurring_donation: recurring });
      }
      this.generatedGivingModel = model;
    }
    const amounts = settings['predefined_amounts'];
    const intervalConfigurations = settings['interval_configurations'];
    if (Array.isArray(intervalConfigurations)) {
      const enabled = Array.isArray(settings['recurring_frequencies']) ? settings['recurring_frequencies'] : [];
      this.generatedDonationTiers = intervalConfigurations
        .filter(configuration => enabled.includes(configuration.interval))
        .flatMap(configuration => [...(configuration.amounts ?? [])]
          .sort((left, right) => left.display_order - right.display_order)
          .map((amount: Record<string, unknown>) => ({
            ...amount, amount: Number(amount['amount']), frequency: configuration.interval,
          })));
      return;
    }
    if (Array.isArray(amounts)) {
      // Use the same legacy frequency selection as the Donation Intake editor.
      const groups = Array.isArray(settings['recurring_frequencies'])
        ? settings['recurring_frequencies'] as string[]
        : this.givingModel === 'both' ? ['onetime', 'monthly']
          : [this.givingModel === 'recurring' ? 'monthly' : 'onetime'];
      this.generatedDonationTiers = groups.flatMap(frequency => legacyAmountsForInterval(settings, frequency)
        .filter((item: unknown) => item && typeof item === 'object' && Number((item as Record<string, unknown>)['amount']) > 0)
        .map((item: Record<string, unknown>) => ({ ...item, amount: Number(item['amount']), frequency })));
    }
  }

  private loadTabData(): void {
    this.loadUpdates();
    this.loadIntake();
    this.loadTeams();
  }

  private loadUpdates(): void {
    return campaignAdmin.loadUpdates(this.adminWorkflow);
  }

  private loadIntake(): void {
    loadIntakeSettings(this.intakeWorkflow);
  }

  private loadTeams(): void {
    return campaignAdmin.loadTeams(this.adminWorkflow);
  }

  private applyCampaign(campaign: Campaign): void {
    const state = (campaign.status_state || campaign.status || campaign.state || '')
      .trim()
      .toLowerCase();
    const closed = state === 'closed' || state === 'expired';
    const notOpen = [
      'new',
      'created',
      'draft',
      'pending',
      'scheduled',
      'inactive',
      'not_open',
      'not open',
    ].includes(state);
    const downloadScope =
      ' This applies to the poster, QR code, donation button, and donation-page iframe.';
    this.campaignDownloadNotice.set(
      closed
        ? 'This campaign is ' +
        state +
        '. You can download its materials, but donations are unavailable until the campaign is reopened.' +
        downloadScope
        : notOpen
          ? 'This campaign is not yet open. You can download its materials, but donations are unavailable until the campaign is opened.' +
          downloadScope
          : '',
    );
    const savedGivingModel = campaign.giving_model;
    const hasExplicitGivingModel = isGivingModel(savedGivingModel);
    const givingModelFromButtons = campaign.call_to_action_buttons ? modelFromCallToActionButtons(campaign.call_to_action_buttons) : null;
    this.generatedGivingModel = hasExplicitGivingModel ? savedGivingModel : givingModelFromButtons;
    this.generatedDonationTiers = campaign.donation_tiers ?? [];
    const buttons = campaign.call_to_action_buttons ?? defaultCallToActionButtons();
    this.campaignForm.patchValue({
      name: stringValue(campaign.name),
      tagline: stringValue(campaign.tagline),
      description: stringValue(campaign.description),
      has_target_timeframe: campaign.has_target_timeframe === true,
      start_date: inputDateValue(campaign.start_date),
      end_date: inputDateValue(campaign.end_date),
      has_target_goal: campaign.has_target_goal !== false,
      goal_amount: numberOrNull(campaign.goal_amount),
      image: '',
      image_uri: imageS3Uri(campaign),
      delete_image: false,
      show_details: campaign.show_details === true,
      show_campaign: campaign.show_campaign === true,
      social_media_sharing: campaign.social_media_sharing !== false,
      video_url: stringValue(campaign.video_url),
      give_now: this.givingModel !== 'recurring' && buttons.give_now !== false,
      recurring_donation: this.givingModel !== 'one_time' && buttons.recurring_donation !== false,
      pledge_future_donation: buttons.pledge_future_donation !== false,
      sponsor: buttons.sponsor !== false,
    });
    this.originalStartDate.set(inputDateValue(campaign.start_date));
    this.originalEndDate.set(inputDateValue(campaign.end_date));
    this.campaignGivingLoaded = true;
    this.restoreGivingFromIntake();
    this.imagePreview.set(stringValue(campaign.image_url));
    this.publicCampaignUrl.set(
      publicCampaignUrlFor(campaign, this.campaignId(), this.organizationId()),
    );
    this.syncConditionalValidators();
  }

  private applyAiRecommendation(response: Record<string, unknown>): void {
    const details = recordValue(
      response['recommended_values'] ??
      response['campaign_details'] ??
      response['campaign'] ??
      response,
    );
    if (!details) return;
    this.campaignForm.patchValue({
      name: stringValue(
        details['campaign_name'] ?? details['name'] ?? this.campaignForm.controls.name.value,
      ),
      tagline: stringValue(details['tagline'] ?? this.campaignForm.controls.tagline.value),
      description: stringValue(
        details['description'] ?? this.campaignForm.controls.description.value,
      ),
      goal_amount:
        numberOrNull(details['goal_amount']) ?? this.campaignForm.controls.goal_amount.value,
    });
    this.generatedGivingModel = stringValue(details['giving_model']) || null;
    this.recommendedGivingModel = ({ one_time: 'One-time', recurring: 'Recurring', both: 'Both' } as Record<string, string>)[this.generatedGivingModel || ''] || '';
    if (this.recommendedGivingModel) this.selectGivingModel(this.generatedGivingModel as GivingModel);
    this.generatedDonationTiers = Array.isArray(details['donation_tiers'])
      ? details['donation_tiers']
      : [];
    if (details['end_date'])
      this.campaignForm.controls.end_date.setValue(inputDateValue(String(details['end_date'])));
    this.applyRecommendationImage(response);
    this.undoGuidedRecommendationChanges = this.captureGuidedCampaignState();
  }

  private applyRecommendationImage(response: Record<string, unknown>): void {
    const images = response['images'];
    const image = Array.isArray(images) ? recordValue(images[0]) : undefined;
    if (image && stringValue(image['image_url']).trim()) {
      this.campaignForm.patchValue({
        image: '',
        image_uri: imageS3Uri(image),
      });
      this.imagePreview.set(stringValue(image['image_url']).trim());
    }
  }

  private handleSaveSuccess(response: Record<string, unknown>, publish: boolean): void {
    const wasEditing = this.isEditMode();
    const guidedCreation = !wasEditing && !this.expertModeToggle();
    const campaignId = stringValue(
      response['campaign_id'] || response['qrcode_id'] || response['id'] || this.campaignId(),
    );
    if (response['success'] === false || response['errorMessage'] || !campaignId) {
      this.setStatus(
        'error',
        stringValue(response['errorMessage'] || response['message']) ||
        'The server did not confirm the saved campaign. Please reload before retrying.',
      );
      return;
    }
    if (this.supportContext?.creationChannel) {
      this.setStatus('success', 'Campaign created successfully.');
      void this.router.navigate([this.managementPath], { queryParams: { organization: this.organizationId() } });
      return;
    }
    if (wasEditing) {
      this.setStatus('success', 'Campaign updated successfully.');
      void this.router.navigate([this.managementPath]);
      return;
    }
    const campaignUrl = channelShareLink(response) || stringValue(response['campaign_url']);
    if (campaignId && !this.campaignId()) this.campaignId.set(campaignId);
    if (campaignUrl) this.publicCampaignUrl.set(campaignUrl);
    else if (campaignId)
      this.publicCampaignUrl.set(
        `${appEnvironment.campaignSiteUrl}/campaign?qrcode_id=${encodeURIComponent(campaignId)}&organizationid=${encodeURIComponent(this.organizationId())}`,
      );
    if (publish || guidedCreation) {
      this.guidedSavedOnly.set(!publish);
      if (!channelShareLink(response)) {
        this.campaignService.getCampaignInfo(campaignId)
          .pipe(takeUntilDestroyed(this.downloadDestroyRef)).subscribe({
            next: info => {
              const shortLink = channelShareLink(info, info['campaign']);
              if (shortLink && this.campaignId() === campaignId) this.publicCampaignUrl.set(shortLink);
            },
            error: () => { /* Keep the working full URL when saved assets are unavailable. */ },
          });
      }
      this.campaignPublished.set(true);
      this.currentCampaignStep.set(3);
      this.setStatus(
        'success',
        wasEditing ? 'Campaign updated successfully.' : publish ? 'Campaign published successfully.' : 'Campaign saved without web availability.',
      );
      return;
    }
    this.setStatus('success', 'Campaign saved successfully.');
    void this.router.navigate([this.managementPath]);
  }

  private toCampaignDetails(publish: boolean): CampaignDetails {
    const value = this.campaignForm.getRawValue();
    const image = channelImageRequest(
      {
        localImage: value.image,
        generatedImage: value.image_uri,
        deleted: Boolean(value.delete_image),
      },
      'image',
    );
    return {
      ...(!this.isEditMode() ? { creation_source: this.contentRecommendationId ? 'ai_guided' as const : 'expert' as const, source_recommendation_id: this.contentRecommendationId || undefined } : {}),
      campaign_ai_input: stringValue(value.campaign_ai_input),
      name: stringValue(value.name).trim(),
      tagline: stringValue(value.tagline).trim(),
      description: stringValue(value.description).trim(),
      start_date: value.has_target_timeframe ? formatForApi(value.start_date) : null,
      end_date: value.has_target_timeframe ? formatForApi(value.end_date) : null,
      goal_amount: value.has_target_goal ? Number(value.goal_amount ?? 0) : 0,
      image: image.image ?? '',
      image_uri: image.image_uri ?? '',
      delete_image: Boolean(value.delete_image),
      has_target_timeframe: Boolean(value.has_target_timeframe),
      has_target_goal: Boolean(value.has_target_goal),
      show_details: Boolean(value.show_details),
      show_campaign: this.isEditMode() ? Boolean(value.show_campaign) : this.expertModeToggle() ? publish || Boolean(value.show_campaign) : publish,
      social_media_sharing: Boolean(value.social_media_sharing),
      video_url: stringValue(value.video_url),
      call_to_action_buttons: {
        give_now: this.givingModel !== 'recurring' && Boolean(value.give_now),
        recurring_donation: this.givingModel !== 'one_time' && Boolean(value.recurring_donation),
        pledge_future_donation: this.showPledge && Boolean(value.pledge_future_donation),
        sponsor: Boolean(value.sponsor),
      },
      recommendation_id: this.imageRevision === this.imageRecommendationRevision ? this.imageRecommendationId || undefined : undefined,
      giving_model: this.generatedGivingModel,
      donation_tiers: this.activeDonationTiers(),
    };
  }

  private donationAmount(amount = 1, description = '') {
    return createDonationAmount(this.fb, amount, description);
  }

  addDonationAmount(): void {
    this.intakeForm.controls.predefinedAmounts.push(this.donationAmount());
  }

  removeDonationAmount(index: number): void {
    this.intakeForm.controls.predefinedAmounts.removeAt(index);
  }

  private patchIntakeSettings(settings: Record<string, unknown>): void {
    patchIntakeSettings(this.intakeWorkflow, settings);
  }

  private intakePayload(): Record<string, unknown> {
    return intakePayload(this.intakeForm, this.intakeBankAccount(), 'campaign');
  }

  private syncConditionalValidators(): void {
    const goalAmount = this.campaignForm.controls.goal_amount;
    const startDate = this.campaignForm.controls.start_date;
    const endDate = this.campaignForm.controls.end_date;
    goalAmount.setValidators(
      this.campaignForm.controls.has_target_goal.value
        ? [Validators.required, positiveNumberValidator]
        : [],
    );
    startDate.setValidators(
      this.campaignForm.controls.has_target_timeframe.value ? [Validators.required, notBeforeOrganizationTodayValidator(() => this.campaignTimeZone(), () => this.originalStartDate())] : [],
    );
    endDate.setValidators(
      this.campaignForm.controls.has_target_timeframe.value ? [Validators.required, notBeforeOrganizationTodayValidator(() => this.campaignTimeZone(), () => this.originalEndDate()), notBeforeStartDateValidator(() => this.campaignForm.controls.start_date.value),] : [],
    );
    goalAmount.updateValueAndValidity({ emitEvent: false });
    startDate.updateValueAndValidity({ emitEvent: false });
    endDate.updateValueAndValidity({ emitEvent: false });
  }

  private setCampaignTimeZone(timeZone: string): void {
    const validTimeZone = timeZone.trim();
    if (organizationCalendarDate(validTimeZone)) {
      this.campaignTimeZone.set(validTimeZone);
      this.campaignTimeZoneStatus.set('ready');
    } else {
      this.campaignTimeZone.set('');
      this.campaignTimeZoneStatus.set('missing');
    }
    this.syncConditionalValidators();
  }

  private setStatus(type: 'success' | 'info' | 'error', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

function requiredTrimmedValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === undefined || value === '') return { required: true };
  return typeof value === 'string' && value.trim().length === 0
    ? { required: true, whitespace: true }
    : null;
}

function positiveNumberValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === undefined || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? null : { positiveNumber: true };
}

export function organizationCalendarDate(timeZone: string, now: Date = new Date(),): Date | null {
  if (!timeZone.trim() || Number.isNaN(now.getTime())) return null;

  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    }).formatToParts(now);
    const part = (type: Intl.DateTimeFormatPartTypes) =>
      Number(parts.find((value) => value.type === type)?.value);
    const year = part('year');
    const month = part('month');
    const day = part('day');
    if (!year || !month || !day) return null;
    return new Date(year, month - 1, day);
  } catch {
    return null;
  }
}

export function localCalendarToday(now: Date = new Date()): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function notBeforeStartDateValidator(startDate: () => Date | null,): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: unknown = control.value;
    const start = startDate();
    if (
      !(value instanceof Date) ||
      Number.isNaN(value.getTime()) ||
      !(start instanceof Date) ||
      Number.isNaN(start.getTime())
    ) {
      return null;
    }
    const endDay = Date.UTC(value.getFullYear(), value.getMonth(), value.getDate());
    const startDay = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
    return endDay < startDay ? { endBeforeStartDate: true } : null;
  };
}

export function notBeforeOrganizationTodayValidator(timeZone: () => string, originalDate?: () => Date | null,): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: unknown = control.value;
    if (value === null || value === undefined || value === '') return null;
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      return { invalidCampaignDate: true };
    }

    const today = organizationCalendarDate(timeZone());
    if (!today) return { organizationTimeZoneRequired: true };

    const selectedDay = Date.UTC(value.getFullYear(), value.getMonth(), value.getDate());
    const todayValue = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    const original = originalDate?.();
    const isOriginal = !!original && Date.UTC(original.getFullYear(), original.getMonth(), original.getDate()) === selectedDay;
    return selectedDay < todayValue && !isOriginal ? { pastCampaignDate: true } : null;
  };
}

function defaultCallToActionButtons() {
  return {
    give_now: true,
    recurring_donation: true,
    pledge_future_donation: true,
    sponsor: true,
  };
}

function modelFromCallToActionButtons(buttons: CampaignCallToActionButtons): GivingModel | null {
  if (buttons.give_now === true && buttons.recurring_donation === true) return 'both';
  if (buttons.give_now === true && buttons.recurring_donation === false) return 'one_time';
  if (buttons.give_now === false && buttons.recurring_donation === true) return 'recurring';
  return null;
}

function isGivingModel(value: string | null | undefined): value is GivingModel {
  return value === 'one_time' || value === 'recurring' || value === 'both';
}

function isCampaignTabId(value: unknown): value is CampaignTabId {
  return (
    value === 'information' ||
    value === 'updates' ||
    value === 'intake' ||
    value === 'outside' ||
    value === 'teams' ||
    value === 'downloads'
  );
}

function campaignIdOf(campaign: Campaign): string {
  return stringValue(
    [campaign.qrcode_id, campaign.campaign_id, campaign.id].find((value) => value?.trim()),
  ).trim();
}

function publicCampaignUrlFor(
  campaign: Campaign,
  campaignId: string,
  organizationId: string,
): string {
  const existing = channelShareLink(campaign) || stringValue(campaign.campaign_url ?? campaign.url);
  return (
    existing ||
    (campaignId
      ? `${appEnvironment.campaignSiteUrl}/campaign?qrcode_id=${encodeURIComponent(campaignId)}&organizationid=${encodeURIComponent(organizationId)}`
      : '')
  );
}

function formatForApi(value: unknown): string | null {
  if (!value) return null;
  const date = inputDateValue(value);
  if (!date) return null;
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

function inputDateValue(value: unknown): Date | null {
  if (!parseDate(value)) return null;
  const parts = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value));
  const date = parts
    ? new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
    : new Date(String(value));
  if (Number.isNaN(date.getTime()) || date.getFullYear() < 1900) return null;
  return date;
}

function formatDisplayDate(value: unknown): string {
  if (!value) return '-';
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) || date.getFullYear() < 1900
    ? '-'
    : new Intl.DateTimeFormat('en-US').format(date);
}

function numberOrNull(value: unknown): number | null {
  const parsed = Number(value ?? NaN);
  return Number.isFinite(parsed) ? parsed : null;
}

function arrayFromResponse<T>(response: unknown, key: string): T[] {
  if (Array.isArray(response)) return response as T[];
  const record = recordValue(response);
  const keyed = record?.[key];
  if (Array.isArray(keyed)) return keyed as T[];
  const data = record?.['data'];
  if (Array.isArray(data)) return data as T[];
  const dataset = record?.['data_set'];
  return Array.isArray(dataset) ? (dataset as T[]) : [];
}

function filterRows<T>(rows: readonly T[], search: string): readonly T[] {
  const needle = search.trim().toLowerCase();
  if (!needle) return rows;
  return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(needle));
}

function toCampaignTeamRow(team: CampaignTeam): CampaignTeam {
  return {
    ...team,
    create_date_str: team.create_date_str || formatDisplayDate(team.create_date),
  };
}

function sortByCreateDateDescending(left: CampaignTeam, right: CampaignTeam): number {
  return new Date(right.create_date ?? 0).getTime() - new Date(left.create_date ?? 0).getTime();
}

function errorMessage(error: unknown, fallback: string): string {
  const record = recordValue(error);
  if (record && typeof record['message'] === 'string' && record['message'])
    return record['message'];
  const nested = recordValue(record?.['error']);
  if (nested && typeof nested['message'] === 'string' && nested['message'])
    return nested['message'];
  return fallback;
}
