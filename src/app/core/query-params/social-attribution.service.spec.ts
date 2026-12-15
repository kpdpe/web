import { Subject } from 'rxjs';
import { DefaultUrlSerializer, NavigationEnd, NavigationStart, Router } from '@angular/router';
import { SocialAttributionService, withSocialPostId } from './social-attribution.service';

const postId = '11111111-2222-4333-8444-555555555555';
const otherPostId = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee';

describe('Social attribution', () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('retains a landing ID through navigation without query parameters and a reload', () => {
    const events = new Subject<NavigationEnd | NavigationStart>();
    const serializer = new DefaultUrlSerializer();
    const service = new SocialAttributionService();
    service.initialize({
      url: '/',
      events,
      parseUrl: (url: string) => serializer.parse(url),
    } as unknown as Router);
    events.next(new NavigationStart(1, '/home?socialpostid=' + postId));
    events.next(new NavigationEnd(1, '/home?socialpostid=' + postId, '/home'));
    events.next(new NavigationEnd(2, '/login', '/login'));
    expect(new SocialAttributionService().donationFields('campaign')).toEqual({
      social_post_id: postId,
    });
  });

  it('does not attribute another campaign and keeps URL queries and fragments', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1000);
    const service = new SocialAttributionService();
    service.capture(postId, 'campaign');
    expect(service.donationFields('other')).toEqual({});
    expect(
      service.checkoutUrl('https://example.org/give?payeraccountid=donor#payment', 'campaign'),
    ).toBe('https://example.org/give?payeraccountid=donor&socialpostid=' + postId + '&socialat=1000#payment');
  });

  it('rejects malformed IDs and replaces attribution on a different valid social link', () => {
    const service = new SocialAttributionService();
    service.capture('invalid');
    expect(service.donationFields('campaign')).toEqual({});
    service.capture(postId, 'campaign');
    service.capture(otherPostId, 'other');
    expect(service.donationFields('campaign')).toEqual({});
    expect(service.donationFields('other')).toEqual({ social_post_id: otherPostId });
  });

  it('expires attribution without extending it for copied internal query parameters', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000);
    const service = new SocialAttributionService();
    service.capture(postId);
    now.mockReturnValue(1000 + 23 * 60 * 60 * 1000);
    service.capture(postId);
    now.mockReturnValue(1000 + 24 * 60 * 60 * 1000);
    expect(service.donationFields('campaign')).toEqual({});
    expect(new SocialAttributionService().donationFields('campaign')).toEqual({});
  });

  it('passes saved pledge attribution independently of the current social link', () => {
    const service = new SocialAttributionService();
    service.capture(otherPostId);
    expect(withSocialPostId('https://example.org/pledge?data=10000#pay', postId)).toBe(
      'https://example.org/pledge?data=10000&socialpostid=' + postId + '#pay',
    );
    expect(withSocialPostId('https://example.org/pledge?data=10000', undefined)).toBe(
      'https://example.org/pledge?data=10000',
    );
  });
  it('keeps donation attribution working when browser storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Blocked');
    });
    const service = new SocialAttributionService();
    service.capture(postId);
    expect(service.donationFields('campaign')).toEqual({ social_post_id: postId });
  });
});


describe('Social click recording', () => {
  beforeEach(() => { sessionStorage.clear(); localStorage.clear(); });
  it('retries with the same event ID and carries it through checkout without duplicate navigation clicks', async () => {
    const events = new Subject<NavigationEnd | NavigationStart>();
    const serializer = new DefaultUrlSerializer();
    const service = new SocialAttributionService();
    const record = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(undefined);
    service.initialize({ url: '/', events, parseUrl: (url: string) => serializer.parse(url) } as unknown as Router, record);
    events.next(new NavigationStart(1, '/home?socialpostid=' + postId));
    await new Promise(resolve => setTimeout(resolve, 0));
    const first = record.mock.calls[0][0];
    events.next(new NavigationEnd(2, '/login', '/login'));
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(record.mock.calls[1][0]).toEqual(first);
    events.next(new NavigationEnd(3, '/home', '/home'));
    expect(record).toHaveBeenCalledTimes(2);
    const checkout = new URL(service.checkoutUrl('https://example.org/give', 'campaign'));
    expect(checkout.searchParams.get('socialclickid')).toBe(first.click_id);
    expect(checkout.searchParams.get('socialvisitorid')).toBe(first.visitor_id);
  });
});

describe('SMS attribution', () => {
  beforeEach(() => { sessionStorage.clear(); localStorage.clear(); });
  afterEach(() => vi.restoreAllMocks());
  it('replaces social attribution, survives login and hands off one click', async () => {
    const events = new Subject<NavigationStart>();
    const serializer = new DefaultUrlSerializer();
    const service = new SocialAttributionService();
    const smsClick = vi.fn().mockResolvedValue(undefined);
    service.capture(otherPostId, 'campaign');
    service.initialize({ url: '/', events, parseUrl: (url: string) => serializer.parse(url) } as unknown as Router, undefined, smsClick);
    events.next(new NavigationStart(1, '/give?campaignId=campaign&smsid=' + postId));
    await new Promise(resolve => setTimeout(resolve, 0));
    events.next(new NavigationStart(2, '/login'));
    expect(service.donationFields('campaign')).toEqual({ sms_message_id: postId });
    expect(new SocialAttributionService().donationFields('campaign')).toEqual({ sms_message_id: postId });
    expect(smsClick).toHaveBeenCalledTimes(1);
    const url = new URL(service.checkoutUrl('https://example.org/give?socialpostid=' + otherPostId, 'campaign'));
    expect(url.searchParams.get('socialpostid')).toBeNull();
    expect(url.searchParams.get('smsid')).toBe(postId);
    expect(url.searchParams.get('smsclickid')).toBe(smsClick.mock.calls[0][0].click_id);
    service.capture(otherPostId, 'campaign');
    expect(service.donationFields('campaign')).toEqual({ social_post_id: otherPostId });
  });
  it('preserves the 24-hour SMS window across app handoff and rejects another campaign', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000 + 23 * 3600000);
    const service = new SocialAttributionService();
    service.capture(postId, 'campaign', 'sms', 1000);
    expect(service.donationFields('other')).toEqual({});
    expect(new URL(service.checkoutUrl('https://example.org/give', 'campaign')).searchParams.get('smsat')).toBe('1000');
    now.mockReturnValue(1000 + 24 * 3600000);
    expect(service.donationFields('campaign')).toEqual({});
  });
});

describe('Social delivery tracking', () => {
  beforeEach(() => { sessionStorage.clear(); localStorage.clear(); });
  afterEach(() => vi.restoreAllMocks());

  it('preserves a delivery and original timestamp through checkout', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1000 + 23 * 3600000);
    const service = new SocialAttributionService();
    service.capture(postId, 'campaign', 'social', 1000, 'facebook-' + postId);
    const checkout = new URL(service.checkoutUrl('https://example.org/give', 'campaign'));
    expect(checkout.searchParams.get('socialdeliveryid')).toBe('facebook-' + postId);
    expect(checkout.searchParams.get('socialat')).toBe('1000');
  });

  it('records a different delivery of the same post as a new landing', async () => {
    const events = new Subject<NavigationStart>();
    const serializer = new DefaultUrlSerializer();
    const service = new SocialAttributionService();
    const record = vi.fn().mockResolvedValue(undefined);
    service.initialize({ url: '/', events, parseUrl: (url: string) => serializer.parse(url) } as unknown as Router, record);
    events.next(new NavigationStart(1, '/give?socialpostid=' + postId + '&socialdeliveryid=facebook-' + postId));
    await new Promise(resolve => setTimeout(resolve, 0));
    events.next(new NavigationStart(2, '/give?socialpostid=' + postId + '&socialdeliveryid=threads-' + postId));
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(record).toHaveBeenCalledTimes(2);
    expect(record.mock.calls[0][0].social_delivery_id).toBe('facebook-' + postId);
    expect(record.mock.calls[1][0].social_delivery_id).toBe('threads-' + postId);
    expect(record.mock.calls[1][0].click_id).not.toBe(record.mock.calls[0][0].click_id);
  });
});
