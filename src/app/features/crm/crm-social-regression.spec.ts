vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class { } }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class { } }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class { } }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class { } }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class { } }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class { } }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class { } }));
import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { CrmOutreachService } from './crm-outreach.service';
import { CrmOutreachPage } from './crm-outreach.page';
import { normalizeSocialPost, socialCallbackPlatform } from './social-post.model';
describe('CRM social regression', () => {
  let page: CrmOutreachPage; let http: HttpTestingController;
  const req = (method: string, path: string) => http.expectOne(r => r.method === method && r.url.endsWith(path));
  beforeEach(() => { TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), { provide: ApiClientService, useFactory: () => new ApiClientService(TestBed.inject(HttpClient)) }, { provide: CrmOutreachService, useFactory: () => new CrmOutreachService(TestBed.inject(ApiClientService)) }, { provide: ActivatedRoute, useValue: { snapshot: { data: {}, queryParamMap: convertToParamMap({}) } } }, { provide: Router, useValue: { navigateByUrl: vi.fn() } }, { provide: AuthSessionService, useValue: { session: () => ({ organizationId: 'org-1', accountType: 'staff', accountId: 'staff-1' }) } }] }); http = TestBed.inject(HttpTestingController); page = TestBed.runInInjectionContext(() => new CrmOutreachPage()); });
  afterEach(() => http.verify());
  it('selects a publish-capable TikTok connection instead of an unusable one', () => {
    const active = {
      platform: 'tiktok', status: 'connected', granted_scopes: 'video.upload',
      token_expires_date_utc: new Date(Date.now() + 3600_000).toISOString(),
    };
    page.connections.set([{ ...active, granted_scopes: 'user.info.basic' }]);
    expect(page.tiktokConnection).toBeUndefined();
    page.connections.set([{ ...active, status: 'expired' }, active]);
    expect(page.tiktokConnection).toBe(active);
  });
  it('saves a draft and loads saved content/platforms for editing', async () => {
    page.socialForm.patchValue({ content: 'Our event', platforms: ['facebook', 'instagram'], destination_url: 'https://example.org/event', image_url: 'https://example.org/image.jpg', resource_type: 'event', resource_id: 'event-1' });
    page.saveSocialPost(); const post = req('POST', 'organization/org-1/social/posts'); expect(post.request.body).toMatchObject({ organization_id: 'org-1', content: 'Our event', platforms: ['facebook', 'instagram'], resource_id: 'event-1' });
    post.flush({ SocialPost: { SocialPostID: 'post-1' } }); await Promise.resolve();
    req('GET', 'social/connections?organization_id=org-1').flush([]); req('GET', 'social/posts?organization_id=org-1').flush([{ SocialPostID: 'post-1', Content: 'Our event', Platforms: ['facebook', 'instagram'] }]);
    expect(page.socialPosts()[0]['content']).toBe('Our event');
    const edit = page.editSocialPost(page.socialPosts()[0]); req('GET', 'social/posts/post-1?organization_id=org-1').flush({ SocialPostID: 'post-1', Content: 'Our event', Platforms: ['facebook', 'instagram'], DestinationUrl: 'https://example.org/event', MetaSocial: [{ platform: 'instagram', image_url: 'https://example.org/image.jpg' }], ResourceID: 'event-1', ScheduledPublishDateUTC: '2030-01-01T12:00:00Z' }); await edit;
    expect(page.socialForm.controls.platforms.value).toEqual(['facebook', 'instagram']); expect(page.socialForm.controls.destination_url.value).toBe('https://example.org/event'); expect(page.socialForm.controls.scheduled.value).toBe(false);
    page.socialForm.patchValue({ content: 'Updated event' }); page.saveSocialPost(); const update = req('PUT', 'social/posts/post-1'); expect(update.request.body).toMatchObject({ resource_id: 'event-1', content: 'Updated event' }); update.flush({ social_post_id: 'post-1' }); await Promise.resolve();
    req('GET', 'social/connections?organization_id=org-1').flush([]); req('GET', 'social/posts?organization_id=org-1').flush([{ social_post_id: 'post-1', content: 'Updated event', platforms: ['facebook', 'instagram'] }]); expect(page.socialPosts()[0]['content']).toBe('Updated event');
  });
  it('validates whitespace and schedule before writing a draft', () => {
    page.socialForm.patchValue({ content: '   ', platforms: ['facebook'] }); page.saveSocialPost(); http.expectNone(r => r.method === 'POST');
    page.socialForm.patchValue({ content: 'Valid', scheduled: true, scheduled_at: new Date(0) }); page.publishSocialForm(); http.expectNone(r => r.method === 'POST');
  });
  it('rejects unsupported scheduling before saving anything', () => {
    page.socialForm.patchValue({ content: 'Draft', platforms: ['threads'], scheduled: true, scheduled_at: new Date('2030-01-01') });
    page.publishSocialForm();
    http.expectNone(r => r.method === 'POST');
    expect(page.statusMessage()).toContain('not enabled');
  });
  it('sends image, account and Page settings separately from the campaign link', async () => {
    page.socialForm.patchValue({ content: 'Campaign', platforms: ['instagram', 'facebook'],
      image_url: 'https://example.org/image.jpg', destination_url: 'https://example.org/give',
      facebook_page_id: 'page-1', meta_connections: { facebook: 'fb-1', instagram: 'ig-1' } });
    page.saveSocialPost();
    const create = req('POST', 'organization/org-1/social/posts');
    expect(create.request.body).toMatchObject({ destination_url: 'https://example.org/give', meta_social: [
      { platform: 'instagram', connection_id: 'ig-1', image_url: 'https://example.org/image.jpg' },
      { platform: 'facebook', connection_id: 'fb-1', facebook_page_id: 'page-1' },
    ] });
    create.flush({ social_post: { SocialPostID: 'new-post' } });
    await Promise.resolve();
    req('GET', 'social/connections?organization_id=org-1').flush([]);
    req('GET', 'social/posts?organization_id=org-1').flush([]);
  });
  it('requires an Instagram image before saving', () => {
    page.socialForm.patchValue({ content: 'Caption', platforms: ['instagram'] });
    page.saveSocialPost();
    http.expectNone(r => r.method === 'POST');
    expect(page.statusMessage()).toContain('JPEG');
  });
  it('loads Page choices for the selected Facebook connection', async () => {
    page.socialForm.controls.meta_connections.controls.facebook.setValue('fb-1');
    const load = page.loadFacebookPages();
    req('GET', 'social/connections/fb-1?organization_id=org-1').flush({ facebook_pages: [{ ID: '123', Name: 'Charity' }] });
    await load;
    expect(page.facebookPages()).toEqual([{ id: '123', name: 'Charity' }]);
    expect(page.facebookPagesBusy()).toBe(false);
  });
  it('preserves delivery details on an enveloped status response', () => {
    const response = normalizeSocialPost({ social_post: { SocialPostID: 'p', Status: 'publishing' },
      deliveries: [{ Platform: 'instagram', Status: 'processing' }] });
    expect(response['deliveries']).toHaveLength(1);
    expect(response['status']).toBe('publishing');
  });
  it('loads real status and analytics endpoints', async () => {
    let load = page.viewPostDetails({ social_post_id: 'post-1' }); req('GET', 'social/posts/post-1/status?organization_id=org-1').flush({ social_post: { Status: 'failed', ErrorMessage: 'Provider failure' }, Deliveries: [{ platform: 'facebook', status: 'failed' }] }); await load;
    expect(page.details()?.['error_message']).toBe('Provider failure'); expect(page.detailRows('deliveries')).toHaveLength(1);
    load = page.viewPostDetails({ social_post_id: 'post-1' }, true); req('GET', 'social/posts/post-1/analytics?organization_id=org-1').flush({ total_clicks: 12, platform_metrics: [{ platform: 'facebook', clicks: 12 }] }); await load; expect(page.details()?.['total_clicks']).toBe(12);
  });
  it('normalizes provider state and response aliases with Threads support', () => {
    expect(socialCallbackPlatform(btoa(JSON.stringify({ platform: 'instagram' })), '')).toBe('instagram'); expect(socialCallbackPlatform('threads', '')).toBe('threads');
    expect(normalizeSocialPost({ data: { ID: 'p', Content: 'Text', Status: ' Published ', ScheduledDateUTC: '2030-01-01' } })).toMatchObject({ id: 'p', content: 'Text', status: 'published', scheduled_date_utc: '2030-01-01' });
    expect(page.publishingPlatforms.map(p => p.id)).toEqual(['facebook', 'instagram', 'threads']);
    expect(page.connectionPlatforms.map(p => p.id)).toContain('x');
  });

  it('includes linkedin in connectionPlatforms and resolves linkedin callback state', () => {
    // LinkedIn must appear in the connection list so the Connect button is rendered.
    expect(page.connectionPlatforms.map(p => p.id)).toContain('linkedin');
    // LinkedIn is intentionally absent from the general-form platforms multi-select;
    // it uses the dedicated TextSocialComposerComponent path instead.
    expect(page.publishingPlatforms.map(p => p.id)).not.toContain('linkedin');
    // Callback platform detection must recognise a base64-encoded JSON state.
    expect(socialCallbackPlatform(btoa(JSON.stringify({ platform: 'linkedin' })), '')).toBe('linkedin');
    // Plain platform name in state also resolves correctly.
    expect(socialCallbackPlatform('linkedin', '')).toBe('linkedin');
  });

  it('rejects linkedin posts that exceed the 3000-character limit', () => {
    const longContent = 'A'.repeat(3001);
    page.socialForm.patchValue({ content: longContent, platforms: ['linkedin'] });
    page.publishSocialForm();
    // No API call should be made when the content is over the LinkedIn limit.
    http.expectNone(r => r.method === 'POST');
    expect(page.statusMessage()).toContain('3000');
    expect(page.statusType()).toBe('error');
  });

  it('polls a processing publication to confirmed completion without resending', async () => {
    vi.useFakeTimers();
    try {
      page.socialForm.patchValue({ content: 'Hello', platforms: ['threads'] });
      page.publishSocialForm();
      req('POST', 'organization/org-1/social/posts').flush({ social_post: { SocialPostID: 'p' } });
      await Promise.resolve();
      req('POST', 'social/posts/p/publish').flush({ social_post: { SocialPostID: 'p', Status: 'publishing' } });
      await Promise.resolve();
      await vi.advanceTimersByTimeAsync(2000);
      req('GET', 'social/posts/p/status?organization_id=org-1').flush({ social_post: { SocialPostID: 'p', Status: 'published' } });
      await vi.advanceTimersByTimeAsync(0);
      req('GET', 'social/connections?organization_id=org-1').flush([]);
      req('GET', 'social/posts?organization_id=org-1').flush([]);
      http.expectNone(r => r.method === 'POST');
      expect(page.statusMessage()).toBe('Post published.');
      expect(page.socialBusy()).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });
  it('does not claim success for an HTTP 200 business error', async () => {
    page.socialForm.patchValue({ content: 'Hello', platforms: ['threads'] });
    page.saveSocialPost();
    req('POST', 'organization/org-1/social/posts').flush({ status: 'failed' });
    await Promise.resolve();
    expect(page.statusType()).toBe('error');
    expect(page.editingPostId()).toBe('');
  });});
