import { describe, expect, it } from 'vitest';
import { marketingTemplatePayload } from './marketing-template';

describe('marketing template payload', () => {
  it('keeps branding by default and persists an explicit opt-out', () => {
    expect(marketingTemplatePayload({})['hide_top_banner']).toBe(false);
    expect(marketingTemplatePayload({ show_organization_header: true })['hide_top_banner']).toBe(false);
    expect(marketingTemplatePayload({ show_organization_header: false })['hide_top_banner']).toBe(true);
  });
  it('stores only a resource reference even when the form holds a large HTML body', () => {
    const payload = marketingTemplatePayload({ email_type: 'marketing', resource_id: ' newsletter ', body: 'x'.repeat(500000), template_type_id: 'old-file', subject: 'News' });
    expect(payload['resource_id']).toBe('newsletter');
    expect(payload['message']).toBe('');
    expect(payload['template_type_id']).toBe('');
    expect(JSON.stringify(payload).length).toBeLessThan(400);
  });
  it('maps the email body to message when unlinked', () => {
    expect(marketingTemplatePayload({ email_type: 'marketing', resource_id: null, body: '<p>Hello [DONOR]</p>' })).toMatchObject({ resource_id: '', message: '<p>Hello [DONOR]</p>' });
  });
  it('preserves legacy document references and tokens', () => {
    expect(marketingTemplatePayload({ email_type: 'marketing', template_type_id: 'document', tokens: '[DONOR]' })).toMatchObject({ template_type_id: 'document', tokens: '[DONOR]' });
  });
  it('clears a resource when changing to a non-marketing purpose', () => {
    expect(marketingTemplatePayload({ email_type: 'trigger', resource_id: 'newsletter', body: 'Thanks' })).toMatchObject({ resource_id: '', message: 'Thanks' });
  });
});
