vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { describe, expect, it, vi } from 'vitest';
// Match the repository's component-logic test convention. Syncfusion's CommonJS
// packages are browser dependencies, not Node test modules; browser QA is separate.
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { EmailBuilderComponent } from './email-builder.component';
import { blankEmail } from './email-document';

describe('shared email builder', () => {
  it('refreshes the builder when an external shortcut selects an action', () => {
    const markForCheck = vi.fn();
    const editor = new EmailBuilderComponent({ markForCheck } as unknown as import('@angular/core').ChangeDetectorRef);
    editor.document = blankEmail();
    editor.ngOnChanges();
    editor.add('button');
    const id = editor.selectedId;
    editor.add('text');
    editor.editResource(id);
    expect(editor.selected?.id).toBe(id);
    expect(markForCheck).toHaveBeenCalled();
  });
  it('inserts, edits, duplicates and deletes blocks with undo', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.ngOnChanges();
    editor.add('text');
    editor.patch({ text: 'Thank you for supporting our community.' });
    editor.duplicate();
    expect(editor.history.document.blocks).toHaveLength(2);
    expect(editor.history.document.blocks[0].id).not.toBe(editor.history.document.blocks[1].id);
    editor.remove();
    expect(editor.history.document.blocks).toHaveLength(1);
    editor.undo();
    expect(editor.history.document.blocks).toHaveLength(2);
  });
  it('preserves selection and Undo/Redo when the draft echoes cloned documents', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.ngOnChanges();
    editor.documentChange.subscribe(document => {
      editor.document = structuredClone(document);
      editor.ngOnChanges();
    });
    editor.add('text');
    const selectedId = editor.selectedId;
    const original = editor.selected!.text;
    editor.patch({ text: 'Updated draft text' });
    expect(editor.selectedId).toBe(selectedId);
    expect(editor.history.canUndo).toBe(true);
    editor.undo();
    expect(editor.selected!.text).toBe(original);
    expect(editor.history.canRedo).toBe(true);
    editor.redo();
    expect(editor.selected!.text).toBe('Updated draft text');
    expect(editor.history.canUndo).toBe(true);
    editor.document = blankEmail();
    editor.ngOnChanges();
    expect(editor.history.canUndo).toBe(false);
    expect(editor.history.canRedo).toBe(false);
  });

  it('preserves undo when the workflow echoes changes and respects read-only mode', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.ngOnChanges();
    editor.documentChange.subscribe(document => { editor.document = document; editor.ngOnChanges(); });
    editor.add('heading');
    expect(editor.history.canUndo).toBe(true);
    editor.disabled = true;
    editor.add('text');
    editor.remove();
    editor.patch({ text: 'Forbidden change' });
    expect(editor.history.document.blocks).toHaveLength(1);
    expect(editor.history.document.blocks[0].text).toBe('Your heading');
  });
});

describe('fundraising resource selection', () => {
  it('saves a General Fund donation link and allows switching back to a campaign', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail(); editor.ngOnChanges();
    editor.resources = [
      { id: 'campaign-a', name: 'Annual appeal', kind: 'campaign' },
      { id: 'fund-a', name: 'General Fund', kind: 'general-fund', url: 'https://give.example.org/donate/fund-a' },
    ];
    const request = vi.fn(); editor.resourceTypeRequested.subscribe(request);
    editor.add('donation-cta');
    expect(request).toHaveBeenCalledWith('general-fund');
    editor.selectResource('fund-a');
    expect(editor.selected).toMatchObject({ type: 'button', resourceType: 'general-fund', resourceId: 'fund-a', url: 'https://give.example.org/donate/fund-a', text: 'Donate now' });
    expect(editor.error).toBeNull();
    const saved = structuredClone(editor.history.document);
    editor.document = saved; editor.ngOnChanges(); editor.select(saved.blocks[0].id);
    expect(editor.resourceChoices).toHaveLength(2);
    editor.selectResource('campaign-a');
    expect(editor.selected).toMatchObject({ type: 'donation-cta', resourceType: 'campaign', resourceId: 'campaign-a', url: '' });
    expect(editor.error).toBeNull();
    editor.undo();
    expect(editor.selected?.url).toBe('https://give.example.org/donate/fund-a');
    editor.disabled = true; editor.selectResource('campaign-a');
    expect(editor.selected?.resourceType).toBe('general-fund');
  });
  it('keeps General Fund out of campaign-only blocks and rejects unsafe links', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail(); editor.ngOnChanges();
    editor.resources = [{ id: 'fund-a', name: 'General Fund', kind: 'general-fund', url: 'javascript:alert(1)' }];
    editor.add('donation-cta'); editor.selectResource('fund-a');
    expect(editor.selected?.resourceId).toBe('');
    editor.resources = [{ id: 'fund-a', name: 'General Fund', kind: 'general-fund', url: 'https://give.example.org/fund' }];
    editor.add('campaign-progress');
    expect(editor.resourceChoices).toHaveLength(0);
  });
  it('requests authorized resource options and retains edits when options arrive', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail(); editor.ngOnChanges();
    editor.documentChange.subscribe(document => { editor.document = document; editor.ngOnChanges(); });
    const request = vi.fn(); editor.resourceTypeRequested.subscribe(request);
    editor.add('donation-cta');
    expect(request).toHaveBeenCalledWith('campaign');
    const selected = editor.selectedId;
    editor.resources = [{ id: 'campaign-a', name: 'Annual appeal', kind: 'campaign' }, { id: 'event-a', name: 'Gala', kind: 'event' }];
    editor.ngOnChanges();
    expect(editor.selectedId).toBe(selected);
    expect(editor.resourceChoices).toHaveLength(1);
    editor.patch({ resourceId: 'campaign-a' });
    expect(editor.error).toBeNull();
    expect(editor.history.canUndo).toBe(true);
  });
});

describe('column layout editing', () => {
  function editor() { const e = new EmailBuilderComponent(); e.document = blankEmail(); e.ngOnChanges(); return e; }
  it('edits nested content and duplicates with independent IDs', () => {
    const e = editor(); e.add('columns'); const layoutId = e.selectedId;
    e.activeContainer = layoutId + ':0'; e.add('text'); e.patch({ text: 'Our impact' });
    expect(e.history.document.blocks[0].columns?.[0].blocks[0].text).toBe('Our impact');
    e.select(layoutId); e.duplicate();
    const [a, b] = e.history.document.blocks;
    expect(a.id).not.toBe(b.id);
    expect(a.columns?.[0].blocks[0].id).not.toBe(b.columns?.[0].blocks[0].id);
    e.remove(); e.undo(); expect(e.history.document.blocks).toHaveLength(2);
  });
  it('preserves all content when reducing the column count', () => {
    const e = editor(); e.add('columns'); const layout = e.selectedId;
    e.activeContainer = layout + ':1'; e.add('text'); e.patch({ text: 'Keep me' });
    e.select(layout); e.setColumns(1);
    expect(e.selected?.columns?.[0].blocks[0].text).toBe('Keep me');
    expect(e.selected?.columns?.[0].width).toBe(100);
    e.undo(); expect(e.selected?.columns).toHaveLength(2);
  });
  it('moves blocks between columns and the body with undo', () => {
    const e = editor(); e.add('columns'); const layout = e.selectedId;
    e.add('text'); const text = e.selectedId;
    e.moveToContainer(layout + ':1');
    expect(e.history.document.blocks).toHaveLength(1);
    expect(e.selected?.id).toBe(text);
    e.moveToContainer(''); expect(e.history.document.blocks).toHaveLength(2);
    e.undo(); expect(e.history.document.blocks).toHaveLength(1);
  });
  it('prevents nesting layouts inside their own columns', () => {
    const e = editor(); e.add('columns'); const layout = e.selectedId;
    e.moveToContainer(layout + ':0');
    expect(e.history.document.blocks).toHaveLength(1);
    expect(e.history.document.blocks[0].columns?.[0].blocks).toHaveLength(0);
    expect(e.error).toBeNull();
  });
});


describe('email builder keyboard editing', () => {
  function editor() {
    const component = new EmailBuilderComponent(); component.document = blankEmail(); component.ngOnChanges();
    component.add('heading'); component.add('text'); return component;
  }
  function key(target: Element, values: Partial<KeyboardEvent>) {
    return { target, currentTarget: target, key: '', preventDefault: vi.fn(), stopPropagation: vi.fn(), ...values } as unknown as KeyboardEvent;
  }
  it('supports canvas undo and redo without handling unrelated shortcuts', () => {
    const component = editor(); const target = document.createElement('div');
    const undo = key(target, { key: 'z', ctrlKey: true }); component.onEditorKeydown(undo);
    expect(component.history.document.blocks).toHaveLength(1); expect(undo.preventDefault).toHaveBeenCalled();
    component.onEditorKeydown(key(target, { key: 'Z', metaKey: true, shiftKey: true }));
    expect(component.history.document.blocks).toHaveLength(2);
    const unrelated = key(target, { key: 's', ctrlKey: true }); component.onEditorKeydown(unrelated);
    expect(unrelated.preventDefault).not.toHaveBeenCalled();
  });
  it('preserves native undo in input and contenteditable fields', () => {
    const component = editor(); const editable = document.createElement('div'); editable.contentEditable = 'true'; editable.setAttribute('contenteditable', 'true');
    for (const target of [document.createElement('input'), document.createElement('textarea'), editable]) {
      const event = key(target, { key: 'z', ctrlKey: true }); component.onEditorKeydown(event);
      expect(event.preventDefault).not.toHaveBeenCalled();
    }
    expect(component.history.document.blocks).toHaveLength(2);
  });
  it('reorders focused blocks with Alt arrows and preserves undo history', () => {
    const component = editor(); const selected = component.selectedId; const target = document.createElement('div');
    component.onBlockKeydown(key(target, { key: 'ArrowUp', altKey: true }), selected);
    expect(component.history.document.blocks[0].id).toBe(selected);
    component.undo(); expect(component.history.document.blocks[1].id).toBe(selected);
  });
  it('does not modify a disabled editor through keyboard shortcuts', () => {
    const component = editor(); component.disabled = true; const target = document.createElement('div');
    component.onEditorKeydown(key(target, { key: 'z', ctrlKey: true }));
    component.onBlockKeydown(key(target, { key: 'ArrowUp', altKey: true }), component.selectedId);
    expect(component.history.document.blocks).toHaveLength(2);
    expect(component.history.document.blocks[1].id).toBe(component.selectedId);
  });
});


describe('AI proposal and media application', () => {
  function editor() { const component = new EmailBuilderComponent(); component.document = blankEmail(); component.ngOnChanges(); component.add('text'); return component; }
  it('does not overwrite edits made after an AI request started', () => {
    const component = editor(); const base = JSON.stringify(component.history.document); const blockId = component.selectedId;
    component.patch({ text: 'Manual edit' });
    component.applyAiProposal({ base, blockId, proposal: { mode: 'rewrite', text: 'AI edit', subject: '', document: component.history.document } });
    expect(component.selected?.text).toBe('Manual edit'); expect(component.proposalError).toContain('changed');
  });
  it('applies only selected text and preserves styling, other blocks and undo', () => {
    const component = editor(); component.patch({ text: 'Original', color: '#123456' }); const id = component.selectedId;
    component.add('heading'); const heading = component.selectedId;
    component.applyAiProposal({ base: JSON.stringify(component.history.document), blockId: id, proposal: { mode: 'rewrite', text: 'Rewritten', subject: '', document: component.history.document } });
    expect(component.history.document.blocks[0].text).toBe('Rewritten'); expect(component.history.document.blocks[0].color).toBe('#123456');
    expect(component.history.document.blocks[1].id).toBe(heading);
    component.undo(); expect(component.history.document.blocks[0].text).toBe('Original');
  });
  it('selects only catalog images, retains alternative text and supports undoable removal', () => {
    const component = editor(); component.add('image'); component.patch({ alt: 'Approved description' });
    component.resources = [{ id: 'one', kind: 'campaign', name: 'Campaign', imageUrl: 'https://cdn.example/one.png' }, { id: 'unsafe', kind: 'campaign', name: 'Unsafe', imageUrl: 'javascript:alert(1)' }];
    expect(component.mediaOptions).toHaveLength(1);
    component.chooseMedia('unsafe'); expect(component.selected?.url).toBe('');
    component.chooseMedia('one'); expect(component.selected?.url).toBe('https://cdn.example/one.png'); expect(component.selected?.alt).toBe('Approved description');
    component.removeMedia(); expect(component.selected?.url).toBe(''); component.undo(); expect(component.selected?.url).toContain('one.png');
  });
  it('does not apply media or AI changes to a disabled editor', () => {
    const component = editor(); const before = JSON.stringify(component.history.document); component.disabled = true;
    component.applyAiProposal({ base: before, blockId: component.selectedId, proposal: { mode: 'rewrite', text: 'Forbidden', subject: '', document: component.history.document } });
    component.chooseMedia('one'); component.removeMedia(); expect(JSON.stringify(component.history.document)).toBe(before);
  });
});


describe('shared media-library integration', () => {
  it('requires the independent media gate and inserts a complete image in one undo step', () => {
    const editor = new EmailBuilderComponent(); editor.document = blankEmail(); editor.ngOnChanges();
    const image = { id: 'email-media-' + 'b'.repeat(64), name: 'Community', url: 'https://cdn.example/image.png', thumbnail_url: 'https://cdn.example/thumb.png', width: 600, height: 400, version: 1 };
    editor.openMediaLibrary(); expect(editor.mediaLibraryOpen).toBe(false); editor.applyLibraryMedia(image); expect(editor.history.document.blocks).toHaveLength(0);
    editor.mediaEnabled = true; editor.openMediaLibrary(); editor.applyLibraryMedia(image);
    expect(editor.history.document.blocks[0].alt).toBe('Community'); expect(editor.error).toBeNull();
    editor.undo(); expect(editor.history.document.blocks).toHaveLength(0);
  });
  it('never replaces a different block when selection changes while the library is open', () => {
    const editor = new EmailBuilderComponent(); editor.document = blankEmail(); editor.ngOnChanges(); editor.mediaEnabled = true;
    editor.add('image'); const target = editor.selectedId; editor.openMediaLibrary(); editor.add('text');
    const text = editor.selectedId;
    editor.applyLibraryMedia({ id: 'email-media-' + 'b'.repeat(64), name: 'Community', url: 'https://cdn.example/image.png', thumbnail_url: 'https://cdn.example/thumb.png', width: 600, height: 400, version: 1 });
    expect(editor.history.document.blocks.find(block => block.id === target)?.url).toContain('image.png');
    expect(editor.history.document.blocks.find(block => block.id === text)?.url).toBe('');
  });
});

describe('visual workspace layout insertion', () => {
  it('adds a complete three-column layout in one undo step', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.ngOnChanges();
    editor.addLayout(3);
    expect(editor.selected?.columns?.map(column => column.width)).toEqual([33, 33, 34]);
    editor.undo();
    expect(editor.history.document.blocks).toHaveLength(0);
    editor.redo();
    expect(editor.history.document.blocks[0].columns).toHaveLength(3);
  });
  it('does not insert layouts when read-only or with unsupported counts', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.ngOnChanges();
    editor.addLayout(5);
    editor.disabled = true;
    editor.addLayout(2);
    expect(editor.history.document.blocks).toHaveLength(0);
  });
});


describe('classic Call To Action block properties', () => {
  function editor() {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.ngOnChanges();
    return editor;
  }
  it('stores action properties in the dragged block and restores them through undo', () => {
    const e = editor();
    e.add('button');
    e.setActionMode('Call To Action');
    e.actionForm.patchValue({ name: 'Join us', description: 'Make an impact', action_label: 'Join', action_url: 'https://example.org/join?source=email#details' });
    expect(e.selected?.callToAction?.action_url).toBe('https://example.org/join?source=email#details');
    expect(e.error).toBeNull();
    e.setActionMode('Link only');
    expect(e.selected?.callToAction).toBeUndefined();
    e.undo();
    expect(e.actionForm.controls.action_label.value).toBe('Join');
    e.ngOnDestroy();
  });
  it('only enables actions for applicable blocks and permitted action types', () => {
    const e = editor();
    e.add('text'); e.setActionMode('Call To Action');
    expect(e.selected?.callToAction).toBeUndefined();
    e.add('button'); e.setActionMode('Trackable Action');
    expect(e.selected?.callToAction).toBeUndefined();
    e.canTrackActions = true; e.setActionMode('Trackable Action');
    expect(e.selected?.callToAction?.trackable).toBe(true);
    e.disabled = true; e.setActionMode('Link only');
    expect(e.selected?.callToAction?.trackable).toBe(true);
    e.ngOnDestroy();
  });
  it('keeps the classic three-action limit when duplicating layouts', () => {
    const e = editor(); e.add('columns'); const layout = e.selectedId;
    e.activeContainer = layout + ':0'; e.add('button'); e.setActionMode('Call To Action');
    e.duplicate(); e.duplicate();
    e.select(layout); e.duplicate();
    expect(e.history.document.blocks).toHaveLength(1);
    e.ngOnDestroy();
  });
  it('keeps the destination selector and tracking identity on a designed action', () => {
    const e = editor();
    e.add('donation-cta');
    e.patch({ resourceAction: true, resourceType: 'campaign', callToAction: {
      name: 'Donation', description: 'Support us', action_label: 'Give', action_url: '[CAMPAIGN_URL]', action_id: 'give', trackable: true
    } });
    e.select(e.selectedId);
    expect(e.needsResource(e.selected!)).toBe(true);
    expect(e.resourceKind(e.selected!)).toBe('campaign');
    e.resources = [{ id: 'spring', name: 'Spring', kind: 'campaign' }];
    e.selectResource('spring');
    expect(e.selected?.resourceId).toBe('spring');
    expect(e.selected?.callToAction?.action_id).toBe('give');
    expect(e.error).toBeNull();
    e.setActionMode('Link only');
    expect(e.selected?.resourceAction).toBeUndefined();
    e.ngOnDestroy();
  });
  it('uses action properties instead of requiring an unrelated resource destination', () => {
    const e = editor(); e.add('donation-cta'); e.setActionMode('Call To Action');
    e.actionForm.patchValue({ name: 'Donate', description: 'Help today', action_label: 'Give', action_url: '[LEARN_MORE_URL]' });
    expect(e.error).toBeNull();
    expect(e.resourceKind(e.selected!)).toBe('');
    e.actionForm.patchValue({ action_url: 'javascript:alert(1)' });
    expect(e.error).toContain('safe destination');
    e.ngOnDestroy();
  });
});

describe('actionable resource issues', () => {
  it('finds nested missing resources and resolves them from the issue controls', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail(); editor.ngOnChanges();
    editor.addLayout(2);
    const layout = editor.history.document.blocks[0];
    editor.add('campaign-progress', undefined, layout.id + ':1');
    const issue = editor.resourceIssues[0];
    expect(issue.block.type).toBe('campaign-progress');
    editor.previewOnly = true; editor.propertyTab = 'Style';
    editor.editResource(issue.block.id);
    expect(editor.selectedId).toBe(issue.block.id);
    expect(editor.previewOnly).toBe(false);
    expect(editor.propertyTab).toBe('Content');
    editor.resources = [{ kind: 'campaign', id: 'campaign-1', name: 'Test campaign' }];
    editor.selectResource('campaign-1');
    expect(editor.resourceIssues).toHaveLength(0);
  });
  it('removes only the chosen missing block, supports undo and respects disabled state', () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail(); editor.ngOnChanges();
    editor.add('campaign-progress'); editor.add('text');
    const id = editor.resourceIssues[0].block.id;
    editor.disabled = true; editor.removeResourceBlock(id);
    expect(editor.resourceIssues).toHaveLength(1);
    editor.disabled = false; editor.removeResourceBlock(id);
    expect(editor.resourceIssues).toHaveLength(0);
    expect(editor.history.document.blocks[0].type).toBe('text');
    editor.undo();
    expect(editor.resourceIssues[0].block.id).toBe(id);
  });
});
