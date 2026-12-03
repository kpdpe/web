vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CrmOutreachService } from './crm-outreach.service';
import { TikTokComposerComponent } from './tiktok-composer.component';
import { tikTokPublishingModes } from './social-post.model';

function connection(scopes = 'video.upload'): Record<string, unknown> {
  return {
    social_connection_id: 'tiktok-1', platform: 'tiktok', status: 'connected',
    granted_scopes: scopes, token_expires_date_utc: new Date(Date.now() + 3600_000).toISOString(),
    display_name: 'Nonprofit',
  };
}

describe('TikTok publishing capabilities', () => {
  it('offers only explicitly granted publishing modes', () => {
    expect(tikTokPublishingModes(connection('user.info.basic'))).toEqual([]);
    expect(tikTokPublishingModes(connection('video.upload.extra'))).toEqual([]);
    expect(tikTokPublishingModes(connection('video.publish')).map(mode => mode.value)).toEqual([false]);
    expect(tikTokPublishingModes(connection('video.upload')).map(mode => mode.value)).toEqual([true]);
    expect(tikTokPublishingModes(connection('user.info.basic,\tvideo.publish\nvideo.upload')).map(mode => mode.value)).toEqual([false, true]);
  });

  it('fails closed for unusable connections and unknown or near-expired tokens', () => {
    for (const status of ['disconnected', 'expired', 'error', '']) {
      expect(tikTokPublishingModes({ ...connection(), status })).toEqual([]);
    }
    for (const expiry of [null, '', 'invalid', new Date(Date.now() - 1000).toISOString(),
      new Date(Date.now() + 30_000).toISOString()]) {
      expect(tikTokPublishingModes({ ...connection(), token_expires_date_utc: expiry })).toEqual([]);
    }
  });
});

describe('TikTok inbox composer', () => {
  let composer: TikTokComposerComponent;
  let service: Record<string, ReturnType<typeof vi.fn>>;

  beforeEach(() => {
    service = {
      getSocialConnection: vi.fn(() => of({ social_connection: connection(), tiktok_creator_info: null })),
      createSocialPost: vi.fn(() => of({ social_post_id: 'post-1' })),
      publishSocialPost: vi.fn(() => of({ status: 'queued' })),
      getSocialPostStatus: vi.fn(() => of({ status: 'sent_to_inbox' })),
    };
    TestBed.configureTestingModule({ providers: [{ provide: CrmOutreachService, useValue: service }] });
    composer = TestBed.runInInjectionContext(() => new TikTokComposerComponent());
    composer.organizationId = 'org-1';
    composer.connection = connection();
    composer.videoUrl = 'https://stage.gogiveanywhere.com/video.mp4';
  });

  afterEach(() => composer.ngOnDestroy());

  it('previews and sends an upload-only video without creator settings or privacy', async () => {
    await composer.prepare();
    expect(composer.preview()).toBe(composer.videoUrl);
    expect(composer.creator()).toBeNull();
    expect(composer.inbox).toBe(true);
    composer.videoLoaded({ target: { duration: 600 } } as unknown as Event);
    composer.consent = true;
    await composer.publish();
    expect(service['createSocialPost']).toHaveBeenCalledWith('org-1', expect.objectContaining({
      tiktok: expect.objectContaining({ send_to_inbox: true, duration_seconds: 600, consent: true }),
    }));
    expect(composer.message()).toContain('inbox');
  });

  it('rejects inbox videos over ten minutes', async () => {
    await composer.prepare();
    composer.videoLoaded({ target: { duration: 601 } } as unknown as Event);
    composer.consent = true;
    await composer.publish();
    expect(service['createSocialPost']).not.toHaveBeenCalled();
  });

  it('blocks expired access and an unauthorized mode before creating a post', async () => {
    await composer.prepare();
    composer.duration = 15;
    composer.consent = true;
    composer.inbox = false;
    composer.privacy = 'SELF_ONLY';
    await composer.publish();
    expect(service['createSocialPost']).not.toHaveBeenCalled();
    composer.inbox = true;
    composer.connection = { ...connection(), token_expires_date_utc: new Date(0).toISOString() };
    await composer.publish();
    expect(service['createSocialPost']).not.toHaveBeenCalled();
  });

  it('uses refreshed scopes and refuses to prepare when access was removed', async () => {
    service['getSocialConnection'].mockReturnValue(of({ social_connection: connection('user.info.basic') }));
    await composer.prepare();
    expect(composer.preview()).toBe('');
    expect(composer.message()).toContain('Reconnect');
  });

  it('requires creator settings for direct posting', async () => {
    service['getSocialConnection'].mockReturnValue(of({ social_connection: connection('video.publish') }));
    await composer.prepare();
    expect(composer.preview()).toBe('');
    expect(composer.message()).toContain('creator settings');
  });
});
