vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { describe, expect, it, vi } from 'vitest';
import { EmailBuilderComponent } from './email-builder.component';
import { blankEmail, newEmailBlock } from './email-document';
import { MARKETING_EMAIL_CONTEXT, NONPROFIT_EMAIL_CONTEXT } from './email-designer-context';

describe('email designer contexts', () => {
  it('keeps CRM capabilities and blocks available by default', () => {
    const editor = new EmailBuilderComponent();
    expect(editor.config).toBe(NONPROFIT_EMAIL_CONTEXT);
    expect(editor.palettes.flatMap(palette => palette.types)).toContain('donation-cta');
    expect(editor.mergeFields).toContain('donor.total_given');
    editor.ngOnDestroy();
  });
  it('prevents programmatic insertion of nonprofit blocks in marketing', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.config = MARKETING_EMAIL_CONTEXT;
    editor.ngOnChanges();
    const before = editor.history.document.blocks.length;
    editor.add('donation-cta');
    expect(editor.history.document.blocks).toHaveLength(before);
    editor.add('text');
    expect(editor.history.document.blocks).toHaveLength(before + 1);
    expect(editor.actionBlocks).toEqual([]);
    expect(editor.mergeFields).toEqual([]);
    editor.ngOnDestroy();
  });
  it('does not open CRM AI through an initial marketing input', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.config = MARKETING_EMAIL_CONTEXT;
    editor.startWithAi = true;
    editor.ngOnChanges();
    expect(editor.aiOpen).toBe(false);
    editor.ngOnDestroy();
  });
});

describe('marketing reusable sections', () => {
  function editor() {
    const editor = new EmailBuilderComponent();
    editor.config = MARKETING_EMAIL_CONTEXT;
    editor.document = blankEmail();
    editor.ngOnChanges();
    return editor;
  }
  it('inserts independent copies and preserves undo/redo', () => {
    const builder = editor();
    const document = { ...blankEmail(), blocks: [newEmailBlock('text')] };
    expect(builder.insertDocument(document)).toBe(true);
    expect(builder.history.document.blocks[0].id).not.toBe(document.blocks[0].id);
    builder.undo(); expect(builder.history.document.blocks).toHaveLength(0);
    builder.redo(); expect(builder.history.document.blocks).toHaveLength(1);
    builder.patch({ text: 'Changed copy' });
    expect(document.blocks[0].text).toBe('Your message');
    builder.ngOnDestroy();
  });
  it('rejects nonprofit library blocks and oversized insertion', () => {
    const builder = editor();
    const donation = newEmailBlock('donation-cta');
    donation.resourceId = 'campaign';
    expect(builder.insertDocument({ ...blankEmail(), blocks: [donation] })).toBe(false);
    expect(builder.insertDocument({ ...blankEmail(), blocks: Array.from({ length: 100 }, () => newEmailBlock('text')) })).toBe(true);
    expect(builder.insertDocument({ ...blankEmail(), blocks: [newEmailBlock('text')] })).toBe(false);
    builder.ngOnDestroy();
  });
  it('keeps managed source sections out of editable layout destinations', () => {
    const builder = editor();
    const section = newEmailBlock('columns');
    section.resourceType = 'platform-resource'; section.resourceId = 'public-resource';
    section.columns = [{ width: 100, blocks: [newEmailBlock('text')] }];
    builder.insertDocument({ ...blankEmail(), blocks: [section] });
    expect(builder.containerOptions).toEqual([{ name: 'Email body', id: '' }]);
    builder.setColumns(2);
    expect(builder.selected?.columns).toHaveLength(1);
    builder.add('heading', undefined, builder.selectedId + ':0');
    expect(builder.history.document.blocks).toHaveLength(2);
    builder.ngOnDestroy();
  });
});
