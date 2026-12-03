import { GIVEANYWHERE_EMAIL_LOGO_URL } from '../../core/config/branding';
import { starterEmailDocument, prepareEmailDocument, ensureEmailBranding, synchronizeEmailArticles, captureEmailDocument, displayEmailDocument } from './marketing-email-document';
import { MarketingSelection } from './marketing-emails.service';

describe('Marketing email document', () => {
  const selection: MarketingSelection = { email_style: 'website_link', headline: 'Original headline', introduction: 'Original body', button_text: 'Explore', resource_id: 'one', template_id: '', sender_id: 'sender', subject: 'Subject', audience: 'organizations', group_ids: [] };
  it('keeps edited text while changing the protected destination, label and signature', () => {
    const original = starterEmailDocument(selection).replace('Original body', 'My edited message <strong>with formatting</strong>');
    const displayed = displayEmailDocument(original, { ...selection, button_text: 'New label' }, '<p>New sender</p>', 'https://stage.gogiveanywhere.com/resources/view?resourceId=two');
    expect(displayed).toContain('My edited message <strong>with formatting</strong>');
    expect(displayed).toContain('New label'); expect(displayed).toContain('resourceId=two'); expect(displayed).toContain('New sender');
    const saved = captureEmailDocument(displayed, true);
    expect(saved).not.toContain('New sender'); expect(saved).not.toContain('resourceId=two');
    expect(saved).toContain('[FIRST_NAME]');
    expect(displayEmailDocument(saved, selection, '<p>Restored signature</p>', 'https://example.org')).toContain('My edited message');
  });
  it('uses the public approved image and restores it after a draft round-trip', () => {
    const seeded = starterEmailDocument(selection);
    const displayed = displayEmailDocument(seeded, selection, '', '');
    const doc = new DOMParser().parseFromString(displayed, 'text/html');
    const image = doc.querySelector('[data-marketing-block="branding"] img');
    expect(image?.getAttribute('src')).toBe(GIVEANYWHERE_EMAIL_LOGO_URL);
    expect(image?.getAttribute('width')).toBe('200');
    expect(image?.parentElement?.getAttribute('contenteditable')).toBe('false');
    const saved = captureEmailDocument(displayed, true);
    expect(displayEmailDocument(saved, selection, '', '')).toContain(GIVEANYWHERE_EMAIL_LOGO_URL);
    expect(() => captureEmailDocument(displayed.replace(/<div data-marketing-block="branding"[^>]*>[\s\S]*?<\/div>/, ''), true)).toThrow('logo');
  });
  it('upgrades the previous generated wordmark without dropping custom content', () => {
    const migrated = ensureEmailBranding('<div><h1>Give<span>Anywhere</span></h1><h2>My headline</h2><p>My message</p></div>');
    expect(migrated).not.toContain('<h1>'); expect(migrated).toContain('My headline'); expect(migrated).toContain('My message');
    expect(ensureEmailBranding(migrated)).toBe(migrated);
  });
  it('reorders selected articles while preserving edits and surrounding content', () => {
    const edited = '<p>Custom introduction</p><section data-marketing-content="a">Edited A</section><section data-marketing-content="b">Edited B</section>';
    const fresh = '<p>Default introduction</p><section data-marketing-content="b">Default B</section><section data-marketing-content="c">New C</section>';
    const result = synchronizeEmailArticles(edited, fresh);
    expect(result).toContain('Custom introduction'); expect(result).toContain('Edited B'); expect(result).toContain('New C'); expect(result).not.toContain('Edited A');
    expect(result.indexOf('Edited B')).toBeLessThan(result.indexOf('New C'));
  });
  it('rejects removal or nesting of protected blocks including source edits', () => {
    expect(() => captureEmailDocument('<p>Deleted all blocks</p>', true)).toThrow('protected');
    expect(() => captureEmailDocument('<div data-marketing-block="branding"></div><div data-marketing-block="cta"><div data-marketing-block="signature"></div></div>', true)).toThrow('nested');
  });
  it('sanitizes active content without removing personalization and legacy footers', () => {
    const legacy = prepareEmailDocument('<h2>Legacy content</h2><p>[FIRST_NAME]</p><script>alert(1)</script>[CRM_SIGNATURE]<footer>Required footer</footer>');
    const captured = captureEmailDocument(legacy, false);
    expect(captured).not.toContain('<script>'); expect(captured).toContain('Required footer'); expect(captured).toContain('[FIRST_NAME]');
  });
});
