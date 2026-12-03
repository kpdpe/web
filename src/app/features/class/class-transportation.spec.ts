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
import { ClassEditPage } from './class-edit.page';
import { ClassService } from './class.service';
import { StaffMemberService } from '../staff-member/staff-member.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Class transportation notification settings', () => {
  let page: ClassEditPage;
  const save = vi.fn(() => of({ class_id: 'test-class' }));
  const ensureFields = vi.fn(() => of(null));
  beforeEach(() => {
    save.mockClear();
    ensureFields.mockReset().mockReturnValue(of(null));
    TestBed.configureTestingModule({ providers: [
      { provide: ClassService, useValue: { saveOrganizationClass: save, updateOrganizationClass: save, ensureTransportationFields: ensureFields,
        getOrganizationClassDetails: () => of({ class: { name: 'Saved', start_date: '2030-01-02T00:00:00Z', class_start_time: '10:00:00.000Z', transportation_notification_offset: 30, transportation_service_ids: ['service-1'], staff_id: 'staff-1', require_transportation_service: true, require_additional_info: true } }),
        getTransportationServices: () => of({ transportation_services: [{ transportation_service_id: 'service-1', company: 'Transport' }] }) } },
      { provide: StaffMemberService, useValue: { getOrganizationStaffMembers: () => of([{ organization_staff_id: 'staff-1', first_name: 'Test', last_name: 'Staff' }]) } },
      { provide: AuthSessionService, useValue: { session: () => ({ accountType: 'organization', accountId: 'org-1' }) } },
      { provide: ActivatedRoute, useValue: { snapshot: { data: {}, paramMap: convertToParamMap({}) } } },
      { provide: Router, useValue: { navigate: vi.fn() } },
    ] });
    page = TestBed.runInInjectionContext(() => new ClassEditPage());
    page.classForm.patchValue({ name: 'Test', description: 'Test class', campaign_id: 'campaign-1',
      price: 0.01, location_name: 'Venue', street_1: '123 Main St', city: 'Irvine', state: 'CA', postal_code: '92620', class_end_time: new Date(2030,0,2,11), start_date: new Date(2030,0,2), class_start_time: new Date(2030,0,2,10),
      required_additional_info: true, required_transportation_info: true });
  });
  it('marks every blank mandatory field and blocks saving', () => {
    const fields = ['name', 'description', 'campaign_id', 'start_date', 'class_start_time', 'class_end_time', 'location_name', 'street_1', 'city', 'state', 'postal_code', 'max_capacity', 'price'] as const;
    for (const field of fields) page.classForm.controls[field].reset(null as never);
    page.saveClass();
    expect(save).not.toHaveBeenCalled();
    for (const field of fields) {
      expect(page.classForm.controls[field].touched, field).toBe(true);
      expect(page.classForm.controls[field].hasError('required'), field).toBe(true);
    }
  });
  it('loads organization service and staff choices', () => {
    page.loadTransportationOptions();
    expect(page.transportationServices()[0]['transportation_service_id']).toBe('service-1');
    expect(page.transportationStaff()).toEqual([{ id: 'staff-1', name: 'Test Staff' }]);
  });
  it('restores saved service, staff and notification calendar time', () => {
    page.classId = 'saved-class';
    (page as any).loadClass();
    const value = page.classForm.getRawValue();
    expect(value.transportation_service).toBe('service-1');
    expect(value.transportation_staff).toBe('staff-1');
    expect(value.notification_time?.getHours()).toBe(9);
    expect(value.notification_time?.getMinutes()).toBe(30);
  });
  it('blocks incomplete enabled settings', () => {
    page.saveClass();
    expect(save).not.toHaveBeenCalled();
    expect(page.transportationError()).toContain('Select a transportation service');
    for (const field of ['transportation_service', 'transportation_staff', 'notification_date', 'notification_time'] as const) {
      expect(page.showTransportationFieldError(field), field).toBe(true);
    }
  });
  it('sends selected values and the notification lead time', () => {
    page.classForm.patchValue({ transportation_service: 'service-1', transportation_staff: 'staff-1',
      notification_date: new Date(2030,0,2), notification_time: new Date(2030,0,2,9,30), transportation_disclaimer: 'Test disclaimer' });
    page.saveClass();
    expect(save).toHaveBeenCalledWith('org-1', expect.objectContaining({ class: expect.objectContaining({
      require_transportation_service: true, transportation_service_ids: ['service-1'],
      staff_id: 'staff-1', transportation_notification_offset: 30, disclaimer: 'Test disclaimer',
    }) }));
  });
  it('does not send hidden transportation requirements when additional information is disabled', () => {
    page.classForm.patchValue({ required_additional_info: false });
    page.saveClass();
    expect(save).toHaveBeenCalledWith('org-1', expect.objectContaining({ class: expect.objectContaining({
      require_transportation_service: false, transportation_service_ids: [], transportation_notification_offset: 0,
    }) }));
  });

  it('preserves an unset class end date as null instead of copying the start date', () => {
    page.classForm.patchValue({ required_additional_info: false, class_end_date: null });
    page.saveClass();
    expect(save).toHaveBeenCalledWith('org-1', expect.objectContaining({ class: expect.objectContaining({ end_date: null }) }));
  });
  it('validates five-digit US ZIPs and international postal codes', () => {
    const form = page.classForm;
    for (const zip of ['92677', '02108', '92677-1234']) {
      form.controls.postal_code.setValue(zip);
      expect(form.controls.postal_code.valid).toBe(true);
    }
    form.controls.postal_code.setValue('123456');
    expect(form.controls.postal_code.invalid).toBe(true);
    form.patchValue({ country_code: 'CA', postal_code: 'M5V 2T6' });
    expect(form.controls.postal_code.valid).toBe(true);
  });

  it('waits for transportation questions before reporting success', () => {
    const pending = new Subject<any>();
    ensureFields.mockReturnValue(pending as any);
    page.classForm.patchValue({ transportation_service: 'service-1', transportation_staff: 'staff-1',
      notification_date: new Date(2030,0,2), notification_time: new Date(2030,0,2,9,30) });
    page.saveClass();
    expect(ensureFields).toHaveBeenCalledWith('org-1', 'test-class');
    expect(page.saving()).toBe(true);
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
    pending.next(null); pending.complete();
    expect(TestBed.inject(Router).navigate).toHaveBeenCalled();
  });
  it('keeps the saved class ID after a field failure so retry updates instead of creating another class', () => {
    ensureFields.mockReturnValue(throwError(() => new Error('Unavailable')));
    page.classForm.patchValue({ transportation_service: 'service-1', transportation_staff: 'staff-1',
      notification_date: new Date(2030,0,2), notification_time: new Date(2030,0,2,9,30) });
    page.saveClass();
    expect(page.classId).toBe('test-class');
    expect(page.statusType()).toBe('error');
    expect(page.statusMessage()).toContain('transportation questions');
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
  });

  it('accepts the create API string identifier before attaching transportation questions', () => {
    save.mockReturnValueOnce(of('new-class') as any);
    page.classForm.patchValue({ transportation_service: 'service-1', transportation_staff: 'staff-1',
      notification_date: new Date(2030,0,2), notification_time: new Date(2030,0,2,9,30) });
    page.saveClass();
    expect(ensureFields).toHaveBeenCalledWith('org-1', 'new-class');
  });

});
