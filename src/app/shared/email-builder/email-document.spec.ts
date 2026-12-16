import { emailActionHistoryPreview, safeActionUrl } from './email-document';
import { describe, expect, it } from 'vitest';
import { blankEmail, EmailDocumentHistory, newEmailBlock, safeEmailUrl, validateEmail } from './email-document';

describe('structured email document', () => {
  it('keeps historical resource buttons inert without inserting action cards into hrefs', () => {
    expect(emailActionHistoryPreview('<a href="[EMAIL_ACTION_0]" style="color:red">Give</a>', {}))
      .toBe('<a style="color:red">Give</a>');
  });
  it('round trips without losing block content', () => {
    const document = blankEmail();
    document.blocks.push({ ...newEmailBlock('text'), text: 'Hello <script>literal text</script>' });
    expect(validateEmail(JSON.parse(JSON.stringify(document)))).toBeNull();
  });
  it('bounds history and restores deletion and reordering', () => {
    const history = new EmailDocumentHistory();
    const first = newEmailBlock('text');
    const second = newEmailBlock('heading');
    history.change(draft => draft.blocks.push(first, second));
    history.move(first.id, 1);
    expect(history.document.blocks[1].id).toBe(first.id);
    history.change(draft => { draft.blocks = draft.blocks.filter(block => block.id !== first.id); });
    history.undo();
    expect(history.document.blocks[1].id).toBe(first.id);
    history.redo();
    expect(history.document.blocks).toHaveLength(1);
    for (let index = 0; index < 60; index++) history.change(draft => { draft.previewText = String(index); });
    let undos = 0;
    while (history.canUndo) { history.undo(); undos++; }
    expect(undos).toBe(50);
  });
  it('clears redo after a new edit and does not mutate caller input', () => {
    const original = blankEmail();
    const history = new EmailDocumentHistory();
    history.reset(original);
    history.change(draft => draft.blocks.push(newEmailBlock('text')));
    expect(original.blocks).toHaveLength(0);
    history.undo();
    history.change(draft => { draft.previewText = 'New'; });
    expect(history.canRedo).toBe(false);
  });
  it('rejects unsafe URLs, schema versions and malformed blocks', () => {
    for (const url of ['javascript:alert(1)', '//example.org', 'data:text/html,hi', 'https://user:pass@example.org', 'https://example.org\\x', 'https://example.org\n']) expect(safeEmailUrl(url)).toBe(false);
    const document = blankEmail();
    const block = newEmailBlock('image');
    document.blocks.push(block);
    expect(validateEmail(document)).toContain('Images need');
    block.url = 'https://example.org/logo.png'; block.alt = 'Logo';
    expect(validateEmail(document)).toBeNull();
    document.blocks.push({ ...block });
    expect(validateEmail(document)).toContain('duplicate');
  });
});


describe('classic catalog action URL placeholders', () => {
  it('accepts catalog host and query tokens without rewriting the stored URL', () => {
    expect(safeActionUrl('https://[RUNWAY]givenow.gogiveanywhere.com/?data=6000:[ORGANIZATION_ID]:[QRCODE_ID]:us&key=&whitelabel=0')).toBe(true);
    expect(safeActionUrl('https://[RUNWAY]campaign.gogiveanywhere.com/home?organizationid=[ORGANIZATION_ID]')).toBe(true);
    expect(safeActionUrl('javascript:[RUNWAY]')).toBe(false);
    expect(safeActionUrl('https://user:password@[RUNWAY]example.org')).toBe(false);
  });
});


describe('generated content branding', () => {
  it('preserves existing heading styles and footer without mutating the source', async () => {
    const { inheritEmailBranding, blankEmail, newEmailBlock } = await import('./email-document');
    const original = { ...blankEmail(), blocks: [{ ...newEmailBlock('heading'), color: '#118833' }, { ...newEmailBlock('footer'), text: 'Organization footer' }] };
    const proposed = { ...blankEmail(), blocks: [{ ...newEmailBlock('heading'), text: 'New headline' }] };
    const result = inheritEmailBranding(proposed, original);
    expect(result.blocks[0].color).toBe('#118833'); expect(result.blocks[1].text).toBe('Organization footer');
    expect(proposed.blocks).toHaveLength(1); expect(original.blocks[0].text).toBe('Your heading');
  });
});

it('allows unbound resources only for reusable design saves and retains URL validation', () => {
  const document = blankEmail();
  const block = newEmailBlock('campaign-summary');
  document.blocks.push(block);
  expect(validateEmail(document)).toBe('Select a resource for this fundraising block.');
  expect(validateEmail(document, { allowUnboundResources: true })).toBeNull();
  block.url = 'javascript:alert(1)';
  expect(validateEmail(document, { allowUnboundResources: true })).toBe('Use an absolute HTTPS URL without credentials.');
});
