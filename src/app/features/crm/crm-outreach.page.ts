import { organizationDisplayZone } from '../../shared/ui/organization-display-zone';
import { organizationDateTime } from '../../shared/ui/organization-date';
import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { CrmFeedbackComponent } from './crm-feedback.component';
import { TextSocialComposerComponent } from './text-social-composer.component';
import { tikTokPublishingModes } from './social-post.model';
import { TikTokComposerComponent } from './tiktok-composer.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { SmsCampaignsComponent } from './sms-campaigns.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { normalizeSocialPost, socialRecord, socialCallbackPlatform, instagramImageUrlError, socialPublicationError } from './social-post.model';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { Component, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SwitchModule, ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { MultiSelectModule, DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridComponent, GridModule, PageService, SearchService, SortService,} from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { SelectEventArgs, TabModule } from '@syncfusion/ej2-angular-navigations';
import { forkJoin, firstValueFrom, timer } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { arrayFromApi, crmId, objectFromApi } from './crm.service';
import { CrmOutreachService } from './crm-outreach.service';

type OutreachChannel = 'social' | 'sms';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-crm-outreach-page',
  imports: [CrmFieldErrorDirective,
    TabSectionHeadingComponent,
    CrmFeedbackComponent,
    SmsCampaignsComponent,
    TikTokComposerComponent,
    TextSocialComposerComponent,
    DialogModule,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DateTimePickerModule,
    DropDownListModule,
    GridModule,
    MultiSelectModule,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TabModule,
    TextBoxModule,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './crm-outreach.page.html',
  styleUrl: './crm-outreach.page.css',
})
export class CrmOutreachPage implements OnInit {
  readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  readonly crmPath = (path: string): string => this.support?.path(path) ?? path;

  private readonly destroyRef = inject(DestroyRef);
  readonly smsView = signal('scheduled');
  readonly navigationIcons = PLATFORM_ICONS;
  readonly compareGridDates = compareGridDates;
  @ViewChild('socialGrid') private readonly socialGrid?: GridComponent;
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessions = inject(AuthSessionService);
  private readonly outreach = inject(CrmOutreachService);

  readonly socialBusy = signal(false);
  readonly details = signal<Record<string, unknown> | null>(null);
  readonly detailsTitle = signal('');
  private editingMetadata: Record<string, unknown> = {};
  readonly channel = signal<OutreachChannel>('social');
  readonly socialTab = signal(0);
  readonly connections = signal<readonly Record<string, unknown>[]>([]);
  readonly socialPosts = signal<readonly Record<string, unknown>[]>([]);
  readonly editingPostId = signal('');
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error'>('info');
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  readonly platformFields = { text: 'name', value: 'id' };
  readonly X_CHAR_LIMIT = 280;
  readonly LINKEDIN_CHAR_LIMIT = 3000;

  get publishingPlatforms(): typeof this.platforms {
    return this.platforms.filter((p) => ['facebook', 'instagram', 'threads'].includes(p.id));
  }
  get tiktokConnection(): Record<string, unknown> | undefined {
    return this.connections().find(connection => tikTokPublishingModes(connection).length > 0);
  }
  get xConnection(): Record<string, unknown> | undefined {
    return this.connectionFor('x');
  }
  get linkedinConnection(): Record<string, unknown> | undefined {
    return this.connectionFor('linkedin');
  }
  get hasSocialPublishingConnections(): boolean {
    return this.connections().some(
      (c) =>
        `${c['platform'] || ''}`.toLowerCase() !== 'tiktok' &&
        `${c['status'] || 'connected'}`.toLowerCase() !== 'disconnected',
    );
  }

  readonly platforms = [
    {
      id: 'facebook',
      name: 'Facebook',
      short: 'f',
      description: 'Publish campaigns and updates to your Facebook account.',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      short: '◎',
      description: 'Share visual campaign stories with your Instagram audience.',
    },
    {
      id: 'threads',
      name: 'Threads',
      short: 'Threads',
      description:
        "Publish updates, conversations, and outreach campaigns to your organization's Threads profile.",
    },
    {
      id: 'x',
      name: 'X',
      short: 'X',
      description:
        'Publish updates and campaign links directly to your connected X (Twitter) account.',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      short: 'in',
      description:
        'Publish to nonprofit Pages you manage. Requires approved Community Management access.',
    },
  ];

  readonly connectionPlatforms = [
    ...this.platforms,
    {
      id: 'tiktok',
      name: 'TikTok',
      short: 'TikTok',
      description: 'Connect TikTok to publish videos or send them to your TikTok inbox.',
    },
  ];

  readonly socialForm = this.fb.group({
    content: ['', [Validators.required, Validators.pattern(/\S/)]],
    destination_url: [''],
    image_url: [''],
    facebook_page_id: [''],
    meta_connections: this.fb.group({ facebook: [''], instagram: [''], threads: [''] }),
    resource_type: [''],
    resource_id: [''],
    outreach_item_id: [''],
    platforms: this.fb.control<string[]>([], {
      nonNullable: true,
      validators: Validators.required,
    }),
    scheduled: [false],
    scheduled_at: this.fb.control<Date | null>(null),
  });

  readonly facebookPages = signal<{ id: string; name: string }[]>([]);
  readonly facebookPagesBusy = signal(false);
  private facebookPageRevision = 0;

  readonly connectionOptionsByPlatform = computed(() => {
    const options = {
      facebook: [] as { id: string; name: string }[],
      instagram: [] as { id: string; name: string }[],
      threads: [] as { id: string; name: string }[],
    };

    for (const connection of this.connections()) {
      const platform = String(connection['platform'] || '').toLowerCase();
      if (!['facebook', 'instagram', 'threads'].includes(platform)) continue;
      if (String(connection['status'] || '').toLowerCase() === 'disconnected') continue;

      options[platform as 'facebook' | 'instagram' | 'threads'].push({
        id: crmId(connection, 'social_connection_id', 'id'),
        name: String(connection['display_name'] || connection['account_name'] || 'Connected account'),
      });
    }

    return options;
  });

  connectionsFor(platform: string): { id: string; name: string }[] {
    if (!['facebook', 'instagram', 'threads'].includes(platform)) return [];
    return this.connectionOptionsByPlatform()[platform as 'facebook' | 'instagram' | 'threads'];
  }

  onSocialAccountChange(platform: string, accountId: unknown): void {
    if (!['facebook', 'instagram', 'threads'].includes(platform)) return;
    this.socialForm.controls.meta_connections.controls[platform as 'facebook' | 'instagram' | 'threads'].setValue(typeof accountId === 'string' ? accountId : '',);
    if (platform === 'facebook') void this.loadFacebookPages();
  }

  async loadFacebookPages(): Promise<void> {
    const revision = ++this.facebookPageRevision;
    const organizationId = this.organizationId();
    const selected = this.socialForm.controls.meta_connections.controls.facebook.value;
    const connections = this.connectionsFor('facebook');
    const connectionId = selected || (connections.length === 1 ? connections[0].id : '');
    this.facebookPages.set([]);
    this.socialForm.controls.facebook_page_id.setValue('');
    if (!connectionId) {
      this.facebookPagesBusy.set(false);
      this.setStatus('error', 'Select a connected Facebook account first.');
      return;
    }
    this.facebookPagesBusy.set(true);
    try {
      const response = await firstValueFrom(this.outreach.getSocialConnection(organizationId, connectionId));
      if (revision !== this.facebookPageRevision || organizationId !== this.organizationId()) return;
      const pages = arrayFromApi<Record<string, unknown>>(response, 'facebook_pages');
      this.facebookPages.set(pages.map(page => ({
        id: String(page['ID'] || page['id'] || ''),
        name: String(page['Name'] || page['name'] || ''),
      })));
      if (!pages.length) this.setStatus('error', 'No manageable Facebook Pages found. Reconnect with Page publishing permissions.');
    } catch (error) {
      if (revision === this.facebookPageRevision) this.setStatus('error', this.errorMessage(error, 'Unable to load Facebook Pages.'));
    } finally {
      if (revision === this.facebookPageRevision) this.facebookPagesBusy.set(false);
    }
  }

  private async finishPublication(organizationId: string, postId: string, response: unknown): Promise<string> {
    let post = normalizeSocialPost(response);
    for (let attempt = 0; attempt < 10 && ['publishing', 'queued'].includes(String(post['status'])); attempt++) {
      await firstValueFrom(timer(2000).pipe(takeUntilDestroyed(this.destroyRef)));
      if (organizationId !== this.organizationId() || this.destroyRef.destroyed) return 'Publishing interrupted. Check the post status.';
      post = normalizeSocialPost(await firstValueFrom(this.outreach.getSocialPostStatus(organizationId, postId)));
    }
    switch (post['status']) {
      case 'published': return 'Post published.';
      case 'partially_published': return 'Some platforms published successfully. Open Status for delivery details.';
      case 'submission_unknown': return 'Publication could not be confirmed. Check the platform before creating another post.';
      case 'failed': {
        // Publish responses may omit deliveries; fetch their actionable error details.
        if (!(post['deliveries'] as unknown[]).length) {
          try {
            post = normalizeSocialPost(await firstValueFrom(this.outreach.getSocialPostStatus(organizationId, postId)));
          } catch {
            // Retain the saved post even when loading error details fails.
          }
        }
        throw new Error(socialPublicationError(post));
      }
      default: return 'Publication is still processing. Open Status to continue checking and complete publication.';
    }
  }

  get instagramSelected(): boolean {
    return this.socialForm.controls.platforms.value.includes('instagram');
  }

  get linkedinSelected(): boolean {
    return this.socialForm.controls.platforms.value.includes('linkedin');
  }

  get xSelected(): boolean {
    return this.socialForm.controls.platforms.value.includes('x');
  }

  get tiktokSelected(): boolean {
    return this.socialForm.controls.platforms.value.includes('tiktok');
  }

  get xContentLength(): number {
    return (this.socialForm.controls.content.value ?? '').length;
  }

  get linkedinContentLength(): number {
    return (this.socialForm.controls.content.value ?? '').length;
  }

  private readonly profileZone = organizationDisplayZone(() => this.organizationId());
  readonly localTimestamp = (field: string, row: Record<string, unknown>) =>
    organizationDateTime(row[field], this.profileZone(), field === 'due_date');

  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.smsView.set(params.get('tab') || 'scheduled');
    });
    this.channel.set(
      this.route.snapshot.data['channel'] === 'sms' ||
        this.route.snapshot.queryParamMap.get('channel') === 'sms'
        ? 'sms'
        : 'social',
    );
    const tab = this.route.snapshot.queryParamMap.get('tab');
    this.socialTab.set(tab === 'composer' ? 1 : tab === 'posts' ? 2 : 0);
    if (this.route.snapshot.queryParamMap.get('channel') === 'email') {
      void this.router.navigateByUrl(this.crmPath('/crm/email-marketing'));
      return;
    }
    if (this.route.snapshot.data['callback']) {
      this.completeCallback();
      return;
    }
    if (this.channel() === 'social') this.loadSocial();
  }

  selectChannel(event: SelectEventArgs): void {
    const routes = {
      0: this.crmPath('/crm/email-marketing'),
      1: this.crmPath('/crm/sms'),
      2: this.crmPath('/crm/socialplatforms'),
    } as const;
    const route = routes[event.selectedIndex as keyof typeof routes];
    if (route && this.router.url.split('?')[0] !== route) {
      void this.router.navigateByUrl(route);
    }
  }

  selectSocialTab(event: SelectEventArgs): void {
    this.socialTab.set(event.selectedIndex ?? 0);
    if (this.socialTab() === 2) this.loadSocial();
  }

  openSocialTab(index: number): void {
    this.socialTab.set(index);
    if (index === 2) this.loadSocial();
  }

  loadSocial(): void {
    const id = this.organizationId();
    if (!id) return this.setStatus('error', 'No organization context is available.');
    forkJoin({
      connections: this.outreach.getSocialConnections(id),
      posts: this.outreach.getSocialPosts(id),
    }).subscribe({
      next: ({ connections, posts }) => {
        this.connections.set(
          arrayFromApi<Record<string, unknown>>(
            connections,
            'social_connections',
            'connections',
            'items',
          ).map((c) => ({
            ...c,
            account_name:
              c['display_name'] || c['account_name'] || c['page_name'] || 'Connected Account',
          })),
        );
        this.socialPosts.set(
          arrayFromApi<Record<string, unknown>>(posts, 'social_posts', 'posts', 'items').map(
            normalizeSocialPost,
          ),
        );
      },
      error: (error) =>
        this.setStatus('error', this.errorMessage(error, 'Unable to load social media data.')),
    });
  }

  connectionFor(platform: string): Record<string, unknown> | undefined {
    return this.connections().find(
      (item) =>
        `${item['platform'] || ''}`.toLowerCase() === platform &&
        `${item['status'] || 'connected'}`.toLowerCase() !== 'disconnected',
    );
  }

  connect(platform: string): void {
    const id = this.organizationId();
    if (!id) return;
    const redirectUri = `${window.location.origin}/social/connections/callback`;
    sessionStorage.setItem('connecting_social_platform', platform);
    this.outreach.authorizeSocialConnection(id, platform, redirectUri).subscribe({
      next: (response) => {
        const url = `${response['authorization_url'] || response['url'] || ''}`;
        if (url) {
          if (['tiktok', 'linkedin', 'x'].includes(platform))
            sessionStorage.setItem(
              'connecting_social_state',
              new URL(url).searchParams.get('state') || '',
            );
          window.location.assign(url);
        } else this.setStatus('error', 'The authorization URL was not returned.');
      },
      error: (error) =>
        this.setStatus('error', this.errorMessage(error, `Unable to connect ${platform}.`)),
    });
  }

  async disconnect(connection: Record<string, unknown>, platformName: string): Promise<void> {
    const id = this.organizationId();
    const connectionId = crmId(connection, 'social_connection_id', 'id');
    if (!id || !connectionId || !(await confirmAction(`Disconnect ${platformName}?`, { cssClass: 'platform-dialog-accent-header' }))) return;
    this.outreach.disconnectSocialConnection(id, connectionId).subscribe({
      next: () => {
        this.setStatus('info', `${platformName} disconnected.`);
        this.loadSocial();
      },
      error: (error) =>
        this.setStatus('error', this.errorMessage(error, 'Unable to disconnect the account.')),
    });
  }

  saveSocialPost(): void {
    this.submitSocial(false);
  }
  publishSocialForm(): void {
    this.submitSocial(true);
  }

  private async submitSocial(publish: boolean): Promise<void> {
    if (this.socialBusy()) return;
    if (this.socialForm.invalid) {
      this.socialForm.markAllAsTouched();
      return this.setStatus('error', 'Post content and at least one platform are required.');
    }
    const id = this.organizationId();
    if (!id) return;
    const value = this.socialForm.getRawValue();
    if (value.scheduled) return this.setStatus('error', 'Scheduled delivery is not enabled. Use Publish now.');
    if (value.platforms.includes('instagram')) {
      const imageError = instagramImageUrlError(value.image_url || '');
      if (imageError) return this.setStatus('error', imageError);
    }

    if (value.platforms.includes('x')) {
      const postText = (value.content?.trim() ?? '');
      if (postText.length > this.X_CHAR_LIMIT) {
        return this.setStatus(
          'error',
          `X posts cannot exceed ${this.X_CHAR_LIMIT} characters. Your post is ${postText.length} characters long.`,
        );
      }
    }
    if (value.platforms.includes('linkedin')) {
      const postText = (value.content?.trim() ?? '');
      if (postText.length > this.LINKEDIN_CHAR_LIMIT) {
        return this.setStatus(
          'error',
          `LinkedIn posts cannot exceed ${this.LINKEDIN_CHAR_LIMIT} characters. Your post is ${postText.length} characters long.`,
        );
      }
    }
    if (value.platforms.some(platform => !['facebook', 'instagram', 'threads'].includes(platform)))
      return this.setStatus('error', 'Use the dedicated X, LinkedIn or TikTok composer.');
    const metaSocial = value.platforms.map(platform => ({
      platform,
      connection_id: value.meta_connections[platform as 'facebook' | 'instagram' | 'threads'] || '',
      facebook_page_id: platform === 'facebook' ? value.facebook_page_id || '' : '',
      ...(value.image_url?.trim() ? { image_url: value.image_url.trim() } : {}),
    }));
    const payload = {
      ...this.editingMetadata,
      status: 'draft',
      resource_type: value.resource_type?.trim() || undefined,
      resource_id: value.resource_id?.trim() || undefined,
      outreach_item_id: value.outreach_item_id?.trim() || undefined,
      content: value.content?.trim(),
      destination_url: value.destination_url?.trim() || '',
      platforms: value.platforms,
      meta_social: metaSocial,
    };
    const postId = this.editingPostId();
    this.socialBusy.set(true);
    try {
      const saved = normalizeSocialPost(
        await firstValueFrom(
          postId
            ? this.outreach.updateSocialPost(id, postId, payload)
            : this.outreach.createSocialPost(id, payload),
        ),
      );
      const savedId = crmId(saved, 'social_post_id', 'id') || postId;
      // Keep the saved ID when a later publish/schedule fails, so retry updates the same draft.
      if (savedId) this.editingPostId.set(savedId);
      if (!publish) {
        this.finishSocial('Post draft saved.');
        return;
      }
      if (!savedId) {
        this.setStatus(
          'error',
          'The draft was saved without a post ID. Refresh Posts before publishing.',
        );
        return;
      }
      const result = await firstValueFrom(this.outreach.publishSocialPost(id, savedId));
      this.finishSocial(await this.finishPublication(id, savedId, result));
    } catch (error) {
      this.setStatus(
        'error',
        this.errorMessage(error, 'Unable to save or publish the post. Your draft is retained.'),
      );
    } finally {
      this.socialBusy.set(false);
    }
  }

  async editSocialPost(post: Record<string, unknown>): Promise<void> {
    if (this.socialBusy()) return;
    const postId = crmId(post, 'social_post_id', 'id');
    if (!postId) return;
    this.socialBusy.set(true);
    try {
      const value = normalizeSocialPost(
        await firstValueFrom(this.outreach.getSocialPost(this.organizationId(), postId)),
      );
      this.editingPostId.set(postId);
      this.editingMetadata = {
        resource_type: value['resource_type'],
        resource_id: value['resource_id'],
        outreach_item_id: value['outreach_item_id'],
      };
      const meta = (value['meta_social'] || []) as Record<string, string>[];
      const selectedConnection = (platform: string) => meta.find(option => option['platform'] === platform)?.['connection_id'] || '';
      const date = value['scheduled_date_utc']
        ? new Date(String(value['scheduled_date_utc']))
        : null;
      this.socialForm.patchValue({
        resource_type: String(value['resource_type'] || ''),
        resource_id: String(value['resource_id'] || ''),
        outreach_item_id: String(value['outreach_item_id'] || ''),
        content: String(value['content'] || ''),
        destination_url: String(value['destination_url'] || ''),
        image_url: meta.find(option => option['image_url'])?.['image_url'] || '',
        facebook_page_id: meta.find(option => option['platform'] === 'facebook')?.['facebook_page_id'] || '',
        meta_connections: { facebook: selectedConnection('facebook'), instagram: selectedConnection('instagram'), threads: selectedConnection('threads') },
        platforms: Array.isArray(value['platforms']) ? (value['platforms'] as string[]) : [],
        scheduled: false,
        scheduled_at: date && Number.isFinite(date.getTime()) ? date : null,
      });
      this.socialTab.set(1);
    } catch (error) {
      this.setStatus('error', this.errorMessage(error, 'Unable to load post.'));
    } finally {
      this.socialBusy.set(false);
    }
  }

  async publishExisting(post: Record<string, unknown>): Promise<void> {
    if (!(await confirmAction('Publish this post now?', { cssClass: 'platform-dialog-accent-header' }))) return;
    await this.runPostAction(post, 'publish');
  }
  async cancelSocialPost(post: Record<string, unknown>): Promise<void> {
    if (!(await confirmAction('Cancel this post?', { cssClass: 'platform-dialog-accent-header' }))) return;
    await this.runPostAction(post, 'cancel');
  }
  private async runPostAction(
    post: Record<string, unknown>,
    action: 'publish' | 'cancel',
  ): Promise<void> {
    const id = this.organizationId();
    const postId = crmId(post, 'social_post_id', 'id');
    if (!id || !postId || this.socialBusy()) return;
    this.socialBusy.set(true);
    try {
      const response = await firstValueFrom(
        action === 'publish'
          ? this.outreach.publishSocialPost(id, postId)
          : this.outreach.cancelSocialPost(id, postId),
      );
      this.finishSocial(action === 'publish' ? await this.finishPublication(id, postId, response) : 'Post cancelled.');
    } catch (error) {
      this.setStatus('error', this.errorMessage(error, 'Unable to ' + action + ' the post.'));
    } finally {
      this.socialBusy.set(false);
    }
  }
  async viewPostDetails(post: Record<string, unknown>, analytics = false): Promise<void> {
    const id = this.organizationId();
    const postId = crmId(post, 'social_post_id', 'id');
    if (!id || !postId || this.socialBusy()) return;
    this.socialBusy.set(true);
    try {
      const result = await firstValueFrom(
        analytics
          ? this.outreach.getSocialPostAnalytics(id, postId)
          : this.outreach.getSocialPostStatus(id, postId),
      );
      this.details.set(
        analytics
          ? { ...objectFromApi(result), ...normalizeSocialPost(result) }
          : normalizeSocialPost(result),
      );
      this.detailsTitle.set(analytics ? 'Post Analytics' : 'Post Status & Deliveries');
    } catch (error) {
      this.setStatus('error', this.errorMessage(error, 'Unable to load post details.'));
    } finally {
      this.socialBusy.set(false);
    }
  }
  engagementMetrics(): Record<string, unknown> | null {
    const value = this.details()?.['engagement'];
    return value && typeof value === 'object' ? socialRecord(value) : null;
  }
  engagementAmounts(): string {
    const amounts = this.engagementMetrics()?.['amount_raised_by_currency'];
    if (!amounts || typeof amounts !== 'object') return '0';
    return (
      Object.entries(amounts)
        .map(([currency, amount]) => Number(amount).toFixed(2) + ' ' + currency.toUpperCase())
        .join(', ') || '0'
    );
  }
  detailRows(key: string): Record<string, unknown>[] {
    const value = this.details()?.[key];
    return Array.isArray(value) ? value.map(socialRecord) : [];
  }
  resetSocialForm(): void {
    this.editingPostId.set('');
    this.editingMetadata = {};
    this.facebookPageRevision++;
    this.facebookPages.set([]);
    this.facebookPagesBusy.set(false);
    this.socialForm.reset({
      image_url: '',
      facebook_page_id: '',
      meta_connections: { facebook: '', instagram: '', threads: '' },
      resource_type: '',
      resource_id: '',
      outreach_item_id: '',
      content: '',
      destination_url: '',
      platforms: [],
      scheduled: false,
      scheduled_at: null,
    });
  }

  private completeCallback(): void {
    const params = this.route.snapshot.queryParamMap;
    const providerError =
      params.get('error_description') || params.get('error') || params.get('error_message');
    if (providerError)
      return this.setStatus('error', 'Social authorization cancelled or failed: ' + providerError);
    const id = this.organizationId();
    const code = params.get('code') || '';
    const state = params.get('state') || '';
    const platform = socialCallbackPlatform(
      state,
      params.get('platform') || sessionStorage.getItem('connecting_social_platform') || '',
    );
    if (!id || !code || !platform)
      return this.setStatus('error', 'Organization, platform, or authorization code is missing. Please reconnect the account.');
    if (['tiktok', 'linkedin', 'x'].includes(platform)) {
      const savedState = sessionStorage.getItem('connecting_social_state');
      if (!state || state !== savedState)
        return this.setStatus('error', 'Social authorization does not match this browser session. Please reconnect.');
    }
    const redirectUri = window.location.origin + window.location.pathname;
    this.outreach.completeSocialCallback(id, platform, code, redirectUri, state).subscribe({
      next: () => {
        sessionStorage.removeItem('connecting_social_platform');
        sessionStorage.removeItem('connecting_social_state');
        void this.router.navigateByUrl(this.crmPath('/crm/socialplatforms'));
      },
      error: (error) => this.setStatus('error', this.errorMessage(error, 'Unable to complete the social connection.')),
    });
  }

  private finishSocial(message: string): void {
    this.setStatus('info', message);
    this.resetSocialForm();
    this.socialTab.set(2);
    this.loadSocial();
  }
  organizationId(): string {
    const session = this.sessions.session();
    return (this.support ? this.support.organizationId : organizationIdFor(session));
  }
  private setStatus(type: 'info' | 'error', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
  private errorMessage(error: unknown, fallback: string): string {
    const value = error as { error?: { message?: string; Message?: string }; message?: string };
    return value?.error?.message?.trim() || value?.error?.Message?.trim() || value?.message || fallback;
  }
}
