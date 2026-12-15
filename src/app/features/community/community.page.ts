import { trimmedStringValue as stringValue } from '../../shared/forms/value-conversion';
import { topLevelErrorMessage as errorMessage } from '../../core/api/api-error';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';

import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SelectionService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { trustedResourceUrl } from '../../shared/security/trusted-resource-url';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import {
  CommunityArtifact,
  CommunityInfo,
  CommunityMember,
  CommunityService,
  CommunitySpotlight,
  arrayFromApi,
  objectFromApi,
} from './community.service';

type CommunityTab = 'info' | 'members' | 'videos' | 'images' | 'spotlight' | 'join';
type MemberSubTab = 'invite' | 'manage';
type CommunitySection = 'community' | 'content' | 'growth';
type CommunityMenuItem = {
  readonly id: CommunityTab;
  readonly label: string;
  readonly icon: string;
  readonly section: CommunitySection;
};

@Component({
  selector: 'app-community-page',
  imports: [
    AccountWorkspaceHeaderComponent,
    FilePickerComponent,
    ButtonModule,
    CheckBoxModule,
    DialogModule,
    GridModule,
    MultiSelectModule,
    ReactiveFormsModule,
    RouterLink,
    TabSectionHeadingComponent,
    TextBoxModule,
  ],
  providers: [PageService, SearchService, SelectionService, SortService],
  templateUrl: './community.page.html',
  styleUrl: './community.page.css',
})
export class CommunityPage implements OnInit {
  @ViewChild('memberGrid') readonly memberGrid?: GridComponent;
  @ViewChild('imageFile') private readonly imageFile?: FilePickerComponent;

  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly community = inject(CommunityService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly activeTab = signal<CommunityTab>('info');
  readonly memberTab = signal<MemberSubTab>('invite');
  readonly communityId = signal('');
  readonly hasCommunity = signal(false);
  readonly imagePreview = signal('');
  readonly imageBase64 = signal('');
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly communityMembers = signal<readonly Record<string, unknown>[]>([]);
  readonly organizations = signal<readonly Record<string, unknown>[]>([]);
  readonly selectedMemberIds = signal<readonly string[]>([]);
  readonly selectedMembers = signal<readonly Record<string, unknown>[]>([]);
  readonly selectedOrganizationIds = signal<readonly string[]>([]);
  readonly selectedEmails = signal<readonly string[]>([]);
  readonly organizationSearch = signal('');
  readonly savedMedia = signal<readonly Record<string, unknown>[]>([]);
  readonly availableMedia = signal<readonly Record<string, unknown>[]>([]);
  readonly selectedMedia = signal<readonly Record<string, unknown>[]>([]);
  readonly addMediaOpen = signal(false);
  readonly memberOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly selectedOrganizationValues = signal<readonly string[]>([]);
  readonly allCommunities = signal<readonly Record<string, unknown>[]>([]);
  readonly joinedCommunityIds = signal<readonly string[]>([]);
  readonly selectedCommunityIds = signal<readonly string[]>([]);
  readonly communitySearch = signal('');
  readonly messageDialogOpen = signal(false);
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly selectionOptions = {
    type: 'Multiple' as const,
    persistSelection: true,
    checkboxMode: 'Default' as const,
  };
  readonly optionFields = { text: 'name', value: 'id' };
  readonly navigationSections: ReadonlyArray<{
    id: CommunitySection;
    label: string;
  }> = [
    { id: 'community', label: 'Community' },
    { id: 'content', label: 'Resources' },
    { id: 'growth', label: 'Fundraising' },
  ];
  readonly menu: readonly CommunityMenuItem[] = [
    {
      id: 'info',
      label: 'Information',
      icon: PLATFORM_ICONS.generalInformation,
      section: 'community',
    },
    {
      id: 'members',
      label: 'Members',
      icon: PLATFORM_ICONS.members,
      section: 'community',
    },
    {
      id: 'videos',
      label: 'Bulletin Videos',
      icon: PLATFORM_ICONS.bulletinVideos,
      section: 'content',
    },
    {
      id: 'images',
      label: 'Bulletin Images',
      icon: PLATFORM_ICONS.bulletinImages,
      section: 'content',
    },
    {
      id: 'spotlight',
      label: 'Campaign Spotlight',
      icon: PLATFORM_ICONS.campaignSpotlight,
      section: 'growth',
    },
  ];

  communityItemsForSection(section: CommunitySection): readonly CommunityMenuItem[] {
    return this.menu.filter((item) => item.section === section);
  }

  readonly communityForm = this.fb.group({
    displayName: ['', Validators.required],
    tagline: [''],
    video_url: [''],
    description: [''],
    image_url: [''],
  });
  readonly inviteForm = this.fb.group({ enteredEmails: ['', validateEmails] });
  readonly messageForm = this.fb.group({
    subject: ['', [Validators.required, noWhitespace]],
    message: ['', [Validators.required, noWhitespace]],
  });

  ngOnInit(): void {
    this.loadCommunity();
  }

  heroStrong(): string {
    return {
      info: 'Community',
      members: 'Members',
      videos: 'Bulletin',
      images: 'Bulletin',
      spotlight: 'Campaign',
      join: 'Join',
    }[this.activeTab()];
  }

  heroLight(): string {
    return {
      info: 'Management',
      members: '',
      videos: 'Videos',
      images: 'Images',
      spotlight: 'Spotlight',
      join: 'Community',
    }[this.activeTab()];
  }

  canOpen(tab: CommunityTab): boolean {
    return tab === 'info' || tab === 'join' || this.hasCommunity();
  }

  setTab(tab: CommunityTab): void {
    if (!this.canOpen(tab))
      return this.setStatus('error', 'Save community information before opening this section.');
    this.activeTab.set(tab);
    this.statusMessage.set('');
    if (tab === 'members') this.loadMembers();
    if (tab === 'videos' || tab === 'images') this.loadSavedArtifacts();
    if (tab === 'spotlight') this.loadSavedSpotlights();
    if (tab === 'join') this.loadJoinCommunities();
  }

  setMemberTab(tab: MemberSubTab): void {
    this.memberTab.set(tab);
    if (tab === 'manage') this.loadMembers();
  }

  communityPublicUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/community?organizationid=${encodeURIComponent(this.organizationId())}`;
  }

  saveCommunity(): void {
    this.communityForm.markAllAsTouched();
    if (this.communityForm.invalid) return;
    const organizationId = this.organizationId();
    const value = this.communityForm.getRawValue();
    const community = {
      account_id: organizationId,
      name: value.displayName,
      tagline: value.tagline,
      description: value.description,
      base64_image: this.imageBase64(),
      image_url: value.image_url,
      video_url: value.video_url,
    };
    const request = this.communityId()
      ? {
          account_id: organizationId,
          community_id: this.communityId(),
          community: { ...community, community_id: this.communityId() },
        }
      : { account_id: organizationId, community };
    const save$ = this.communityId()
      ? this.community.updateCommunityInfo(organizationId, this.communityId(), request)
      : this.community.saveCommunityInfo(organizationId, request);
    this.setStatus('info', 'Saving community...');
    save$.subscribe({
      next: (response) => {
        const id = this.communityId() || stringValue(response);
        if (id) this.communityId.set(id);
        this.hasCommunity.set(true);
        this.setStatus('success', 'Community saved successfully.');
        this.loadCommunity();
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to save community.')),
    });
  }

  selectImage(file: File): void {
    if (!file) return;
    if (this.imagePreview()) {
      this.setStatus('info', 'Delete the current community image before uploading a replacement.');
      return;
    }
    const previewReader = new FileReader();
    previewReader.onload = () => this.imagePreview.set(stringValue(previewReader.result));
    previewReader.readAsDataURL(file);
    const binaryReader = new FileReader();
    binaryReader.onload = () => this.imageBase64.set(btoa(String(binaryReader.result ?? '')));
    binaryReader.readAsBinaryString(file);
  }

  openImagePicker(): void {
    if (this.imagePreview()) {
      this.setStatus('info', 'Delete the current community image before uploading a replacement.');
      return;
    }
    this.imageFile?.click();
  }

  removeImage(event?: Event): void {
    event?.stopPropagation();
    this.imagePreview.set('');
    this.imageBase64.set('');
    this.communityForm.patchValue({ image_url: '' });
  }

  inputValue(event: Event): string {
    return event.target instanceof HTMLInputElement ? event.target.value : '';
  }

  addSemicolon(event: Event): void {
    const keyEvent = event as KeyboardEvent;
    if (keyEvent.code !== 'Space' && keyEvent.key !== ' ') return;
    event.preventDefault();
    const value = this.inviteForm.controls.enteredEmails.value ?? '';
    if (value && !value.endsWith('; ') && !value.endsWith(';'))
      this.inviteForm.controls.enteredEmails.setValue(`${value}; `);
  }

  searchOrganizations(): void {
    const term = this.organizationSearch().trim().replaceAll("'", "''");
    let sql =
      "SELECT o.accountid as organizationid, o.organizationname as organizationname, o.email as organizationemail, o.ein as organizationein FROM organization o LEFT JOIN vwaccount a ON a.account_id = CAST(o.accountid AS VARCHAR) WHERE a.account_status ILIKE '%onboarded%'";
    if (term) sql += ` AND o.organizationname ILIKE '%${term}%'`;
    this.community.runSql(sql).subscribe({
      next: (response) =>
        this.organizations.set(
          (response.data_set ?? []).map((row) => ({
            organizationId: stringValue(row['organizationid']),
            organizationName: stringValue(row['organizationname']),
            organizationEmail: stringValue(row['organizationemail']),
            organizationEIN: stringValue(row['organizationein']),
          })),
        ),
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to search organizations.')),
    });
  }

  resetOrganizationSearch(): void {
    this.organizationSearch.set('');
    this.organizations.set([]);
    this.selectedOrganizationIds.set([]);
    this.selectedEmails.set([]);
  }

  selectOrganization(event: { data?: unknown }): void {
    const rows = eventRows(event);
    this.selectedOrganizationIds.set(
      unique([
        ...this.selectedOrganizationIds(),
        ...rows.map((row) => stringValue(row['organizationId'])),
      ]),
    );
    this.selectedEmails.set(
      unique([
        ...this.selectedEmails(),
        ...rows.map((row) => stringValue(row['organizationEmail'])).filter(Boolean),
      ]),
    );
  }

  deselectOrganization(event: { data?: unknown }): void {
    const ids = eventRows(event).map((row) => stringValue(row['organizationId']));
    const emails = eventRows(event).map((row) => stringValue(row['organizationEmail']));
    this.selectedOrganizationIds.set(
      this.selectedOrganizationIds().filter((id) => !ids.includes(id)),
    );
    this.selectedEmails.set(this.selectedEmails().filter((email) => !emails.includes(email)));
  }

  canSendInvitations(): boolean {
    const typedEmails = emailsFromString(this.inviteForm.controls.enteredEmails.value ?? '');
    return (
      this.inviteForm.valid &&
      (typedEmails.length > 0 ||
        this.selectedEmails().length > 0 ||
        this.selectedOrganizationIds().length > 0)
    );
  }

  sendInvitations(): void {
    this.inviteForm.markAllAsTouched();
    if (!this.canSendInvitations()) return;
    const emails = unique([
      ...this.selectedEmails(),
      ...emailsFromString(this.inviteForm.controls.enteredEmails.value ?? ''),
    ]);
    const organizationIds = this.selectedOrganizationIds();
    const request: Record<string, unknown> = {
      account_id: this.organizationId(),
      community_id: this.communityId(),
      organization_id: '',
      email: '',
      organization_ids: [],
      emails: [],
    };
    if (emails.length === 1) request['email'] = emails[0];
    if (emails.length > 1) request['emails'] = emails;
    if (organizationIds.length === 1) request['organization_id'] = organizationIds[0];
    if (organizationIds.length > 1) request['organization_ids'] = organizationIds;
    this.community
      .sendEmailInvitations(this.organizationId(), this.communityId(), request)
      .subscribe({
        next: () => {
          this.inviteForm.reset();
          this.resetOrganizationSearch();
          this.setStatus('success', 'Invitations sent successfully.');
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to send invitations.')),
      });
  }

  selectMember(event: { data?: unknown }): void {
    const rows = eventRows(event);
    this.selectedMemberIds.set(
      unique([
        ...this.selectedMemberIds(),
        ...rows.map((row) => stringValue(row['community_member_id'])),
      ]),
    );
    this.selectedMembers.set(
      uniqueRecords([...this.selectedMembers(), ...rows], 'community_member_id'),
    );
  }

  deselectMember(event: { data?: unknown }): void {
    const ids = eventRows(event).map((row) => stringValue(row['community_member_id']));
    this.selectedMemberIds.set(this.selectedMemberIds().filter((id) => !ids.includes(id)));
    this.selectedMembers.set(
      this.selectedMembers().filter(
        (row) => !ids.includes(stringValue(row['community_member_id'])),
      ),
    );
  }

  async removeSelectedMembers(): Promise<void> {
    if (
      !this.selectedMemberIds().length ||
      !(await confirmAction('Delete selected community members?'))
    )
      return;
    const request = {
      account_id: this.organizationId(),
      community_id: this.communityId(),
      community_member_ids: this.selectedMemberIds(),
    };
    this.community
      .deleteCommunityMembers(this.organizationId(), this.communityId(), request)
      .subscribe({
        next: () => {
          this.selectedMemberIds.set([]);
          this.selectedMembers.set([]);
          this.loadMembers();
          this.setStatus('success', 'Community members deleted successfully.');
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to delete community members.')),
      });
  }

  openMessageDialog(): void {
    this.messageDialogOpen.set(true);
  }

  selectedMembersDisplay(): string {
    return this.selectedMembers()
      .map((row) => stringValue(row['organization_name']))
      .filter(Boolean)
      .join(', ');
  }

  sendMessage(): void {
    this.messageForm.markAllAsTouched();
    if (this.messageForm.invalid) return;
    const members = this.selectedMembers();
    const request = {
      account_id: this.organizationId(),
      to_account_id: '',
      to_account_name: members.length === 1 ? stringValue(members[0]['organization_name']) : '',
      subject: this.messageForm.controls.subject.value?.trim(),
      message: this.messageForm.controls.message.value?.trim(),
      community_member_ids: members.map((row) => ({
        to_member_account_id: row['organization_id'],
      })),
    };
    this.community.createAccountMessage(request).subscribe({
      next: () => {
        this.messageDialogOpen.set(false);
        this.messageForm.reset();
        this.setStatus('success', 'Message sent successfully.');
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to send message.')),
    });
  }

  toggleAddMedia(): void {
    this.addMediaOpen.set(!this.addMediaOpen());
    this.availableMedia.set([]);
    this.selectedMedia.set([]);
  }

  addMediaLabel(): string {
    return this.activeTab() === 'spotlight'
      ? 'Add Campaign Spotlight'
      : this.activeTab() === 'videos'
        ? 'Add Bulletin Videos'
        : 'Add Bulletin Images';
  }

  loadAvailableMedia(event: { value?: unknown }): void {
    const values = Array.isArray(event.value) ? event.value.map(stringValue) : [];
    this.selectedOrganizationValues.set(values);
    const request =
      this.activeTab() === 'spotlight'
        ? { member_ids: values }
        : { member_ids: values, artifact_type: this.artifactType() };
    const load$ =
      this.activeTab() === 'spotlight'
        ? this.community.getSpotlightCampaignByOrganizationIds(
            this.organizationId(),
            this.communityId(),
            request,
          )
        : this.community.getBulletinByOrganizationIds(
            this.organizationId(),
            this.communityId(),
            request,
          );
    load$.subscribe({
      next: (response) =>
        this.availableMedia.set(
          arrayFromApi<Record<string, unknown>>(
            response,
            'artifacts',
            'spotlights',
            'campaigns',
            'data',
          ),
        ),
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load available content.')),
    });
  }

  toggleMedia(item: Record<string, unknown>): void {
    const id = this.mediaId(item);
    const selected = this.selectedMedia();
    this.selectedMedia.set(
      selected.some((row) => this.mediaId(row) === id)
        ? selected.filter((row) => this.mediaId(row) !== id)
        : [...selected, item],
    );
  }

  isMediaSelected(item: Record<string, unknown>): boolean {
    return this.selectedMedia().some((row) => this.mediaId(row) === this.mediaId(item));
  }

  saveMediaSelection(): void {
    const request =
      this.activeTab() === 'spotlight'
        ? { spotlight_items: this.selectedMedia() }
        : { artifacts: this.selectedMedia() };
    const save$ =
      this.activeTab() === 'spotlight'
        ? this.community.saveSpotlightCampaignForCommunity(
            this.organizationId(),
            this.communityId(),
            request,
          )
        : this.community.saveBulletinForCommunity(
            this.organizationId(),
            this.communityId(),
            request,
          );
    save$.subscribe({
      next: () => {
        this.addMediaOpen.set(false);
        this.selectedMedia.set([]);
        this.activeTab() === 'spotlight' ? this.loadSavedSpotlights() : this.loadSavedArtifacts();
        this.setStatus('success', 'Community content saved successfully.');
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to save community content.')),
    });
  }

  async deleteSavedMedia(item: Record<string, unknown>): Promise<void> {
    const id = stringValue(
      item['community_artifact_id'] ?? item['spotlight_item_id'] ?? item['id'],
    );
    if (!id || !(await confirmAction('Delete this community content?'))) return;
    const delete$ =
      this.activeTab() === 'spotlight'
        ? this.community.deleteSpotlightCampaignForCommunity(
            this.organizationId(),
            this.communityId(),
            id,
          )
        : this.community.deleteBulletinForCommunity(
            this.organizationId(),
            this.communityId(),
            this.artifactType(),
            id,
          );
    delete$.subscribe({
      next: () =>
        this.activeTab() === 'spotlight' ? this.loadSavedSpotlights() : this.loadSavedArtifacts(),
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to delete community content.')),
    });
  }

  mediaTitle(item: Record<string, unknown>): string {
    return stringValue(
      item['name'] ?? item['campaign_name'] ?? item['description'] ?? 'Community content',
    );
  }

  mediaImage(item: Record<string, unknown>): string {
    return stringValue(
      item['artifact_url'] ?? item['image_url'] ?? '/assets/giveanywhere-logo.png',
    );
  }

  safeVideoUrl(item: Record<string, unknown>): SafeResourceUrl {
    const raw = stringValue(item['artifact_url'] ?? item['video_url']);
    return trustedResourceUrl(raw, this.sanitizer);
  }

  filteredCommunities(): readonly Record<string, unknown>[] {
    const search = this.communitySearch().trim().toLowerCase();
    return this.allCommunities().filter(
      (row) =>
        !search ||
        `${row['name']} ${row['organization']} ${row['ein']}`.toLowerCase().includes(search),
    );
  }

  isJoined(row: Record<string, unknown>): boolean {
    return this.joinedCommunityIds().includes(this.communityRowId(row));
  }

  isSelectedCommunity(row: Record<string, unknown>): boolean {
    return this.selectedCommunityIds().includes(this.communityRowId(row));
  }

  toggleCommunity(row: Record<string, unknown>, event: { checked?: boolean }): void {
    const id = this.communityRowId(row);
    if (!id) return;
    const selected = new Set(this.selectedCommunityIds());
    event.checked ? selected.add(id) : selected.delete(id);
    this.selectedCommunityIds.set([...selected]);
  }

  joinSelectedCommunities(): void {
    this.community
      .joinCommunityRequestForCommunity(this.organizationId(), {
        community_ids: this.selectedCommunityIds(),
      })
      .subscribe({
        next: () => {
          this.selectedCommunityIds.set([]);
          this.setStatus('success', 'Community join request sent.');
          this.loadJoinCommunities();
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to send community join request.')),
      });
  }

  async optOut(row: Record<string, unknown>): Promise<void> {
    const ownerOrganizationId = stringValue(row['account_id']);
    const communityId = this.communityRowId(row);
    if (
      !ownerOrganizationId ||
      !communityId ||
      !(await confirmAction('Opt out of this community?'))
    )
      return;
    this.community
      .optOutOfCommunity(ownerOrganizationId, communityId, this.organizationId())
      .subscribe({
        next: () => this.loadJoinCommunities(),
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to opt out of the community.')),
      });
  }

  private loadCommunity(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return this.setStatus('error', 'No organization context is available.');
    this.community.getCommunityByOrganizationId(organizationId).subscribe({
      next: (response) => {
        const owned =
          arrayFromApi<CommunityInfo>(response, 'communities', 'data').find(
            (row) => stringValue(row.account_id) === organizationId,
          ) ?? objectFromApi<CommunityInfo & Record<string, unknown>>(response, 'community');
        if (owned && (owned.community_id || owned.id)) {
          this.patchCommunity(owned);
          return;
        }
        this.loadOrganizationDefaults();
      },
      error: () => this.loadOrganizationDefaults(),
    });
  }

  private loadOrganizationDefaults(): void {
    this.community.getOrganizationProfile(this.organizationId()).subscribe({
      next: (response) => {
        const profile = objectFromApi<Record<string, unknown>>(
          response,
          'organization_profile',
          'profile',
        );
        this.communityForm.patchValue({
          displayName: stringValue(profile['display_name']),
          tagline: stringValue(profile['tag_line']),
          video_url: stringValue(profile['video_url']),
          description: stringValue(profile['description']),
          image_url: stringValue(profile['image_url']),
        });
        this.imagePreview.set(stringValue(profile['image_url']));
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load community information.')),
    });
  }

  private patchCommunity(community: CommunityInfo): void {
    this.communityId.set(stringValue(community.community_id ?? community.id));
    this.hasCommunity.set(Boolean(this.communityId()));
    this.communityForm.patchValue({
      displayName: stringValue(community.name ?? community.displayName),
      tagline: stringValue(community.tagline),
      video_url: stringValue(community.video_url),
      description: stringValue(community.description),
      image_url: stringValue(community.image_url),
    });
    this.imagePreview.set(stringValue(community.image_url));
  }

  private loadMembers(): void {
    if (!this.communityId()) return;
    this.community.getCommunityMembers(this.organizationId(), this.communityId()).subscribe({
      next: (response) => {
        const members = arrayFromApi<CommunityMember>(
          response,
          'members',
          'community_members',
          'data',
        ) as readonly Record<string, unknown>[];
        this.communityMembers.set(members);
        this.memberOptions.set([
          { id: this.organizationId(), name: 'Current Organization' },
          ...members.map((row) => ({
            ...row,
            id: row['organization_id'],
            name: row['organization_name'],
          })),
        ]);
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load community members.')),
    });
  }

  private loadSavedArtifacts(): void {
    if (!this.communityId()) return;
    this.loadMembers();
    this.community
      .getBulletinForCommunity(this.organizationId(), this.communityId(), this.artifactType())
      .subscribe({
        next: (response) =>
          this.savedMedia.set(
            arrayFromApi<CommunityArtifact>(response, 'artifacts', 'data') as readonly Record<
              string,
              unknown
            >[],
          ),
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to load community content.')),
      });
  }

  private loadSavedSpotlights(): void {
    if (!this.communityId()) return;
    this.loadMembers();
    this.community.getSpotlightForCommunity(this.organizationId(), this.communityId()).subscribe({
      next: (response) =>
        this.savedMedia.set(
          arrayFromApi<CommunitySpotlight>(
            response,
            'spotlights',
            'campaigns',
            'data',
          ) as readonly Record<string, unknown>[],
        ),
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load campaign spotlight.')),
    });
  }

  private loadJoinCommunities(): void {
    this.community.getAllCommunities('active').subscribe({
      next: (response) =>
        this.allCommunities.set(
          arrayFromApi<Record<string, unknown>>(response, 'communities', 'data').map(
            toCommunityRow,
          ),
        ),
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load communities.')),
    });
    this.community.getOrganizationCommunityJoinedList(this.organizationId()).subscribe({
      next: (response) =>
        this.joinedCommunityIds.set(
          arrayFromApi<Record<string, unknown>>(response, 'communities', 'data')
            .map((row) => this.communityRowId(row))
            .filter(Boolean),
        ),
      error: () => this.joinedCommunityIds.set([]),
    });
  }

  private artifactType(): string {
    return this.activeTab() === 'videos' ? 'bulletin_video' : 'bulletin_image';
  }

  private mediaId(item: Record<string, unknown>): string {
    return stringValue(item['artifact_id'] ?? item['campaign_id'] ?? item['id']);
  }

  private communityRowId(row: Record<string, unknown>): string {
    return stringValue(row['community_id'] ?? row['id']);
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue(organizationIdFor(session));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

function eventRows(event: { data?: unknown }): Record<string, unknown>[] {
  return Array.isArray(event.data)
    ? (event.data as Record<string, unknown>[])
    : typeof event.data === 'object' && event.data !== null
      ? [event.data as Record<string, unknown>]
      : [];
}

function toCommunityRow(row: Record<string, unknown>): Record<string, unknown> {
  return {
    ...row,
    community_id: stringValue(row['community_id'] ?? row['id']),
    name: stringValue(row['name'] ?? row['community_name'] ?? row['display_name']),
    organization: stringValue(
      row['organization_name'] ?? row['nonprofit_name'] ?? row['display_name'],
    ),
    ein: stringValue(row['ein'] ?? row['EIN']),
  };
}

function emailsFromString(value: string): string[] {
  return value
    .split(';')
    .map((email) => email.trim())
    .filter(Boolean);
}

function validateEmails(control: { value: unknown }): Record<string, unknown> | null {
  const value = stringValue(control.value);
  if (!value) return null;
  const invalidEmails = emailsFromString(value).filter(
    (email) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  );
  return invalidEmails.length ? { invalidEmails } : null;
}

function noWhitespace(control: { value: unknown }): Record<string, unknown> | null {
  const value = control.value;
  return typeof value === 'string' && !value.trim() ? { whitespace: true } : null;
}

function unique(values: readonly string[]): string[] {
  return [...new Set(values.filter(Boolean))];
}

function uniqueRecords(
  values: readonly Record<string, unknown>[],
  idKey: string,
): Record<string, unknown>[] {
  const seen = new Set<string>();
  return values.filter((value) => {
    const id = stringValue(value[idKey]);
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
