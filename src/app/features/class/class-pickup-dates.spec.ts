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
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { ClassManagementPage } from './class-management.page';
import { ClassService } from './class.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Scheduled pickup dates', () => {
  let page: ClassManagementPage;
  const sessions = vi.fn();
  const pickups = vi.fn();
  beforeEach(() => {
    pickups.mockReset().mockReturnValue(of({ pickups: [] }));
    sessions.mockReset().mockReturnValue(of([
      { active_class_id: 'enrolled', class_date_time: '2030-01-01T00:00:00Z' },
      { active_class_id: 'empty', class_date_time: '2030-01-02T00:00:00Z' },
    ]));
    TestBed.configureTestingModule({ providers: [
      { provide: ClassService, useValue: { getClassSessions: sessions,
        getOrganizationClassEnrollment: () => of([
          { class_id: 'a', class_date_time: '2030-01-01T00:00:00Z', signup_count: 2 },
          { class_id: 'b', class_date_time: '2030-01-02T00:00:00Z', signup_count: 1 },
        ]), getScheduledPickups: pickups } },
      { provide: AuthSessionService, useValue: { session: () => ({ accountType: 'organization', accountId: 'org-1' }) } },
      { provide: ActivatedRoute, useValue: { snapshot: { data: {}, paramMap: convertToParamMap({}) } } },
      { provide: Router, useValue: { navigate: vi.fn() } },
    ] });
    page = TestBed.runInInjectionContext(() => new ClassManagementPage());
  });
  it('uses the change event before the form control updates', () => {
    page.loadClassSessions('a');
    expect(page.pickupFilter.controls.classId.value).toBe('a');
    expect(page.classSessions().map(row => row['active_class_id'])).toEqual(['enrolled']);
    expect(page.pickupFilter.controls.sessionId.enabled).toBe(true);
  });
  it('disables dates before class selection', () => {
    page.loadClassSessions();
    expect(page.pickupFilter.controls.sessionId.disabled).toBe(true);
    expect(sessions).not.toHaveBeenCalled();
  });
  it('includes only dates with enrollment for the selected class', () => {
    page.pickupFilter.controls.classId.setValue('a');
    page.loadClassSessions();
    expect(page.classSessions().map(row => row['active_class_id'])).toEqual(['enrolled']);
    expect(page.pickupFilter.controls.sessionId.enabled).toBe(true);
  });
  it('clears previous selections and shows an empty notice', () => {
    page.pickupFilter.patchValue({ classId: 'c', sessionId: 'old' });
    page.scheduledPickups.set([{ pickup_id: 'old' }]);
    page.loadClassSessions();
    expect(page.pickupFilter.controls.sessionId.value).toBe('');
    expect(page.pickupFilter.controls.sessionId.disabled).toBe(true);
    expect(page.scheduledPickups()).toEqual([]);
    expect(page.pickupDateMessage()).toContain('No pickup schedule');
  });
  it('ignores late responses for the previous class', () => {
    const pending = new Subject<unknown>();
    sessions.mockReturnValueOnce(pending);
    page.pickupFilter.controls.classId.setValue('a');
    page.loadClassSessions();
    page.pickupFilter.controls.classId.setValue('c');
    page.loadClassSessions();
    pending.next([{ active_class_id: 'late', class_date_time: '2030-01-01T00:00:00Z' }]);
    pending.complete();
    expect(page.classSessions()).toEqual([]);
    expect(page.pickupFilter.controls.sessionId.disabled).toBe(true);
  });
  it('distinguishes errors from empty enrollment', () => {
    sessions.mockReturnValue(throwError(() => new Error('offline')));
    page.pickupFilter.controls.classId.setValue('a');
    page.loadClassSessions();
    expect(page.pickupDateMessage()).toContain('Unable to load');
  });
  it('shows a notice when an enrolled date has no pickups', () => {
    page.pickupFilter.patchValue({ classId: 'a', sessionId: 'enrolled' });
    page.loadScheduledPickups();
    expect(page.statusMessage()).toContain('No pickup schedule');
  });
  it('maps nested contacts into visible grid fields and preserves edit identifiers', () => {
    const row = {
      pickup_id: 'pickup-1', active_class_id: 'enrolled', status_state: 'pending',
      contact_information: { name: 'Test Registrant', email: 'registrant@example.com' },
      transportation_contact_info: { name: 'Test Transport', email: 'provider@example.com', phone: '555-0100' },
    };
    pickups.mockReturnValue(of({ pickups: [row] }));
    page.pickupFilter.patchValue({ classId: 'a', sessionId: 'enrolled' });
    page.loadScheduledPickups();
    expect(page.scheduledPickups()[0]).toEqual({
      ...row,
      contact_information_name: 'Test Registrant', contact_information_email: 'registrant@example.com',
      transportation_contact_info_name: 'Test Transport', transportation_contact_info_email: 'provider@example.com',
      transportation_contact_info_phone: '555-0100',
    });
    expect(row).not.toHaveProperty('contact_information_name');
  });
  it('preserves flat responses and tolerates unassigned service providers', () => {
    pickups.mockReturnValue(of({ pickups: [{ pickup_id: 'pickup-2', contact_information_name: 'Existing Name',
      contact_information: null, transportation_contact_info: null }] }));
    page.pickupFilter.patchValue({ classId: 'a', sessionId: 'enrolled' });
    page.loadScheduledPickups();
    expect(page.scheduledPickups()[0].contact_information_name).toBe('Existing Name');
    expect(page.scheduledPickups()[0].transportation_contact_info_name).toBe('');
  });

});
