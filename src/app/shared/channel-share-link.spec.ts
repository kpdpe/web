import { channelShareLink } from './channel-share-link';
describe('Channel short links', () => {
  it('uses saved codes for every channel and ignores full destination URLs', () => {
    for (const channel of ['campaign', 'event', 'raffle', 'auction', 'store', 'workshop', 'class']) {
      expect(channelShareLink({ tiny_url_code: 'abc123', [channel + '_url']: 'https://example.com/long' })).toBe('https://tinyurl.gogiveanywhere.com/abc123');
      expect(channelShareLink({ [channel + '_url']: 'https://example.com/long' })).toBe('');
      expect(channelShareLink({ [channel + '_url']: 'https://tinyurl.gogiveanywhere.com/xyz' })).toBe('https://tinyurl.gogiveanywhere.com/xyz');
    }
  });
  it('does not fabricate a short code from a full URL or accept a lookalike host', () => {
    expect(channelShareLink({ tiny_url_code: 'https://example.com/long', short_url: 'https://tinyurl.gogiveanywhere.com.other.com/path' })).toBe('');
  });
});
