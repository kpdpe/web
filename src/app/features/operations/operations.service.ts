import { GivingOverview, GivingInventory, validateGivingOverview, validateGivingInventory } from './giving-dashboard.model';
import { AccountOverview, AccountInventory, validateAccountOverview, validateAccountInventory } from './account-dashboard.model';
import {
  Opportunity,
  OpportunityPage,
  OpportunitySave,
  validateOpportunity,
  validateOpportunityPage,
} from './business-development.model';
import {
  GivingKind,
  GivingRecord,
  GivingPage,
  validateGivingPage,
  validateGivingRecord,
} from './platform-giving.model';
import {
  PlatformAccount,
  PlatformAccountsPage,
  validateAccount,
  validateAccountsPage,
} from './platform-account.model';
import {
  Channel,
  PlatformChannelPage,
  PlatformChannelRecord,
  validateChannelPage,
} from './platform-channel.model';
import { readPlatformPages } from '../../core/api/read-platform-pages';
import { runSqlQuery } from '../../core/api/sql-query';
import { Injectable } from '@angular/core';
import { forkJoin, EMPTY, Observable, defer, expand, map, reduce, timeout } from 'rxjs';
import { assertApiSuccess } from '../../core/api/api-response';
import {
  CommissionSnapshot,
  PlatformCommissionPage,
  normalizeCommissionPage,
} from './commission-dashboard.api';
import { ApiClientService } from '../../core/api/api-client.service';

export interface ReferralProgram {
  readonly program_id?: string;
  readonly program_name?: string;
  readonly program_description?: string;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly default_program?: boolean;
  readonly program_attributes?: ReferralProgramAttributes;
}

export interface ReferralProgramAttributes {
  readonly referrer_percent_discount?: number;
  readonly referrer_amount_discount?: number;
  readonly referrer_payout_cycle?: string;
  readonly referrer_payout_frequency?: number;
  readonly referee_percent_discount?: number;
  readonly referee_amount_discount?: number;
  readonly referee_payout_cycle?: string;
  readonly referee_payout_frequency?: number;
}

export type { SpotlightItem, SpotlightResponse } from '../../shared/spotlight/spotlight.model';
import { SpotlightItem, SpotlightResponse } from '../../shared/spotlight/spotlight.model';

export interface SqlOperationsResponse {
  readonly execution_status?: string;
  readonly data_set?: readonly Record<string, unknown>[];
}

@Injectable({ providedIn: 'root' })
export class OperationsService {
  getBusinessOpportunities(): Observable<Opportunity[]> {
    return readPlatformPages(
      (cursor) =>
        this.api
          .get<OpportunityPage>(
            '/operations/business-development' +
              (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''),
          )
          .pipe(map(assertApiSuccess), map(validateOpportunityPage)),
      (row) => row.record_id,
    );
  }
  getBusinessInventory(filters:Record<string,string>):Observable<{items:Opportunity[];total:number;page:number;page_size:number}> {
    return this.api.get<{items:Opportunity[];total:number;page:number;page_size:number}>('/operations/business-development?'+new URLSearchParams({...filters,operation:'inventory'})).pipe(timeout(30_000),map(assertApiSuccess),map(value=>{
      if(!Array.isArray(value.items)||!Number.isSafeInteger(value.total)||value.total<0||!Number.isInteger(value.page)||value.page<1||!Number.isInteger(value.page_size)||value.page_size<1||value.page_size>100||value.items.length>value.page_size)throw new Error('Pipeline inventory is incomplete.');
      value.items.forEach(validateOpportunity);return value;
    }));
  }
  getOpportunityOwners(): Observable<{ account_id: string; display_name: string }[]> {
    return this.api
      .get<{ items: { account_id: string; display_name: string }[] }>(
        '/operations/business-development?operation=owners',
      )
      .pipe(
        timeout(15_000),
        map(assertApiSuccess),
        map(({ items }) => {
          if (!Array.isArray(items) || items.some((item) =>
            typeof item?.account_id !== 'string' || !item.account_id.trim() ||
            typeof item.display_name !== 'string' || !item.display_name.trim()
          )) throw new Error('Invalid opportunity owner directory.');
          return items;
        }),
      );
  }
  getBusinessOpportunity(id: string): Observable<Opportunity> {
    return this.api
      .get<Opportunity>('/operations/business-development?record_id=' + encodeURIComponent(id))
      .pipe(
        timeout(30_000),
        map(assertApiSuccess),
        map(validateOpportunity),
        map((row) => {
          if (
            row.record_id !== id ||
            !Array.isArray(row.activity) ||
            typeof row.more_activity !== 'boolean'
          )
            throw new Error('Opportunity details are incomplete. Refresh and retry.');
          return row;
        }),
      );
  }
  saveBusinessOpportunity(body: OpportunitySave): Observable<Opportunity> {
    return this.api
      .post<Opportunity, OpportunitySave>('/operations/business-development', body)
      .pipe(
        timeout(30_000),
        map(assertApiSuccess),
        map(validateOpportunity),
        map((row) => {
          if (body.assignment === 'staff' && row.owner_id !== body.assigned_owner_id)
            throw new Error('The owner change was not confirmed. Refresh the opportunity before retrying.');
          if (row.record_id !== body.record_id || row.version !== body.version + 1)
            throw new Error(
              'Save response did not match this opportunity. Refresh before retrying.',
            );
          const trackingFields = ['estimated_annual_revenue','revenue_currency','probability_percent','expected_close_date','follow_up_status'] as const;
          if(trackingFields.some(field=>body[field]!==undefined && row[field]!==body[field]))
            throw new Error('Opportunity tracking fields were not confirmed. Update the backend and refresh before retrying.');
          const partnerFields = [
            'partner_status',
            'partner_type',
            'partner_reason',
            'agreement_reference',
            'renewal_date',
          ] as const;
          if (
            body.kind === 'partnership' &&
            partnerFields.some(
              (field) => body[field] !== undefined && row[field] !== body[field]?.trim(),
            )
          )
            throw new Error('Partner fields were not confirmed. Refresh before retrying.');
          return row;
        }),
      );
  }

  getGivingOverview(kind: GivingKind, organization = '', dates: Record<string,string> = {}): Observable<GivingOverview> {
    return this.api.get<GivingOverview>('/operations/donations-pledges?' + new URLSearchParams({ ...dates, operation: 'overview', kind, organization_id: organization }))
      .pipe(timeout(30_000), map(assertApiSuccess), map(value => validateGivingOverview(value, kind)));
  }
  getGivingInventory(kind: GivingKind, filters: Record<string,string>): Observable<GivingInventory> {
    return this.api.get<GivingInventory>('/operations/donations-pledges?' + new URLSearchParams({ ...filters, operation: 'inventory', kind }))
      .pipe(timeout(30_000), map(assertApiSuccess), map(value => validateGivingInventory(value, kind)));
  }

  getPlatformGiving(): Observable<GivingRecord[]> {
    const list = (kind: GivingKind) =>
      readPlatformPages(
        (cursor) =>
          this.api
            .get<GivingPage>(
              '/operations/donations-pledges?kind=' +
                kind +
                (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''),
            )
            .pipe(
              map(assertApiSuccess),
              map((page) => validateGivingPage(page, kind)),
            ),
        (row) => row.record_id,
      );
    return forkJoin([list('donation'), list('pledge')]).pipe(map((lists) => lists.flat()));
  }

  getPlatformGivingRecord(kind: GivingKind, id: string): Observable<GivingRecord> {
    return this.api
      .get<GivingRecord>(
        '/operations/donations-pledges?kind=' + kind + '&record_id=' + encodeURIComponent(id),
      )
      .pipe(
        timeout(30_000),
        map(assertApiSuccess),
        map((row) => {
          validateGivingRecord(row, kind);
          if (
            row.record_id !== id ||
            (kind === 'pledge' &&
              (!Array.isArray(row.payments) ||
                row.payments.some(
                  (payment) =>
                    !payment.payment_id ||
                    !Number.isFinite(payment.amount) ||
                    typeof payment.accepted_manually !== 'boolean',
                )))
          )
            throw new Error('Giving details are incomplete. Refresh and retry.');
          return row;
        }),
      );
  }

  constructor(private readonly api: ApiClientService) {}

  getAccountOverview(): Observable<AccountOverview> {
    return this.api.get<AccountOverview>('/operations/accounts?operation=overview').pipe(
      timeout(30_000), map(assertApiSuccess), map(validateAccountOverview),
    );
  }

  getAccountInventory(filters: Record<string, string>): Observable<AccountInventory> {
    const query = new URLSearchParams({ ...filters, operation: 'inventory' });
    return this.api.get<AccountInventory>('/operations/accounts?' + query).pipe(
      timeout(30_000), map(assertApiSuccess), map(validateAccountInventory),
    );
  }

  findPlatformOrganizations(search: string): Observable<{ organization_id: string; name: string }[]> {
    const query = new URLSearchParams({ operation: 'campaign-organizations', search });
    return this.api
      .get<{ items: { organization_id: string; name: string }[] }>('/operations/campaigns?' + query)
      .pipe(
        timeout(30_000),
        map(assertApiSuccess),
        map((result) => {
          if (!Array.isArray(result.items) || result.items.length > 25 ||
              result.items.some((item) => !item.organization_id || typeof item.name !== 'string')) {
            throw new Error('Organization search results are incomplete.');
          }
          return result.items;
        }),
      );
  }

  getPlatformAccounts(): Observable<PlatformAccount[]> {
    return readPlatformPages(
      (cursor) =>
        this.api
          .get<PlatformAccountsPage>(
            '/operations/accounts' + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''),
          )
          .pipe(map(assertApiSuccess), map(validateAccountsPage)),
      (row) => row.record_id,
    );
  }

  getPlatformAccount(id: string): Observable<PlatformAccount> {
    return this.api
      .get<PlatformAccount>('/operations/accounts?account_id=' + encodeURIComponent(id))
      .pipe(
        timeout(30_000),
        map(assertApiSuccess),
        map(validateAccount),
        map((row) => {
          if (row.record_id !== id || !Array.isArray(row.staff))
            throw new Error('Account details are incomplete. Refresh and retry.');
          return row;
        }),
      );
  }

  getPlatformChannel(channel: Exclude<Channel, 'campaign'>): Observable<PlatformChannelRecord[]> {
    return readPlatformPages(
      (cursor) =>
        this.api
          .get<PlatformChannelPage>(
            '/operations/campaigns?channel=' +
              channel +
              (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''),
          )
          .pipe(
            map(assertApiSuccess),
            map((page) => validateChannelPage(page, channel)),
          ),
      (row) => row.record_id,
    );
  }

  getPlatformChannelRecord(
    channel: Exclude<Channel, 'campaign'>,
    id: string,
  ): Observable<PlatformChannelRecord> {
    return this.api
      .get<PlatformChannelRecord>(
        '/operations/campaigns?channel=' + channel + '&record_id=' + encodeURIComponent(id),
      )
      .pipe(
        timeout(30_000),
        map(assertApiSuccess),
        map((row) => {
          if (row.channel !== channel || row.record_id !== id || !row.organization_id) {
            throw new Error('Channel context changed. Refresh the list.');
          }
          return row;
        }),
      );
  }

  /** Publish a complete dataset only after every DynamoDB page has been read. */
  getPlatformCommissions(): Observable<CommissionSnapshot> {
    return defer(() => {
      const visited = new Set<string>();
      const read = (cursor = '') =>
        this.api
          .get<PlatformCommissionPage>(
            '/operations/referral-commissions?cursor=' + encodeURIComponent(cursor),
          )
          .pipe(timeout(30_000), map(assertApiSuccess));
      return read().pipe(
        expand((page) => {
          // Validate before following cursors; errors must never look like empty success.
          normalizeCommissionPage(page);
          if (!page.next_cursor) return EMPTY;
          if (visited.has(page.next_cursor) || visited.size >= 500) {
            throw new Error('Incomplete platform commission result. Refresh and retry.');
          }
          visited.add(page.next_cursor);
          return read(page.next_cursor);
        }, 1),
        reduce((snapshot: CommissionSnapshot | null, page) => {
          const current = normalizeCommissionPage(page);
          if (!snapshot) return current;
          if (
            snapshot.asOf.getTime() !== current.asOf.getTime() ||
            snapshot.timeZone !== current.timeZone
          ) {
            throw new Error('Commission snapshot changed during loading. Retry.');
          }
          return {
            ...snapshot,
            rows: [...snapshot.rows, ...current.rows],
            policies: [...snapshot.policies, ...current.policies],
          };
        }, null),
        map((snapshot) => {
          if (!snapshot) throw new Error('Missing commission response.');
          return {
            ...snapshot,
            rows: [...new Map(snapshot.rows.map((row) => [row.id, row])).values()],
            policies: [...new Map(snapshot.policies.map((policy) => [policy.id, policy])).values()],
          };
        }),
      );
    });
  }

  getReferralPrograms(): Observable<readonly ReferralProgram[]> {
    return this.api.get<readonly ReferralProgram[]>('/referral/program');
  }

  createReferralProgram(program: ReferralProgram): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, ReferralProgram>('/referral/program', program);
  }

  updateReferralProgram(
    programId: string,
    program: ReferralProgram,
  ): Observable<Record<string, unknown>> {
    return this.api.put<Record<string, unknown>, ReferralProgram>(
      `/referral/program/${programId}`,
      program,
    );
  }

  deleteReferralProgram(programId: string): Observable<unknown> {
    return this.api.delete<unknown>(`/referral/program/${programId}`);
  }

  getSpotlights(): Observable<SpotlightResponse> {
    return this.api.get<SpotlightResponse>('/operations/spotlight');
  }

  createSpotlight(item: SpotlightItem): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, SpotlightItem>('/give/spotlight', item);
  }

  updateSpotlight(spotlightId: string, item: SpotlightItem): Observable<Record<string, unknown>> {
    return this.api.put<Record<string, unknown>, SpotlightItem>(
      `/give/spotlight/${spotlightId}`,
      item,
    );
  }

  deleteSpotlight(spotlightId: string): Observable<unknown> {
    return this.api.delete<unknown>(`/give/spotlight/${spotlightId}`);
  }

  runSql(sql: string): Observable<SqlOperationsResponse> {
    return runSqlQuery(this.api, sql);
  }
}

export function flattenSpotlights(response: SpotlightResponse): readonly SpotlightItem[] {
  return [
    ...(response.headlines ?? []).map((item) => ({ ...item, category: 'headline' })),
    ...(response.causes ?? []).map((item) => ({ ...item, category: 'cause' })),
    ...(response.organizations ?? []).map((item) => ({ ...item, category: 'organization' })),
  ];
}
