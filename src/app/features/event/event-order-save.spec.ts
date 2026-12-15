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


describe('Event order save contract', () => {
  const update = vi.fn();
  const navigate = vi.fn();
  let page: EventAuxiliaryEditPage;
  beforeEach(() => {
    update.mockReset().mockReturnValue(of({ success: true }));
    navigate.mockReset();
    TestBed.configureTestingModule({providers: [
      {provide: EventService, useValue: {
        getEventOrderDetails: () => of({order: {order_number:'EVO123',status_state:'ordered',email:'test@example.org',notes:'Existing note'}}),
        updateEventOrderDetails: update,
      }},
      {provide: AuthSessionService, useValue: {session: () => ({accountType:'staff',accountId:'staff-1',organizationId:'org-1'})}},
      {provide: ActivatedRoute, useValue: {snapshot: {data:{eventEditMode:'order'},paramMap:convertToParamMap({orderid:'order-1'})}}},
      {provide: Router, useValue: {navigate}},
    ]});
    page = TestBed.runInInjectionContext(() => new EventAuxiliaryEditPage());
    page.ngOnInit();
  });
  it('sends only editable fields inside the ticket_order envelope and confirms success', () => {
    page.save();
    expect(update).toHaveBeenCalledWith('order-1', {ticket_order:{email:'test@example.org',notes:'Existing note'}});
    expect(page.form.controls.status_state.value).toBe('ordered');
    expect(navigate).toHaveBeenCalledWith(['/event/orders']);
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('success');
  });
  it('rejects an invalid email before sending an order update', () => {
    page.form.controls.email.setValue('invalid');
    page.save();
    expect(update).not.toHaveBeenCalled();
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('error');
  });
  it('retains entered details and displays a server failure', () => {
    update.mockReturnValue(throwError(() => new Error('Save failed')));
    page.save();
    expect(navigate).not.toHaveBeenCalled();
    expect(page.form.controls.notes.value).toBe('Existing note');
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('error');
    expect(page.saving()).toBe(false);
  });
});
