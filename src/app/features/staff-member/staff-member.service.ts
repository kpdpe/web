import { Injectable } from '@angular/core';
import { Observable, map, timeout } from 'rxjs';
import { assertApiSuccess } from '../../core/api/api-response';
import { ApiClientService } from '../../core/api/api-client.service';

export interface StaffPrivilege {
  readonly access_staff_member?: boolean;
  readonly access_donation?: boolean;
  readonly access_store?: boolean;
  readonly access_ticket?: boolean;
  readonly access_reporting?: boolean;
  readonly access_crm?: boolean;
  readonly access_raffle?: boolean;
  readonly access_auction?: boolean;
  readonly access_billing?: boolean;
  readonly access_class?: boolean;
  readonly access_personalization?: boolean;
  readonly access_community?: boolean;
  readonly access_operations?: boolean;
}

export interface StaffMember {
  readonly operations_access_version?: string;
  readonly allowed_operations_modules?: readonly string[];
  readonly organization_id?: string;
  readonly organization_name?: string;
  readonly organization_staff_id?: string;
  readonly staff_id?: string;
  readonly id?: string;
  readonly email?: string;
  readonly first_name?: string;
  readonly last_name?: string;
  readonly phone?: string;
  readonly privilege?: StaffPrivilege;
  readonly staff_privilege?: StaffPrivilege;
  readonly create_date?: string;
  readonly last_update?: string;
  readonly status?: string;
}

@Injectable({ providedIn: 'root' })
export class StaffMemberService {
  constructor(private readonly api: ApiClientService) {}

  platformDirectory(cursor = ''): Observable<{ items: StaffMember[]; next_cursor: string }> {
    return this.api
      .get<{ items: StaffMember[]; next_cursor: string }>(
        '/operations/campaigns?operation=staff-inventory&cursor=' + encodeURIComponent(cursor),
      )
      .pipe(
        timeout(30000),
        map(assertApiSuccess),
        map((result) => {
          if (
            !Array.isArray(result.items) ||
            typeof result.next_cursor !== 'string' ||
            result.items.some((row) => !row.organization_id || !row.organization_staff_id)
          )
            throw new Error(
              'The all-organizations staff directory is unavailable. Select an organization above to load its staff, or refresh to retry.',
            );
          return result;
        }),
      );
  }

  setPlatformDesignation(organizationId: string, enabled: boolean): Observable<unknown> {
    return this.api.put<unknown, object>(
      `operations/platform-accounts/${encodeURIComponent(organizationId)}`,
      { is_platform_account: enabled },
    );
  }

  sendStaffRecovery(organizationId: string, staffId: string): Observable<unknown> {
    return this.api.post<unknown, object>(`/organization/${encodeURIComponent(organizationId)}/staffs/${encodeURIComponent(staffId)}/recovery`, {});
  }
  getOrganizationStaffMembers(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/staffs`);
  }

  getOrganizationStaffMemberDetails(organizationId: string, staffId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/staffs/${staffId}`);
  }

  saveOrganizationStaffMember(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/staffs`, request);
  }

  updateOrganizationStaffMember(
    organizationId: string,
    staffId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/staffs/${staffId}`,
      request,
    );
  }

  deleteOrganizationStaffMember(organizationId: string, staffId: string): Observable<unknown> {
    return this.api.delete<unknown>(`organization/${organizationId}/staffs/${staffId}`);
  }
}

export function staffArray(response: unknown): readonly StaffMember[] {
  if (Array.isArray(response)) return response as readonly StaffMember[];
  if (typeof response !== 'object' || response === null) return [];
  const record = response as Record<string, unknown>;
  for (const key of ['staffs', 'staff_members', 'organization_staff', 'data']) {
    const value = record[key];
    if (Array.isArray(value)) return value as readonly StaffMember[];
  }
  const data = record['data'];
  if (typeof data === 'object' && data !== null) return staffArray(data);
  return [];
}

export function staffObject(response: unknown): StaffMember {
  if (typeof response !== 'object' || response === null) return {};
  const record = response as Record<string, unknown>;
  for (const key of ['staff', 'staff_member', 'organization_staff', 'data']) {
    const value = record[key];
    if (typeof value === 'object' && value !== null && !Array.isArray(value))
      return value as StaffMember;
  }
  return record as StaffMember;
}
