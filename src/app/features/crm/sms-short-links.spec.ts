import { describe, it, expect } from 'vitest';
import { smsTrackingLinkMessageId } from './sms-campaign.model';
describe('rescheduling tracked SMS links', () => {
  const id='fc15ab5c-2d6b-4a34-842a-b27ca1696b62';
  it('recognizes both compact environments and legacy links', () => {
    for(const env of ['d','p']) expect(smsTrackingLinkMessageId('https://tinyurl.gogiveanywhere.com/s/'+env+'/_BWrXC1rSjSEKrJ8oWlrYg')).toBe(id);
    expect(smsTrackingLinkMessageId('https://api.gogiveanywhere.com/dev/sms/l/'+id)).toBe(id);
  });
  it('does not replace unrelated destinations or malformed tokens', () => {
    for(const url of ['https://untrusted.example/'+id,'https://tinyurl.gogiveanywhere.com/legacyCode','https://tinyurl.gogiveanywhere.com/s/d/AAAAAAAAAAAAAAAAAAAAAB','http://tinyurl.gogiveanywhere.com/s/d/_BWrXC1rSjSEKrJ8oWlrYg'])
      expect(smsTrackingLinkMessageId(url)).toBeNull();
  });
});
