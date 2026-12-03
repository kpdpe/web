import { defaultChannelImage, imagePublicationBlocked, isChannelPublishAction, recommendationImageData } from '../../shared/image-field/recommendation-image-policy';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { RecommendationImageComponent as CampaignRecommendationCardComponent } from '../../shared/image-field/recommendation-image.component';
import { CampaignService } from './campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { DEFAULT_CAMPAIGN_IMAGE } from './campaign-image-readiness';
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {} }));

describe('Campaign image publication readiness', () => {
  const getStatus = vi.fn();
  let card: CampaignRecommendationCardComponent;
  beforeEach(() => {
    vi.useFakeTimers();
    getStatus.mockReset();
    TestBed.configureTestingModule({ providers: [
      { provide: CampaignService, useValue: { getCampaignRecommendationStatus: getStatus } },
      { provide: AuthSessionService, useValue: { session: () => ({ organizationId: 'org', accountId: 'org', accountType: 'organization' }) } },
    ] });
    card = TestBed.runInInjectionContext(() => new CampaignRecommendationCardComponent());
  });
  afterEach(() => { card.ngOnDestroy(); vi.useRealTimers(); });
  for (const channel of ['campaign', 'event', 'raffle', 'auction', 'workshop', 'store']) {
    it(`${channel}: blocks requested pending artwork, allows intermediate steps, and falls back on timeout`, async () => {
      card.channel = channel;
      card.data = { result: { recommendation_id: 'rec', image_status: 'pending' } };
      getStatus.mockReturnValue(of({ image_status: 'pending' }));
      card.ngOnChanges();
      expect(card.imageReady).toBe(false);
      expect(imagePublicationBlocked(card.data, false)).toBe(true);
      expect(isChannelPublishAction({ action_type: `generate_${channel}_draft` })).toBe(false);
      expect(isChannelPublishAction({ action_type: `publish_${channel}` })).toBe(true);
      expect(isChannelPublishAction({ action_type: `approve_${channel}_draft` })).toBe(true);
      await vi.advanceTimersByTimeAsync(600000);
      expect(card.imageReady).toBe(true);
      expect(card.displayedImage).toBe(defaultChannelImage(channel));
      expect(imagePublicationBlocked(card.data, card.imageReady)).toBe(false);
    });
    it(`${channel}: preserves a loaded image and never requests generation when explicitly not requested`, async () => {
      card.channel = channel;
      card.data = { result: { recommendation_id: 'rec', image_status: 'not_requested', image_url: 'https://example.org/upload.png' } };
      card.ngOnChanges();
      expect(card.imageReady).toBe(true);
      expect(card.displayedImage).toBe('https://example.org/upload.png');
      expect(getStatus).not.toHaveBeenCalled();
    });
  }
  it('retains the recommendation ID and image state on nested draft records', () => {
    const data = { draft: { extracted_parameters: { recommendation_id: 'rec', image_status: 'pending' } } };
    expect(recommendationImageData(data)['recommendation_id']).toBe('rec');
    expect(imagePublicationBlocked(data, false)).toBe(true);
  });
  it('allows default artwork immediately when no image was requested' , () => {
    card.data = { name: 'Campaign' };
    card.ngOnChanges();
    expect(card.imageReady).toBe(true);
    expect(getStatus).not.toHaveBeenCalled();
  });
  it('waits for actual generated image display and ignores the placeholder load', async () => {
    card.data = { recommendation_id: 'rec' };
    getStatus.mockReturnValueOnce(of({ image_status: 'pending' }))
      .mockReturnValue(of({ image_status: 'generated', images: [{ image_url: 'https://example.org/campaign.png' }] }));
    card.ngOnChanges();
    card.onImageLoaded({ target: { naturalWidth: 100, getAttribute: () => DEFAULT_CAMPAIGN_IMAGE } } as unknown as Event);
    expect(card.imageReady).toBe(false);
    await vi.advanceTimersByTimeAsync(3000);
    expect(card.displayedImage).toBe('https://example.org/campaign.png');
    expect(card.imageReady).toBe(false);
    card.onImageLoaded({ target: { naturalWidth: 100, getAttribute: () => card.displayedImage } } as unknown as Event);
    expect(card.imageReady).toBe(true);
  });
  it.each(['failed', 'timed_out'])('allows the default image after generation is %s', async status => {
    card.data = { recommendation_id: 'rec' };
    getStatus.mockReturnValue(of({ image_status: status }));
    card.ngOnChanges();
    await vi.advanceTimersByTimeAsync(0);
    expect(card.useDefaultImage()).toBe(true);
    expect(card.imageReady).toBe(true);
    expect(card.displayedImage).toBe(DEFAULT_CAMPAIGN_IMAGE);
  });
  it('falls back on a status request error without blocking publication forever', async () => {
    card.data = { recommendation_id: 'rec' };
    getStatus.mockReturnValue(throwError(() => new Error('offline')));
    card.ngOnChanges();
    await vi.advanceTimersByTimeAsync(0);
    expect(card.imageReady).toBe(true);
    expect(card.useDefaultImage()).toBe(true);
  });
  it('times out a generated image that never finishes loading', async () => {
    card.data = { recommendation_id: 'rec', image_url: 'https://example.org/slow.png' };
    card.ngOnChanges();
    expect(card.imageReady).toBe(false);
    await vi.advanceTimersByTimeAsync(30000);
    expect(card.useDefaultImage()).toBe(true);
    expect(card.imageReady).toBe(true);
  });
});
