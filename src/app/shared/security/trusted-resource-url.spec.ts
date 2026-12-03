import { normalizeTrustedResourceUrl } from './trusted-resource-url';

describe('normalizeTrustedResourceUrl', () => {
  it('allows GiveAnywhere resource URLs', () => {
    expect(normalizeTrustedResourceUrl('https://stage.campaign.gogiveanywhere.com/campaign?organizationid=org-1')).toBe(
      'https://stage.campaign.gogiveanywhere.com/campaign?organizationid=org-1',
    );
  });

  it('normalizes YouTube watch URLs to embed URLs', () => {
    expect(normalizeTrustedResourceUrl('https://www.youtube.com/watch?v=abc123_X-y')).toBe('https://www.youtube.com/embed/abc123_X-y');
  });

  it('normalizes Vimeo URLs to player URLs', () => {
    expect(normalizeTrustedResourceUrl('https://vimeo.com/123456')).toBe('https://player.vimeo.com/video/123456');
  });

  it('rejects untrusted or executable URLs', () => {
    expect(normalizeTrustedResourceUrl('javascript:alert(1)')).toBe('about:blank');
    expect(normalizeTrustedResourceUrl('https://evil.example.com/video')).toBe('about:blank');
  });
});
