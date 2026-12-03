import { AuthSession } from './auth-session.service';
import { canManageStaff, canManageStaffTarget } from './staff-management-access';
const owner = { accountType: 'organization', accountId: 'org', organizationId: 'org' } as unknown as AuthSession;
const manager = { accountType: 'staff', accountId: 'manager', organizationId: 'org', privilege: { access_staff_member: true } } as unknown as AuthSession;
describe('staff management navigation policy', () => {
  it('requires the canonical explicit permission for staff', () => {
    expect(canManageStaff(owner)).toBe(true);
    expect(canManageStaff(manager)).toBe(true);
    expect(canManageStaff({ ...manager, privilege: { access_staffmember: true } })).toBe(false);
    expect(canManageStaff(null)).toBe(false);
  });
  it('protects self, owner and other managers from delegated actions', () => {
    for (const id of ['manager', 'org']) expect(canManageStaffTarget(manager, { organization_staff_id: id })).toBe(false);
    expect(canManageStaffTarget(manager, { organization_staff_id: 'other', privilege: { access_staff_member: true } })).toBe(false);
    expect(canManageStaffTarget(manager, { organization_staff_id: 'other', privilege: { access_operations: true } })).toBe(false);
    expect(canManageStaffTarget(manager, { organization_staff_id: 'other', privilege: { access_crm: true } })).toBe(true);
    expect(canManageStaffTarget(owner, { organization_staff_id: 'other', privilege: { access_staff_member: true } })).toBe(true);
  });
});

