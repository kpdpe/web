import { AuthSession } from './auth-session.service';

// Navigation hints only. Staff APIs enforce current membership and delegation rights.
export function isStaffOwner(session: AuthSession | null): boolean {
  return session?.accountType.toLowerCase() === 'organization';
}

export function canManageStaff(session: AuthSession | null): boolean {
  return isStaffOwner(session) || (session?.accountType.toLowerCase() === 'staff' && session.privilege?.['access_staff_member'] === true);
}

export function canManageStaffTarget(session: AuthSession | null, target: Record<string, unknown>): boolean {
  const id = String(target['organization_staff_id'] ?? target['staff_id'] ?? target['id'] ?? '');
  if (!canManageStaff(session) || !id || id === session?.accountId || id === session?.organizationId) return false;
  if (isStaffOwner(session)) return true;
  const privileges = (target['privilege'] ?? target['staff_privilege'] ?? {}) as Record<string, unknown>;
  return privileges['access_staff_member'] !== true && privileges['access_operations'] !== true;
}
