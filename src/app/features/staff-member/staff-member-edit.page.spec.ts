vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { Subject } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { StaffMemberService } from './staff-member.service';
import { StaffMemberEditPage } from './staff-member-edit.page';
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
describe('Staff Select All', () => {
  let page: StaffMemberEditPage;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: {} }, { provide: Router, useValue: {} },
      { provide: StaffMemberService, useValue: {} },
      { provide: AuthSessionService, useValue: { session: () => ({ accountType: 'organization', accountId: 'org-1' }) } },
      { provide: OperationsAccessService, useValue: { error: () => '', canDelegate: () => false } },
    ] });
    page = TestBed.runInInjectionContext(() => new StaffMemberEditPage());
  });
  it('selects available privileges without granting hidden Operations or disabled Community', () => {
    page.selectAllPrivileges(true);
    const controls = page.form.controls.staff_privilege.controls;
    expect(controls.access_crm.value).toBe(true);
    expect(controls.access_operations.value).toBe(false);
    expect(controls.access_community.value).toBe(false);
    expect(page.allPrivilegesSelected()).toBe(true);
    controls.access_crm.setValue(false);
    expect(page.allPrivilegesSelected()).toBe(false);
  });
  it('clears selectable privileges while preserving disabled existing permissions', () => {
    const controls = page.form.controls.staff_privilege.controls;
    controls.access_operations.setValue(true);
    page.selectAllPrivileges(true);
    page.selectAllPrivileges(false);
    expect(controls.access_operations.value).toBe(true);
    expect(controls.access_crm.value).toBe(false);
    expect(page.allPrivilegesSelected()).toBe(false);
  });
  it('blocks repeated saves while pending and permits retry after failure', () => {
    const result = new Subject<unknown>();
    const save = vi.fn(() => result);
    Object.assign(TestBed.inject(StaffMemberService), { saveOrganizationStaffMember: save });
    page.form.patchValue({ email: 'staff@example.org', first_name: 'Test', last_name: 'Staff', phone: '5551234567' });
    page.selectAllPrivileges(true);
    page.saveStaffMember(); page.saveStaffMember();
    expect(save).toHaveBeenCalledTimes(1);
    expect(page.saving()).toBe(true);
    result.error({ message: 'HTTP failure', error: { Message: 'This email already has a pending invitation.' } });
    expect(page.saving()).toBe(false);
    expect(page.statusMessage()).toBe('This email already has a pending invitation.');
  });

  it('lets only owners grant staff management', () => {
    expect(page.visiblePermissions().some(p => p.key === 'access_staff_member')).toBe(true);
    page.selectAllPrivileges(true);
    expect(page.form.getRawValue().staff_privilege.access_staff_member).toBe(true);
  });

  it('limits a delegated manager to held permissions and preserves protected values', () => {
    Object.assign(TestBed.inject(AuthSessionService), { session: () => ({ accountType: 'staff', accountId: 'staff-1', organizationId: 'org-1', privilege: { access_staff_member: true, access_crm: true } }) });
    page = TestBed.runInInjectionContext(() => new StaffMemberEditPage());
    // Apply the same availability update used on init and after loading a target.
    (page as unknown as { updateOperationsControl(): void }).updateOperationsControl();
    page.form.controls.staff_privilege.controls.access_operations.setValue(true);
    page.selectAllPrivileges(true);
    const raw = page.form.getRawValue().staff_privilege;
    expect(raw.access_crm).toBe(true);
    expect(raw.access_store).toBe(false);
    expect(raw.access_staff_member).toBe(false);
    expect(raw.access_operations).toBe(true);
    expect(page.visiblePermissions().some(p => p.key === 'access_staff_member')).toBe(false);
  });

});
