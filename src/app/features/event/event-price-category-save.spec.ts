import { SaveNoticeService } from '../../shared/ui/save-notice.service';
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { EventAuxiliaryEditPage } from './event-auxiliary-edit.page';
import { EventService } from './event.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Event price category save contract', () => {
  const save = vi.fn();
  const update = vi.fn();
  const navigate = vi.fn();
  let page: EventAuxiliaryEditPage;
  beforeEach(() => {
    save.mockReset().mockReturnValue(of({ success: true }));
    update.mockReset().mockReturnValue(of({ success: true }));
    navigate.mockReset();
    TestBed.configureTestingModule({ providers: [
      { provide: EventService, useValue: {
        saveOrganizationEventPriceCategory: save,
        updateOrganizationEventPriceCategory: update,
      } },
      { provide: AuthSessionService, useValue: { session: () => ({
        accountType: 'staff', accountId: 'staff-1', organizationId: 'org-1',
      }) } },
      { provide: ActivatedRoute, useValue: { snapshot: {
        data: { eventEditMode: 'pricecategory' }, paramMap: convertToParamMap({}),
      } } },
      { provide: Router, useValue: { navigate } },
    ] });
    page = TestBed.runInInjectionContext(() => new EventAuxiliaryEditPage());
    page.ngOnInit();
    page.form.patchValue({ name: 'Adult', description: 'Adult admission', price: 27.50 });
  });
  it('sends the category envelope and returns to the list after creation', () => {
    page.save();
    expect(save).toHaveBeenCalledWith('org-1', {
      price_category: { name: 'Adult', description: 'Adult admission', price: 27.50 },
    });
    expect(navigate).toHaveBeenCalledWith(['/event/pricecategory']);
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('success');
  });
  it('includes the category identifier when editing', () => {
    page.recordId = 'category-1';
    page.save();
    expect(update).toHaveBeenCalledWith('org-1', 'category-1', {
      price_category: { name: 'Adult', description: 'Adult admission', price: 27.50, price_category_id: 'category-1' },
    });
  });
  it('keeps the editor open when saving fails', () => {
    save.mockReturnValue(throwError(() => new Error('Save failed')));
    page.save();
    expect(navigate).not.toHaveBeenCalled();
    expect(page.statusType()).toBe('error');
    expect(page.saving()).toBe(false);
  });
  it('shows required-field feedback without sending an invalid save', () => {
    page.form.patchValue({ name: '' });
    page.save();
    expect(save).not.toHaveBeenCalled();
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('error');
  });
});
