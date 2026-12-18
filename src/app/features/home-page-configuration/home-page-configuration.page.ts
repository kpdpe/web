import { organizationDisplayZone } from '../../shared/ui/organization-display-zone';
import { organizationDateTime } from '../../shared/ui/organization-date';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { recordValueOrUndefined as recordValue } from '../../shared/forms/value-conversion';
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
  CodeSnippetDialogComponent,
  DownloadSnippet,
} from '../../shared/downloads/code-snippet-dialog.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { arrayFromApi } from '../../core/api/api-response';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass } from '@angular/common';
import { Component, DestroyRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  ButtonModule,
  RadioButtonModule,
  SwitchModule,
  CheckBoxModule,
} from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, MultiSelectAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AccordionModule, TabModule } from '@syncfusion/ej2-angular-navigations';
import { Subject, finalize, forkJoin, takeUntil } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { SafeResourceUrlPipe } from '../../shared/pipes/safe-resource-url.pipe';
import {
  BulletinImage,
  BulletinVideo,
  CampaignTeam,
  CampaignUpdate,
  CommunityRow,
  HomePageConfigurationService,
  OrganizationProfile,
  OrganizationProfileUpdate,
} from './home-page-configuration.service';

type HomeTabId =
  | 'organization'
  | 'intake'
  | 'updates'
  | 'videos'
  | 'images'
  | 'downloads'
  | 'outside'
  | 'teams'
  | 'community';

interface HomeTab {
  readonly id: HomeTabId;
  readonly label: string;
  readonly icon: string;
}

interface HomeNavigationSection {
  readonly heading: string;
  readonly items: readonly HomeNavigationItem[];
}

type HomeNavigationItem = HomeTab | HomeNavigationGroup;

interface HomeNavigationGroup {
  readonly label: string;
  readonly icon: string;
  readonly children: readonly HomeTab[];
}

interface CommunityGridRow {
  readonly account_id: string;
  readonly community_id: string;
  readonly name: string;
  readonly organization: string;
  readonly ein: string;
  readonly description: string;
}

interface HeroTitle {
  readonly strong: string;
  readonly light: string;
}

@Component({
  selector: 'app-home-page-configuration',
  imports: [CampaignSupportBannerComponent,
    DownloadFallbackComponent,
    DownloadsComponent,
    TeamsComponent,
    OutsideContributionComponent,
    CampaignUpdatesComponent,
    IntakeEditorComponent,
    ModuleGuideComponent,
    CodeSnippetDialogComponent,
    TabModule,
    AccountWorkspaceHeaderComponent,
    CheckBoxModule,
    FilePickerComponent,
    AccordionModule,
    ButtonModule,
    DropDownListModule,
    GridModule,
    MultiSelectAllModule,
    NgClass,
    NumericTextBoxModule,
    RadioButtonModule,
    ReactiveFormsModule,
    RouterLink,
    SafeResourceUrlPipe,
    SwitchModule,
    TextBoxModule,
  ],
  templateUrl: './home-page-configuration.page.html',
  styleUrl: './home-page-configuration.page.css',
  providers: [PageService, SortService],
})
export class HomePageConfigurationPage {
  readonly downloadFallbackUrl = signal('');

  readonly downloadSnippet = signal<DownloadSnippet | null>(null);
  readonly compareGridDates = compareGridDates;
  private readonly fb = inject(FormBuilder);
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly managementPath = this.supportContext ? '/operations/campaigns/all' : '/campaign';
  private readonly sessions = inject(AuthSessionService);
  private readonly homePage = inject(HomePageConfigurationService);
  private readonly downloadRoute = inject(ActivatedRoute, { optional: true });
  private readonly assetDownloads = inject(AssetDownloadService);
  private readonly downloadDestroyRef = inject(DestroyRef);
  private readonly cancelDownloads = new Subject<void>();
  private downloadSession = this.sessions.session();
  private downloadCampaign = '';
  readonly downloadingAsset = signal(false);

  readonly tabs: readonly HomeTab[] = [
    {
      id: 'organization',
      label: 'Organization Profile',
      icon: '/assets/home-page-configuration/dashboard.png',
    },
    {
      id: 'updates',
      label: 'Organization Updates',
      icon: '/assets/home-page-configuration/event-sideimage.png',
    },
    {
      id: 'intake',
      label: 'Donation Intake',
      icon: PLATFORM_ICONS.donationIntake,
    },
    {
      id: 'outside',
      label: 'Record Offline Donations',
      icon: '/assets/home-page-configuration/add-outsider-contributor.png',
    },
    {
      id: 'teams',
      label: 'Team Fundraising',
      icon: PLATFORM_ICONS.teamFundraising,
    },
    {
      id: 'community',
      label: 'Community',
      icon: '/assets/home-page-configuration/audience.png',
    },
    {
      id: 'videos',
      label: 'Stories & Highlights',
      icon: '/assets/home-page-configuration/videos-media.png',
    },
    {
      id: 'images',
      label: 'Community in Action',
      icon: '/assets/home-page-configuration/images.png',
    },
    { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
  ];
  readonly navigationSections: readonly HomeNavigationSection[] = [
    {
      heading: 'Nonprofit',
      items: [this.tabById('organization'), this.tabById('updates')],
    },
    {
      heading: 'Fundraising',
      items: [this.tabById('intake'), this.tabById('outside'), this.tabById('teams')],
    },
    {
      heading: 'Community',
      items: [this.tabById('community')],
    },
    {
      heading: 'Resources',
      items: [
        {
          label: 'Bulletin',
          icon: '/assets/home-page-configuration/videos-media.png',
          children: [this.tabById('videos'), this.tabById('images')],
        },
        this.tabById('downloads'),
      ],
    },
  ];

  readonly activeTab = signal<HomeTabId>('organization');
  readonly expandedNavigationGroups = signal<readonly string[]>(['Bulletin']);
  readonly session = computed(() => this.sessions.session());
  readonly isSaving = signal(false);
  readonly statusMessage = signal('');
  readonly statusKind = signal<'success' | 'error' | 'info'>('info');
  readonly imagePreview = signal('');
  readonly logoPreview = signal('');
  readonly updates = signal<readonly CampaignUpdate[]>([]);
  readonly bulletinImages = signal<readonly BulletinImage[]>([]);
  readonly videos = signal<readonly BulletinVideo[]>([]);
  readonly teams = signal<readonly CampaignTeam[]>([]);
  readonly communityLoading = signal(false);
  readonly communityError = signal('');
  private communityLoadVersion = 0;
  readonly communityRows = signal<readonly CommunityGridRow[]>([]);
  readonly joinedCommunityIds = signal<readonly string[]>([]);
  readonly selectedCommunityIds = signal<readonly string[]>([]);
  readonly showUpdateForm = signal(false);
  readonly showVideoForm = signal(false);
  readonly showTeamForm = signal(false);
  readonly bulletinImagePreview = signal('');
  readonly downloadButtonHtml = signal('');
  readonly copyingDownloadCode = signal(false);
  readonly downloadIframeHtml = signal('');
  readonly editingUpdateId = signal('');
  readonly editingTeamId = signal('');
  readonly teamLoading = signal(false);
  readonly teamLoadFailed = signal(false);

  readonly teamEditorTab = signal(0);
  readonly updateSearch = signal('');
  readonly teamSearch = signal('');
  readonly communitySearch = signal('');

  readonly qrcodeId = signal('');
  private readonly uploadedImage = signal('');
  private readonly uploadedLogo = signal('');
  private readonly deleteImage = signal(false);
  private readonly deleteLogo = signal(false);
  private readonly uploadedBulletinImage = signal('');
  private readonly editingVideoId = signal('');

  readonly recurringFrequencies = [
    { name: 'One-Time', value: 'onetime' },
    { name: 'Daily', value: 'daily' },
    { name: 'Weekly', value: 'weekly' },
    { name: 'Bi-Weekly', value: 'bi-weekly' },
    { name: '1st and 16th', value: '1st and 16th' },
    { name: 'Monthly', value: 'monthly' },
    { name: 'Quarterly', value: 'quarterly' },
    { name: 'Annually', value: 'annually' },
  ];
  readonly recommendedFrequencies = [
    { name: 'Not Selected', value: '' },
    ...this.recurringFrequencies,
  ];
  readonly recurringFrequencyFields = { text: 'name', value: 'value' };
  readonly selectFields = { text: 'label', value: 'value' };
  readonly gridPageSettings = { pageSize: 8 };
  readonly communityPageSettings = {
    pageSize: 20,
    pageSizes: [20, 50, 100, 200],
    pageCount: 1,
  };
  readonly updatesPageSettings = {
    pageSize: 20,
    pageSizes: [20, 50, 100],
    pageCount: 1,
  };
  readonly outsideContributionSources = [
    { label: 'Grant', value: 'OC1' },
    { label: 'Individual', value: 'OC2' },
    { label: 'Nonprofit Religious', value: 'OC3' },
    { label: 'Nonprofit', value: 'OC4' },
    { label: 'Organization', value: 'OC5' },
  ];

  readonly activeTabTitle = computed(
    () => this.tabs.find((tab) => tab.id === this.activeTab())?.label ?? 'Home Page',
  );
  readonly heroTitle = computed<HeroTitle>(() => {
    switch (this.activeTab()) {
      case 'intake':
        return { strong: 'Donation', light: 'Intake' };
      case 'outside':
        return { strong: 'Record Offline', light: 'Donations' };
      case 'videos':
        return { strong: 'Stories & Highlights', light: '' };
      case 'images':
        return { strong: 'Community in Action', light: '' };
      case 'downloads':
        return { strong: 'Downloads', light: '' };
      case 'updates':
        return { strong: 'Organization', light: 'Updates' };
      case 'community':
        return { strong: 'Community', light: '' };
      case 'teams':
        return { strong: 'Team', light: 'Fundraising' };
      case 'organization':
      default:
        return { strong: 'Organization', light: 'Profile' };
    }
  });
  readonly breadcrumbTitle = computed(() => {
    if (this.activeTab() === 'organization') {
      return 'Organization Profile';
    }

    return this.activeTabTitle();
  });
  readonly filteredUpdates = computed(() => {
    const search = this.updateSearch().trim().toLowerCase();
    if (!search) {
      return this.updates();
    }

    return this.updates().filter((update) => {
      const haystack =
        `${update.name ?? ''} ${update.description ?? ''} ${this.formatDate(update.create_date)}`.toLowerCase();
      return haystack.includes(search);
    });
  });
  readonly filteredTeams = computed(() => {
    const search = this.teamSearch().trim().toLowerCase();
    if (!search) {
      return this.teams();
    }

    return this.teams().filter((team) => {
      const haystack =
        `${team.name ?? ''} ${team.campaign_name ?? ''} ${team.captain_name ?? ''} ${team.captain_email ?? ''}`.toLowerCase();
      return haystack.includes(search);
    });
  });
  readonly filteredCommunityRows = computed(() => {
    const search = this.communitySearch().trim().toLowerCase();
    if (!search) {
      return this.communityRows();
    }

    return this.communityRows().filter((community) => {
      const haystack =
        `${community.name} ${community.organization} ${community.ein} ${community.description}`.toLowerCase();
      return haystack.includes(search);
    });
  });

  readonly form = this.fb.group({
    displayName: [''],
    tagLine: [''],
    videoUrl: [''],
    description: ['', Validators.required],
    callToActionButtons: this.fb.group({
      giveNow: [true],
      recurringDonation: [true],
      pledgeFutureDonation: [true],
      sponsor: [true],
    }),
  });

  readonly sharedUpdateDate = (value: string | undefined) => this.formatDate(value);
  readonly updateForm = createUpdateForm(this.fb);

  readonly intakePreviewRevision = signal(0);
  readonly intakeLoaded = signal(false);
  readonly intakeBankAccount = signal<IntakeBankAccount | null>(null);
  readonly intakeForm = createIntakeForm(this.fb, 'home');

  readonly contributionForm = createContributionForm(this.fb);

  readonly videoForm = this.fb.group({
    videoUrl: ['', Validators.required],
    name: ['', Validators.required],
    description: ['', Validators.required],
  });

  readonly teamForm = createTeamForm(this.fb);

  private tabById(id: HomeTabId): HomeTab {
    const tab = this.tabs.find((item) => item.id === id);
    if (!tab) {
      throw new Error(`Unknown home page configuration tab: ${id}`);
    }

    return tab;
  }

  constructor() {
    this.syncTeamGoal();
    this.teamForm.controls.has_target_goal.valueChanges
      .pipe(takeUntilDestroyed(this.downloadDestroyRef))
      .subscribe(() => this.syncTeamGoal());
    effect(() => {
      const session = this.sessions.session();
      this.downloadFallbackUrl.set('');
      const campaign = this.qrcodeId();
      if (session !== this.downloadSession || campaign !== this.downloadCampaign) {
        this.downloadSession = session;
        this.downloadCampaign = campaign;
        untracked(() => {
          this.cancelDownloads.next();
          this.downloadButtonHtml.set('');
          this.downloadSnippet.set(null);
          this.downloadIframeHtml.set('');
        });
      }
    });
    if (
      !this.supportContext && this.sessions.session()?.accountType.toLowerCase() === 'organization' &&
      localStorage.getItem('communityId')?.trim()
    ) {
      this.activeTab.set('community');
      // Consume only the navigation hint; membership still requires the user's action.
      localStorage.removeItem('communityId');
    } else if (this.downloadRoute?.snapshot.queryParamMap.get('tab') === 'downloads') {
      this.activeTab.set('downloads');
    }
    this.load();
  }

  save(): void {
    if (this.isSaving()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'Organization id is missing. Please sign in again.');
      return;
    }

    this.isSaving.set(true);
    this.setStatus('info', 'Saving changes...');

    this.homePage
      .updateProfile(organizationId, this.toProfileUpdate())
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: () => {
          this.setStatus('success', 'Saved.');
          this.uploadedImage.set('');
          this.uploadedLogo.set('');
          this.deleteImage.set(false);
          this.deleteLogo.set(false);
          this.loadProfile(organizationId, false);
        },
        error: () => this.setStatus('error', 'Unable to save changes.'),
      });
  }

  selectTab(tabId: HomeTabId): void {
    this.activeTab.set(tabId);
    if (tabId === 'videos' || tabId === 'images') {
      this.expandNavigationGroup('Bulletin');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    if (tabId === 'updates') {
      this.loadUpdates();
    } else if (tabId === 'intake') {
      this.loadIntake();
    } else if (tabId === 'videos') {
      this.loadVideos();
    } else if (tabId === 'images') {
      this.loadBulletinImages();
    } else if (tabId === 'downloads') {
      this.loadDownloads();
    } else if (tabId === 'teams') {
      this.loadTeams();
    } else if (tabId === 'community') {
      this.loadCommunities();
    }
  }

  isTab(item: HomeNavigationItem): item is HomeTab {
    return 'id' in item;
  }

  isGroupExpanded(item: HomeNavigationItem): boolean {
    if (this.isTab(item)) {
      return false;
    }

    return (
      this.expandedNavigationGroups().includes(item.label) ||
      item.children.some((child) => child.id === this.activeTab())
    );
  }

  toggleNavigationGroup(item: HomeNavigationItem): void {
    if (this.isTab(item)) {
      return;
    }

    const expanded = new Set(this.expandedNavigationGroups());

    if (expanded.has(item.label)) {
      expanded.delete(item.label);
    } else {
      expanded.add(item.label);
    }

    this.expandedNavigationGroups.set([...expanded]);
  }

  groupChildren(item: HomeNavigationItem): readonly HomeTab[] {
    return this.isTab(item) ? [] : item.children;
  }

  private expandNavigationGroup(label: string): void {
    if (this.expandedNavigationGroups().includes(label)) {
      return;
    }

    this.expandedNavigationGroups.set([...this.expandedNavigationGroups(), label]);
  }

  private readonly adminWorkflow: campaignAdmin.CampaignAdminWorkflow = {
    context: 'home',
    campaignId: () => this.qrcodeId(),
    sessions: this.sessions,
    organizationId: () => this.organizationId(),
    saving: this.isSaving,
    service: this.homePage,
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
    formatTeam: (team: CampaignTeam) => toCampaignTeamRow(team, this.displayZone()),
    compareTeams: sortByCreateDateDescending,
    normalizeUpdates: (response) => {
      const rows = arrayFromApi<CampaignUpdate>(response, 'updates');
      return rows.map((item) => {
        const rawId =
          item.update_id ??
          item.id ??
          (item as Record<string, unknown>)['_id'] ??
          (item as Record<string, unknown>)['campaign_update_id'];
        const idStr = rawId ? String(rawId).trim() : '';
        return {
          ...item,
          update_id: idStr || item.update_id,
          id: idStr || item.id,
        };
      });
    },
    normalizeTeams: (response) => (Array.isArray(response) ? response : []),
    selectedUpdateId: () => '',
  };

  saveUpdate(): void {
    return campaignAdmin.saveUpdate(this.adminWorkflow);
  }

  toggleUpdateForm(): void {
    toggleUpdateEditor(this);
  }

  editUpdate(update: CampaignUpdate): void {
    return campaignAdmin.editUpdate(this.adminWorkflow, update);
  }

  onUpdateSearch(event: Event): void {
    this.updateSearch.set((event.target as HTMLInputElement).value);
  }

  onTeamSearch(event: Event): void {
    this.teamSearch.set((event.target as HTMLInputElement).value);
  }

  onCommunitySearch(event: Event): void {
    this.communitySearch.set((event.target as HTMLInputElement).value);
  }

  async deleteUpdate(update: CampaignUpdate): Promise<void> {
    return campaignAdmin.deleteUpdate(this.adminWorkflow, update);
  }

  private readonly intakeWorkflow: IntakeWorkflow = {
    context: 'home',
    form: this.intakeForm,
    builder: this.fb,
    loaded: this.intakeLoaded,
    saving: this.isSaving,
    bankAccount: this.intakeBankAccount,
    previewRevision: this.intakePreviewRevision,
    campaignId: () => this.qrcodeId(),
    identity: () => this.sessions.session(),
    status: (type, message) => this.setStatus(type, message),
    loadVersion: 0,
    load: (id) => this.homePage.getIntakeSettings(id),
    save: (id, settings) => this.homePage.updateIntakeSettings(id, settings),
    reset: (id) => this.homePage.resetIntakeSettings(id),
    normalize: normalizeIntakeSettings,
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

  startNewVideo(): void {
    this.editingVideoId.set('');
    this.videoForm.reset({ videoUrl: '', name: '', description: '' });
    this.showVideoForm.set(true);
  }

  editVideo(video: BulletinVideo): void {
    this.editingVideoId.set(video.video_link_id ?? '');
    this.videoForm.patchValue({
      videoUrl: video.video_url ?? '',
      name: video.name ?? '',
      description: video.description ?? '',
    });
    this.showVideoForm.set(true);
  }

  saveVideo(): void {
    if (this.isSaving()) return;
    const organizationId = this.organizationId();
    if (!organizationId || this.videoForm.invalid) {
      this.videoForm.markAllAsTouched();
      return;
    }

    const value = this.videoForm.getRawValue();
    const request = {
      video_url: value.videoUrl,
      name: value.name,
      description: value.description,
      type: 'bulletin',
      video_link_id: this.editingVideoId(),
    };
    const save$ = this.editingVideoId()
      ? this.homePage.updateBulletinVideo(organizationId, this.editingVideoId(), request)
      : this.homePage.uploadBulletinVideo(organizationId, request);

    this.isSaving.set(true);
    save$.pipe(finalize(() => this.isSaving.set(false))).subscribe({
      next: () => {
        this.setStatus('success', 'Video details saved successfully.');
        this.showVideoForm.set(false);
        this.loadVideos();
      },
      error: () => this.setStatus('error', 'Unable to save Stories & Highlights video.'),
    });
  }

  async deleteVideo(video: BulletinVideo): Promise<void> {
    const organizationId = this.organizationId();
    const videoId = video.video_link_id ?? '';
    if (
      !organizationId ||
      !videoId ||
      !(await confirmAction('Delete this Stories & Highlights video?'))
    ) {
      return;
    }

    this.homePage.deleteBulletinVideo(organizationId, videoId).subscribe({
      next: () => {
        this.setStatus('success', 'Video deleted successfully.');
        this.loadVideos();
      },
      error: () => this.setStatus('error', 'Unable to delete Stories & Highlights video.'),
    });
  }

  selectBulletinImage(file: File): void {
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? '');
      this.bulletinImagePreview.set(dataUrl);
      this.uploadedBulletinImage.set(dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl);
    };
    reader.readAsDataURL(file);
  }

  uploadBulletinImage(): void {
    if (this.isSaving()) return;
    const organizationId = this.organizationId();
    if (!organizationId || !this.uploadedBulletinImage()) {
      return;
    }

    this.isSaving.set(true);
    this.homePage
      .uploadBulletinImage(organizationId, {
        account_id: this.sessions.session()?.accountId ?? organizationId,
        image: this.uploadedBulletinImage(),
        image_stream: null,
        type: 'bulletin',
      })
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: () => {
          this.setStatus('success', 'Image uploaded successfully.');
          this.clearBulletinImage();
          this.loadBulletinImages();
        },
        error: () => this.setStatus('error', 'Unable to upload Community in Action image.'),
      });
  }

  clearBulletinImage(): void {
    this.bulletinImagePreview.set('');
    this.uploadedBulletinImage.set('');
  }

  async deleteBulletinImage(image: BulletinImage): Promise<void> {
    const organizationId = this.organizationId();
    const imageId = image.ImageID ?? '';
    if (
      !organizationId ||
      !imageId ||
      !(await confirmAction('Delete this Community in Action image?'))
    ) {
      return;
    }

    this.homePage.deleteBulletinImage(organizationId, imageId).subscribe({
      next: () => {
        this.setStatus('success', 'Image deleted successfully.');
        this.loadBulletinImages();
      },
      error: () => this.setStatus('error', 'Unable to delete Community in Action image.'),
    });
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

  openTeamHome(team: CampaignTeam): void {
    return campaignAdmin.openTeamHome(this.adminWorkflow, team);
  }

  async deleteTeam(team: CampaignTeam): Promise<void> {
    return campaignAdmin.deleteTeam(this.adminWorkflow, team);
  }

  toggleCommunitySelection(community: CommunityGridRow, checked: boolean): void {
    if (this.communityLoading() || this.communityError() || this.isSaving() || this.isCommunityJoined(community)) return;
    const communityId = community.community_id;
    if (!communityId) {
      return;
    }

    const selected = new Set(this.selectedCommunityIds());
    if (checked) {
      selected.add(communityId);
    } else {
      selected.delete(communityId);
    }
    this.selectedCommunityIds.set([...selected]);
  }

  isCommunitySelected(community: CommunityGridRow): boolean {
    return this.selectedCommunityIds().includes(community.community_id);
  }

  isCommunityJoined(community: CommunityGridRow): boolean {
    return this.joinedCommunityIds().includes(community.community_id);
  }

  joinSelectedCommunities(): void {
    if (this.isSaving() || this.communityLoading() || this.communityError()) return;
    const organizationId = this.organizationId();
    const availableIds = new Set(this.communityRows()
      .filter(row => !this.isCommunityJoined(row)).map(row => row.community_id));
    const communityIds = this.selectedCommunityIds().filter(id => availableIds.has(id));
    if (!organizationId || communityIds.length === 0) {
      return;
    }

    this.isSaving.set(true);
    this.homePage
      .joinCommunityRequestForCommunity(organizationId, {
        community_ids: communityIds,
      })
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: () => {
          this.setStatus('success', 'Community join request sent.');
          this.selectedCommunityIds.set([]);
          this.loadCommunities();
        },
        error: () => this.setStatus('error', 'Unable to send community join request.'),
      });
  }

  async optOutCommunity(community: CommunityGridRow): Promise<void> {
    if (this.isSaving() || this.communityLoading() || this.communityError()) return;
    const memberOrganizationId = this.organizationId();
    const ownerOrganizationId = community.account_id;
    const communityId = community.community_id;
    if (
      !memberOrganizationId ||
      !ownerOrganizationId ||
      !communityId ||
      !(await confirmAction('Opt out of this community?'))
    ) {
      return;
    }

    this.isSaving.set(true);
    this.homePage
      .optOutOfCommunity(ownerOrganizationId, communityId, memberOrganizationId)
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: () => {
          this.setStatus('success', 'Opted out of the community.');
          this.loadCommunities();
        },
        error: () => this.setStatus('error', 'Unable to opt out of the community.'),
      });
  }

  loadDownloads(): void {
    this.cancelDownloads.next();
    this.downloadSession = this.sessions.session();
    this.downloadCampaign = this.qrcodeId();
    const organizationId = this.organizationId();
    const campaignId = this.qrcodeId();
    if (!organizationId || !campaignId) {
      return;
    }

    this.downloadButtonHtml.set('');
    this.downloadIframeHtml.set('');
    const currentContext = () =>
      organizationId === this.organizationId() && campaignId === this.qrcodeId();
    this.homePage
      .getDownloadButtonHtml(organizationId, campaignId)
      .pipe(takeUntil(this.cancelDownloads), takeUntilDestroyed(this.downloadDestroyRef))
      .subscribe({
        next: (response) => {
          if (!currentContext()) return;
          const code = this.extractDownloadHtml(response);
          this.downloadButtonHtml.set(code);
          if (!code.trim())
            this.setStatus('error', 'The server did not return donation button HTML.');
        },
        error: () => {
          if (currentContext()) this.setStatus('error', 'Unable to load donation button HTML.');
        },
      });
    this.homePage
      .getDownloadIframeHtml(organizationId, campaignId)
      .pipe(takeUntil(this.cancelDownloads), takeUntilDestroyed(this.downloadDestroyRef))
      .subscribe({
        next: (response) => {
          if (!currentContext()) return;
          const code = this.extractDownloadHtml(response);
          this.downloadIframeHtml.set(code);
          if (!code.trim())
            this.setStatus('error', 'The server did not return donation page HTML.');
        },
        error: () => {
          if (currentContext()) this.setStatus('error', 'Unable to load donation page HTML.');
        },
      });
  }

  async copyDownloadCode(kind: 'button' | 'iframe'): Promise<void> {
    const organizationId = this.organizationId();
    const campaignId = this.qrcodeId();
    await copyCodeSnippet({
      code: kind === 'button' ? this.downloadButtonHtml() : this.downloadIframeHtml(),
      copying: this.copyingDownloadCode,
      emptyMessage: 'Load the code snippet before copying it.',
      current: () => organizationId === this.organizationId() && campaignId === this.qrcodeId(),
      status: (type, message) => this.setStatus(type, message),
    });
  }

  private readonly downloadWorkflow: CampaignDownloadWorkflow = {
    organizationId: () => this.organizationId(),
    campaignId: () => this.qrcodeId(),
    session: () => this.sessions.session(),
    service: this.homePage,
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
    clearCode: () => {},
    setCode: (code, kind) => {
      (kind === 'donate_button' ? this.downloadButtonHtml : this.downloadIframeHtml).set(code);
    },
    setStatus: (type, message) => this.setStatus(type, message),
  };

  downloadAsset(
    eventType: string,
    resultType: 'poster' | 'qrcode' | 'donate_button' | 'iframe',
  ): void {
    downloadCampaignAsset(this.downloadWorkflow, eventType, resultType);
  }

  private readonly displayZone = organizationDisplayZone(() => this.organizationId());
  formatDate(value: string | undefined): string {
    if (!value) {
      return '-';
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : organizationDateTime(value, this.displayZone(), true);
  }

  formatCurrency(value: number | undefined): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Number(value ?? 0));
  }

  openCampaignHome(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'Organization id is missing. Please sign in again.');
      return;
    }

    const params = new URLSearchParams({ organizationid: organizationId });
    if (this.qrcodeId()) {
      params.set('qrcode_id', this.qrcodeId());
    }

    window.open(`${appEnvironment.campaignSiteUrl}/campaign?${params.toString()}`, '_blank');
  }

  selectFile(file: File, type: 'image' | 'logo'): void {
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? '');
      const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;

      if (type === 'image') {
        this.imagePreview.set(dataUrl);
        this.uploadedImage.set(base64);
        this.deleteImage.set(false);
      } else {
        this.logoPreview.set(dataUrl);
        this.uploadedLogo.set(base64);
        this.deleteLogo.set(false);
      }
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.imagePreview.set('');
    this.uploadedImage.set('');
    this.deleteImage.set(true);
  }

  removeLogo(): void {
    this.logoPreview.set('');
    this.uploadedLogo.set('');
    this.deleteLogo.set(true);
  }

  private load(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'Organization id is missing. Please sign in again.');
      return;
    }

    this.setStatus('info', 'Loading profile...');

    this.homePage.getDashboardInfo(organizationId).subscribe({
      next: (info) => {
        this.qrcodeId.set(
          this.supportContext?.value.record?.record_id ?? info?.selected_campaign?.qrcode_id ??
            info?.selected_campaign?.campaign_id ??
            info?.general_fund_qrcode_id ??
            info?.qrcode_id ??
            info?.campaign_id ??
            '',
        );
        this.loadTabData();
      },
      error: () => this.qrcodeId.set(''),
    });

    this.loadProfile(organizationId);
  }

  private loadTabData(): void {
    this.loadUpdates();
    this.loadBulletinImages();
    this.loadVideos();
    this.loadTeams();
    this.loadIntake();
    this.loadDownloads();
    this.loadCommunities();
  }

  private loadUpdates(): void {
    return campaignAdmin.loadUpdates(this.adminWorkflow);
  }

  private loadIntake(): void {
    loadIntakeSettings(this.intakeWorkflow);
  }

  private loadBulletinImages(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.bulletinImages.set([]);
      return;
    }

    this.homePage.getBulletinImages(organizationId).subscribe({
      next: (response) =>
        this.bulletinImages.set(Array.isArray(response?.images) ? response.images : []),
      error: () => {
        this.bulletinImages.set([]);
        this.setStatus('error', 'Unable to load bulletin images. Please retry.');
      },
    });
  }

  private loadVideos(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.videos.set([]);
      return;
    }

    this.homePage.getBulletinVideos(organizationId).subscribe({
      next: (videos) => this.videos.set(Array.isArray(videos) ? videos : []),
      error: () => {
        this.videos.set([]);
        this.setStatus('error', 'Unable to load bulletin videos. Please retry.');
      },
    });
  }

  private loadTeams(): void {
    return campaignAdmin.loadTeams(this.adminWorkflow);
  }

  private loadCommunities(): void {
    const organizationId = this.organizationId();
    const session = this.sessions.session();
    const version = ++this.communityLoadVersion;
    const isCurrent = () => version === this.communityLoadVersion
      && session === this.sessions.session() && organizationId === this.organizationId();
    this.communityRows.set([]);
    this.joinedCommunityIds.set([]);
    this.selectedCommunityIds.set([]);
    this.communityError.set('');
    this.communityLoading.set(false);
    if (!organizationId) return;

    this.communityLoading.set(true);
    forkJoin({
      communities: this.homePage.getAllCommunities('active'),
      joined: this.homePage.getOrganizationCommunityJoinedList(organizationId),
    }).pipe(
      takeUntilDestroyed(this.downloadDestroyRef),
      finalize(() => {
        if (version === this.communityLoadVersion) this.communityLoading.set(false);
      }),
    ).subscribe({
      next: ({ communities, joined }) => {
        if (!isCurrent()) return;
        this.communityRows.set((Array.isArray(communities) ? communities : []).map(toCommunityGridRow));
        this.joinedCommunityIds.set((Array.isArray(joined) ? joined : []).map(communityIdOf).filter(Boolean));
      },
      error: () => {
        if (isCurrent()) this.communityError.set('Unable to load communities and membership status. Retry before sending a request or opting out.');
      },
    });
  }

  private loadProfile(organizationId: string, showLoading = true): void {
    if (showLoading) {
      this.setStatus('info', 'Loading profile...');
    }

    this.homePage.getProfile(organizationId).subscribe({
      next: (response) => {
        const profile = normalizeProfile(response);
        this.form.patchValue({
          displayName: profile.display_name ?? '',
          tagLine: profile.tag_line ?? '',
          videoUrl: profile.video_url ?? '',
          description: profile.description ?? '',
          callToActionButtons: {
            giveNow: profile.call_to_action_buttons?.give_now ?? true,
            recurringDonation: profile.call_to_action_buttons?.recurring_donation ?? true,
            pledgeFutureDonation: profile.call_to_action_buttons?.pledge_future_donation ?? true,
            sponsor: profile.call_to_action_buttons?.sponsor ?? true,
          },
        });
        this.imagePreview.set(profile.image_url ?? '');
        this.logoPreview.set(profile.logo_image_url ?? '');
        this.setStatus('success', 'Profile loaded.');
      },
      error: () => this.setStatus('error', 'Unable to load the organization profile.'),
    });
  }

  protected organizationId(): string {
    const session = this.sessions.session();
    return this.supportContext?.value.organization.organization_id ?? organizationIdFor(session);
  }

  private toProfileUpdate(): OrganizationProfileUpdate {
    const value = this.form.getRawValue();

    return {
      display_name: value.displayName ?? '',
      tag_line: value.tagLine ?? '',
      video_url: value.videoUrl ?? '',
      description: value.description ?? '',
      image: this.uploadedImage(),
      logo_image: this.uploadedLogo(),
      delete_image: this.deleteImage(),
      delete_logo_image: this.deleteLogo(),
      call_to_action_buttons: {
        give_now: value.callToActionButtons?.giveNow ?? true,
        recurring_donation: value.callToActionButtons?.recurringDonation ?? true,
        pledge_future_donation: value.callToActionButtons?.pledgeFutureDonation ?? true,
        sponsor: value.callToActionButtons?.sponsor ?? true,
      },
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
    return intakePayload(this.intakeForm, this.intakeBankAccount(), 'home');
  }

  private extractDownloadHtml(response: unknown): string {
    if (typeof response === 'string') {
      return response;
    }

    if (typeof response === 'object' && response !== null) {
      const record = response as Record<string, unknown>;
      const value = record['html'] ?? record['content'] ?? record['data'] ?? record['url'];
      return typeof value === 'string' ? value : '';
    }

    return '';
  }

  private setStatus(kind: 'success' | 'error' | 'info', message: string): void {
    this.statusKind.set(kind);
    this.statusMessage.set(message);
  }
}

function normalizeProfile(value: unknown): OrganizationProfile {
  const record = recordValue(value) ?? {};
  return (recordValue(record['organization_profile']) ??
    recordValue(record['profile']) ??
    record) as OrganizationProfile;
}

function toCommunityGridRow(community: CommunityRow): CommunityGridRow {
  return {
    account_id: stringValue(community.account_id),
    community_id: communityIdOf(community),
    name: stringValue(community.name ?? community.community_name ?? community.display_name),
    organization: stringValue(
      community.organization_name ?? community.nonprofit_name ?? community.display_name,
    ),
    ein: stringValue(community.ein ?? community.EIN),
    description: stringValue(community.description),
  };
}

function toCampaignTeamRow(team: CampaignTeam, zone: string): CampaignTeam {
  return {
    ...team,
    create_date_str: team.create_date ? organizationDateTime(team.create_date, zone) : '',
  };
}

function sortByCreateDateDescending(left: CampaignTeam, right: CampaignTeam): number {
  return new Date(right.create_date ?? '').getTime() - new Date(left.create_date ?? '').getTime();
}

function communityIdOf(community: CommunityRow): string {
  return stringValue(community.community_id ?? community.id);
}
