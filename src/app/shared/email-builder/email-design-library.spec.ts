import { EMAIL_DESIGN_CATEGORIES, EMAIL_DESIGN_STYLES, libraryDesigns } from './email-design-library';

it('keeps six existing category IDs and six styles', () => {
  expect(Object.keys(EMAIL_DESIGN_CATEGORIES)).toEqual(['event-invitation', 'campaign-appeal', 'general-outreach', 'donation-thank-you', 'welcome-email', 'newsletter']);
  expect(EMAIL_DESIGN_STYLES.length).toBe(6);
});
it('reads only system-owned catalog designs and isolates editable copies', () => {
  const source = { email_template_id: 'email-design-WEL-01-dev', name: 'Welcome', subject: 'Hello', description: 'Welcome note',
    editor_category: 'welcome-email', design_style: 'Minimal and Clean', template_scope: 'platform', editor_source: 'system-design',
    editor_json: JSON.stringify({ schemaVersion: 1, previewText: 'Hello', blocks: [{ id: 'intro', type: 'text', text: 'Welcome' }] }) };
  const result = libraryDesigns([source, { ...source, template_scope: 'organization' }, { ...source, editor_json: '{broken' }]);
  expect(result.length).toBe(1);
  const copy = structuredClone(result[0].document);
  copy.blocks[0].text = 'Organization edits';
  expect(result[0].document.blocks[0].text).toBe('Welcome');
  expect(source.editor_json).not.toContain('Organization edits');
});
