vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { ChangeDetectorRef } from '@angular/core';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { MarketingDesignLibraryComponent } from './marketing-design-library.component';
import { MarketingEmailsService } from './marketing-emails.service';
import { blankEmail, newEmailBlock } from '../../shared/email-builder/email-document';

describe('marketing design library', () => {
  const service = { libraryList: vi.fn(), librarySave: vi.fn(), libraryDetail: vi.fn() };
  const changes = { markForCheck: vi.fn() };
  let library: MarketingDesignLibraryComponent;
  beforeEach(() => {
    vi.resetAllMocks(); TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [{ provide: MarketingEmailsService, useValue: service }, { provide: ChangeDetectorRef, useValue: changes }] });
    library = TestBed.runInInjectionContext(() => new MarketingDesignLibraryComponent());
  });
  it('refreshes async results and retains server pagination', async () => {
    service.libraryList.mockResolvedValueOnce({ items: [{ name: 'One' }], next_cursor: 'next' }).mockResolvedValueOnce({ items: [{ name: 'Two' }], next_cursor: null });
    await library.load();
    expect(changes.markForCheck).toHaveBeenCalled();
    await library.load(true);
    expect(service.libraryList).toHaveBeenLastCalledWith('template', 'next');
    expect(library.rows).toHaveLength(2);
    expect(library.cursor).toBe('');
  });
  it('preserves unsaved design and metadata on revision conflict', async () => {
    const document = { ...blankEmail(), blocks: [newEmailBlock('text')] };
    library.documentToSave = document;
    library.ngOnInit();
    library.editing!.id = 'saved'; library.editing!.revision = 'old'; library.editing!.name = 'My design';
    service.librarySave.mockRejectedValue(new Error('Conflict'));
    await library.save();
    expect(library.editing?.revision).toBe('old');
    expect(library.editing?.name).toBe('My design');
    expect(library.error).toContain('reload');
    expect(library.editing?.document).not.toBe(document);
  });
  it('does not load foreign-context rows or edit shared non-owned rows', async () => {
    await library.choose({ context: 'NONPROFIT_CRM', email_template_id: 'foreign' });
    await library.choose({ context: 'PLATFORM_MARKETING', email_template_id: 'shared', can_manage: false }, true);
    expect(service.libraryDetail).not.toHaveBeenCalled();
  });
});
