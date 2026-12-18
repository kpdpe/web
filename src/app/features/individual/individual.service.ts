import { apiDate } from '../../shared/forms/api-date';
import { calendarDate } from '../../shared/forms/value-conversion';
import { trimmedStringValue as stringValue } from '../../shared/forms/value-conversion';
import { assertApiSuccess } from '../../core/api/api-response';
import { RecurringDonation, nextRecurringDonationDate } from './recurring-donation.model';
import * as campaignAdminApi from '../../shared/teams/campaign-admin-api';
import { Injectable } from '@angular/core';
import { Observable, firstValueFrom, catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';
import { arrayFromApi, ReportingService } from '../reporting/reporting.service';
import { MyAccountService } from '../my-account/my-account.service';

export interface IndividualOrganizationRow {
  readonly organizationName: string;
  readonly organizationId?: string;
  readonly ein?: string;
  readonly city: string;
  readonly state: string;
  readonly [key: string]: unknown;
}

export interface IndividualGridRow {
  readonly [key: string]: unknown;
}

export interface WalletSetupResponse {
  readonly payload?: string;
  readonly [key: string]: unknown;
}

export interface GivingSetupResponse {
  readonly [key: string]: unknown;
}

export interface TicketStatusResponse {
  readonly [key: string]: unknown;
}

export interface ClassAdmissionResponse {
  readonly [key: string]: unknown;
}

@Injectable({ providedIn: 'root' })
export class IndividualService {
  constructor(
    private readonly api: ApiClientService,
    private readonly myAccount: MyAccountService,
    private readonly reporting: ReportingService,
  ) {}

  getSupportedOrganizations(
    session: AuthSession,
  ): Observable<readonly IndividualOrganizationRow[]> {
    const accountId = this.accountId(session);
    if (!accountId) return of([]);

    const sql = `SELECT distinct organizationid, organizationname, Orgcity, Orgstate FROM transactionreport where payerAccountId = '${escapeSql(accountId)}'`;
    return this.reporting.runSql(sql).pipe(
      map((response) =>
        arrayFromApi<Record<string, unknown>>(response, 'data_set')
          .map((row) => ({
            organizationName: stringValue(row['organizationname'] ?? row['organizationName']),
            organizationId: stringValue(row['organizationid'] ?? row['organizationId']),
            city: stringValue(row['orgcity'] ?? row['city']),
            state: stringValue(row['orgstate'] ?? row['state']),
            ...row,
          }))
          .filter((row) => row.organizationName),
      ),
    );
  }

  searchOrganizations(
    country: string,
    state: string,
    keyword: string,
  ): Observable<readonly IndividualOrganizationRow[]> {
    const filters = [
      'select * from vwnonprofitorg where 1=1',
      country ? `and country ='${escapeSql(country)}'` : '',
      state ? `and state ='${escapeSql(state)}'` : '',
      keyword.trim()
        ? `and lower(orgname) like '%${escapeSql(keyword.trim().toLowerCase())}%'`
        : '',
      'offset 0 rows LIMIT 101',
    ]
      .filter(Boolean)
      .join(' ');

    return this.reporting.runSql(filters).pipe(
      map((response) =>
        arrayFromApi<Record<string, unknown>>(response, 'data_set')
          .map((row) => ({
            organizationName: stringValue(row['orgname'] ?? row['organizationName']),
            organizationId: stringValue(row['organizationid'] ?? row['organizationId']),
            ein: stringValue(row['ein']),
            city: stringValue(row['city']),
            state: stringValue(row['state']),
            ...row,
          }))
          .filter((row) => row.organizationName),
      ),
    );
  }

  getDonationRows(session: AuthSession): Observable<readonly IndividualGridRow[]> {
    const accountId = this.accountId(session);
    if (!accountId) return of([]);

    const sql = `SELECT transactiondate, givemethod, organizationid, organizationname, campaign, giveamount, accounttype, tax_receipt_url, donation_type, statusstate, transactionid FROM transactionallstatus where payerAccountId = '${escapeSql(accountId)}' order by transactiondate desc`;
    return this.reporting.runSql(sql).pipe(
      // Older report views may lack the nonprofit identifier.
      catchError(error => {
        if (!/organizationid/i.test(String(error?.message ?? error))) throw error;
        return this.reporting.runSql(sql.replace('organizationid, ', ''));
      }),
      map((response) =>
        arrayFromApi<IndividualGridRow>(response, 'data_set').map((row) => ({
          ...row,
          transactionDate: row['transactiondate'] ? apiDate(row['transactiondate']) : null,
          campaignName: row['campaign'],
          amount: Number(row['giveamount'] ?? 0),
          giveMethod: row['givemethod'],
          accountType: row['accounttype'],
          donationtype: row['donation_type'],
          taxReceiptURL: String(row['tax_receipt_url'] || '').trim(),
        })),
      ),
    );
  }

  getDonationTotal(session: AuthSession): Observable<number> {
    const accountId = this.accountId(session);
    if (!accountId) return of(0);
    // Web uses transactionreport for the all-time total, not the date-filtered
    // transactionallstatus grid (which can also contain failed transactions).
    const sql = `SELECT sum(giveamount) as giveamount FROM transactionreport WHERE payerAccountId = '${escapeSql(accountId)}'`;
    return this.reporting.runSql(sql).pipe(
      map((response) => {
        const row = arrayFromApi<IndividualGridRow>(response, 'data_set')[0];
        const amount = Number(row?.['giveamount'] ?? 0);
        return Number.isFinite(amount) ? amount : 0;
      }),
    );
  }

  confirmPayment(transactionId: string, paymentIntentId: string): Observable<{ status: string }> {
    return this.api.post('give/confirm/payment', {
      transaction_id: transactionId,
      payment_intent_id: paymentIntentId,
    });
  }

  getRecurringRows(session: AuthSession): Observable<readonly RecurringDonation[]> {
    const accountId = session.accountId;
    if (!accountId) return of([]);

    return this.api.get<unknown>(`${encodeURIComponent(accountId)}/give/recurring`).pipe(
      map((response) =>
        arrayFromApi<RecurringDonation>(
          response,
          'schedule_payments',
          'scheduledPaymentData',
          'scheduled_payments',
          'items',
        ).filter(
          (payment) => payment.schedule_type === 'user' || payment.schedule_type === 'donate',
        ),
      ),
      switchMap((payments) => {
        if (!payments.length) return of([]);

        const sql = `SELECT organizationid, campaignid, MAX(transactiondate) AS paid_date FROM transactionreport WHERE payeraccountid = '${escapeSql(accountId)}' AND statusstate = 'success' GROUP BY organizationid, campaignid`;
        return this.reporting.runSql(sql).pipe(
          map((response) => {
            const paidDates = new Map<string, Date>();
            for (const row of response.data_set ?? []) {
              if (row['paid_date']) {
                paidDates.set(
                  `${row['organizationid']}|${row['campaignid']}`,
                  apiDate(row['paid_date']),
                );
              }
            }
            return payments.map((payment) => ({
              ...payment,
              paid_date:
                paidDates.get(`${payment.payee_account_id}|${payment.target_source_id}`) ?? null,
              next_due_date: nextRecurringDonationDate(payment),
            }));
          }),
        );
      }),
    );
  }

  deleteRecurringDonation(session: AuthSession, schedulePaymentId: string): Observable<unknown> {
    return this.api
      .delete(
        `${encodeURIComponent(session.accountId)}/give/recurring/${encodeURIComponent(schedulePaymentId)}`,
      )
      .pipe(map(assertApiSuccess));
  }

  getPledgeRows(session: AuthSession): Observable<readonly IndividualGridRow[]> {
    const accountId = this.accountId(session);
    return accountId
      ? this.api.get<unknown>(`individual/${accountId}/give/pledge`).pipe(
          map(assertApiSuccess),
          map((response) =>
            arrayFromApi<IndividualGridRow>(response, 'pledgeData', 'pledges', 'items').map(
              (row) => ({
                ...row,
                due_date: row['due_date'] ? calendarDate(row['due_date']) : null,
              }),
            ),
          ),
        )
      : of([]);
  }

  deletePledge(session: AuthSession, pledgeId: string): Observable<unknown> {
    return this.api
      .delete(
        `individual/${encodeURIComponent(this.accountId(session))}/give/pledge/${encodeURIComponent(pledgeId)}`,
      )
      .pipe(map(assertApiSuccess));
  }

  getPaymentRows(session: AuthSession): Observable<readonly IndividualGridRow[]> {
    const accountId = session.accountId;
    if (!accountId) return of([]);
    return this.api
      .post<Record<string, unknown>, { account_id: string }>(
        `${encodeURIComponent(accountId)}/wallet`,
        { account_id: accountId },
      )
      .pipe(
        map((wallet) => {
          const defaultSource = wallet['default_payment_source'] as
            Record<string, unknown> | undefined;
          const rows: IndividualGridRow[] = [];
          for (const card of arrayFromApi<IndividualGridRow>(wallet, 'charge_cards')) {
            rows.push({
              ...card,
              fundType: card['brand_of_card'],
              account: card['last_four'],
              accountType: card['type_of_card'],
              status: card['status_state'],
              wallet_id: wallet['wallet_id'],
              payment_source_id: card['card_id'],
              payment_source_type: 'charge_card',
              isDefault:
                defaultSource?.['payment_source_type'] === 'charge_card' &&
                defaultSource?.['payment_source_id'] === card['card_id'],
            });
          }
          for (const bank of arrayFromApi<IndividualGridRow>(wallet, 'bank_accounts')) {
            rows.push({
              ...bank,
              fundType: bank['bank_name'],
              account: bank['last_four'],
              accountType: bank['account_type'],
              status: bank['status_state'],
              wallet_id: wallet['wallet_id'],
              payment_source_id: bank['bank_id'],
              payment_source_type: 'ach',
              isDefault:
                defaultSource?.['payment_source_type'] === 'ach' &&
                defaultSource?.['payment_source_id'] === bank['bank_id'],
            });
          }
          for (const paypal of arrayFromApi<IndividualGridRow>(
            wallet,
            'paypal_commerce_paypal_accounts',
          )) {
            rows.push({
              ...paypal,
              fundType: 'PayPal',
              account: paypal['email'],
              accountType: paypal['account_type'],
              status: paypal['status_state'],
              wallet_id: wallet['wallet_id'],
              payment_method_id: paypal['payment_source_id'],
              payment_source_type: 'paypal_commerce_paypal',
              isDefault:
                defaultSource?.['payment_source_type'] === 'paypal_commerce_paypal' &&
                defaultSource?.['payment_source_id'] === paypal['payment_source_id'],
            });
          }
          for (const venmo of arrayFromApi<IndividualGridRow>(
            wallet,
            'paypal_commerce_venmo_accounts',
          )) {
            rows.push({
              ...venmo,
              fundType: 'Venmo',
              account: stringValue(venmo['username']).trim() || venmo['email'],
              accountType: venmo['account_type'],
              status: venmo['status_state'],
              wallet_id: wallet['wallet_id'],
              payment_source_type: 'paypal_commerce_venmo',
              isDefault: false,
            });
          }
          return rows;
        }),
      );
  }

  getWallet(session: AuthSession): Observable<Record<string, unknown> | null> {
    const accountId = this.accountId(session);
    return accountId
      ? this.api
          .post<Record<string, unknown>, Record<string, unknown>>(`${accountId}/wallet`, {
            account_id: accountId,
          })
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  getWalletSetup(session: AuthSession): Observable<WalletSetupResponse | null> {
    const accountId = this.accountId(session);
    return accountId
      ? this.api
          .get<WalletSetupResponse>(`${accountId}/wallet/setup`)
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  addPaymentSource(
    walletId: string,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown> | null> {
    return walletId
      ? this.api
          .post<Record<string, unknown>, Record<string, unknown>>(
            `wallet/${walletId}/paymentsource`,
            request,
          )
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  updateDefaultPaymentSource(
    session: AuthSession,
    walletId: string,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown> | null> {
    const accountId =
      session.accountType?.toLowerCase() === 'organization'
        ? session.organizationId
        : session.accountId;
    return accountId && walletId
      ? this.api
          .put<Record<string, unknown>, Record<string, unknown>>(
            `${accountId}/wallet/${walletId}/paymentsource/default`,
            request,
          )
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  getSponsorRows(session: AuthSession): Observable<readonly IndividualGridRow[]> {
    const accountId = this.accountId(session);
    return accountId
      ? this.api.get<unknown>(`individual/${accountId}/campaigns/sponsored`).pipe(
          map((response) =>
            arrayFromApi<IndividualGridRow>(response, 'sponsored_campaigns', 'items'),
          ),
          catchError(() => of([])),
        )
      : of([]);
  }

  loadSponsorships(session: AuthSession): Observable<readonly IndividualGridRow[]> {
    return this.api
      .get<unknown>(`individual/${encodeURIComponent(this.accountId(session))}/campaigns/sponsored`)
      .pipe(
        map((response) =>
          arrayFromApi<IndividualGridRow>(response, 'sponsored_campaigns', 'items'),
        ),
      );
  }

  getSponsorship(session: AuthSession, id: string): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(
      `individual/${encodeURIComponent(this.accountId(session))}/campaigns/sponsored/${encodeURIComponent(id)}`,
    );
  }

  saveSponsorship(
    session: AuthSession,
    id: string,
    campaign: Record<string, unknown>,
  ): Observable<unknown> {
    const individualId = this.accountId(session);
    return this.api
      .put(
        `individual/${encodeURIComponent(individualId)}/campaigns/sponsored/${encodeURIComponent(id)}`,
        {
          individual_id: individualId,
          campaign_id: id,
          campaign: { ...campaign, individual_id: individualId },
        },
      )
      .pipe(map(assertApiSuccess));
  }

  deleteSponsorship(session: AuthSession, id: string): Observable<unknown> {
    return this.api
      .delete(
        `individual/${encodeURIComponent(this.accountId(session))}/campaigns/sponsored/${encodeURIComponent(id)}`,
      )
      .pipe(map(assertApiSuccess));
  }

  getRewardRows(session: AuthSession): Observable<readonly IndividualGridRow[]> {
    return this.getSponsorRows(session);
  }

  getReferralRows(session: AuthSession): Observable<readonly IndividualGridRow[]> {
    return forkJoin({
      referrals: this.myAccount.getReferrals(session).pipe(catchError(() => of([]))),
      credit: this.myAccount.getReferralCredit(session).pipe(catchError(() => of(null))),
    }).pipe(
      map(({ referrals }) => referrals as readonly IndividualGridRow[]),
      catchError(() => of([])),
    );
  }

  getGivingSetup(session: AuthSession): Observable<GivingSetupResponse | null> {
    const accountId = this.accountId(session);
    return accountId
      ? this.api
          .get<GivingSetupResponse>(`${accountId}/give/recurring/setup`)
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  getGivingFees(organizationId: string): Observable<Record<string, unknown>> {
    return this.api
      .get<Record<string, unknown>>(
        `organization/${encodeURIComponent(organizationId)}/coverfees/6000`,
      )
      .pipe(map(assertApiSuccess));
  }

  getGivingCampaign(campaignId: string): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(`campaign/${encodeURIComponent(campaignId)}/info`);
  }

  getCampaignIntakeSettings(campaignId: string): Observable<Record<string, unknown>> {
    return campaignAdminApi.getCampaignIntakeSettings(this.api, campaignId, false);
  }

  recordGivingEmailAction(
    session: AuthSession,
    emailId: string,
    actionId: string,
    campaignId: string,
    kind: string,
    amount: number,
  ): Observable<unknown> {
    return this.api.put('organization/tracking/email/' + encodeURIComponent(emailId) + '/status', {
      account_id: this.accountId(session),
      email_id: emailId,
      action_id: actionId,
      action_tracking: {
        action_id: actionId,
        action_name: kind === 'recurring' ? 'Recurring Giving' : 'Pledge Giving',
        action_page: true,
        action_amount: amount,
        action_outcome: '',
        campaign_id: campaignId,
      },
    });
  }

  getPledgePayment(session: AuthSession, pledgeId: string): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(
      `individual/${encodeURIComponent(this.accountId(session))}/give/pledge/${encodeURIComponent(pledgeId)}`,
    );
  }

  getRecurringPayment(
    session: AuthSession,
    schedulePaymentId: string,
  ): Observable<Record<string, unknown> | null> {
    const accountId = this.accountId(session);
    return accountId && schedulePaymentId
      ? this.api
          .get<Record<string, unknown>>(`${accountId}/give/recurring/${schedulePaymentId}`)
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  saveRecurringPayment(
    session: AuthSession,
    schedulePaymentId: string | null,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown> | null> {
    const accountId = this.accountId(session);
    if (!accountId) return of(null);
    return schedulePaymentId
      ? this.api
          .put<Record<string, unknown>, Record<string, unknown>>(
            `${accountId}/give/recurring/${schedulePaymentId}`,
            request,
          )
      : this.api
          .post<Record<string, unknown>, Record<string, unknown>>(
            `${accountId}/give/recurring`,
            request,
          );
  }

  savePledgePayment(
    session: AuthSession,
    pledgeId: string | null,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown> | null> {
    const accountId = this.accountId(session);
    if (!accountId) return of(null);
    return pledgeId
      ? this.api
          .put<Record<string, unknown>, Record<string, unknown>>(
            `individual/${accountId}/give/pledge/${pledgeId}`,
            request,
          )
          .pipe(catchError(() => of(null)))
      : this.api
          .post<Record<string, unknown>, Record<string, unknown>>(
            `individual/${accountId}/give/pledge`,
            request,
          )
          .pipe(catchError(() => of(null)));
  }

  getPledgeHistory(
    organizationId: string,
    contactId: string,
    pledgeId: string,
  ): Observable<Record<string, unknown> | null> {
    return organizationId && contactId && pledgeId
      ? this.api
          .get<Record<string, unknown>>(
            `organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}/payments`,
          )
          .pipe(map(assertApiSuccess), catchError(() => of(null)))
      : of(null);
  }

  getTicketStatus(ticketId: string): Observable<TicketStatusResponse | null> {
    return ticketId
      ? this.api
          .get<TicketStatusResponse>(`ticket/${ticketId}/info`)
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  updateTicketStatus(
    session: AuthSession,
    ticketId: string,
    status: string,
  ): Observable<Record<string, unknown> | null> {
    const accountId = session.organizationId || session.accountId;
    return ticketId && accountId
      ? this.api
          .put<Record<string, unknown>, Record<string, unknown>>(`ticket/${ticketId}/info`, {
            account_id: accountId,
            ticket_id: ticketId,
            ticket_status: status,
          })
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  getClassAdmission(admissionId: string): Observable<ClassAdmissionResponse | null> {
    return admissionId
      ? this.api
          .get<ClassAdmissionResponse>(`classes/${admissionId}/info`)
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  updateClassAdmission(
    session: AuthSession,
    admissionId: string,
    status: string,
  ): Observable<Record<string, unknown> | null> {
    const accountId = session.organizationId || session.accountId;
    return admissionId && accountId
      ? this.api
          .put<Record<string, unknown>, Record<string, unknown>>(`classes/${admissionId}/info`, {
            account_id: accountId,
            signedup_admissionid: admissionId,
            class_status: status,
          })
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  /** Find & Give imports a listed nonprofit when Web has no active dashboard yet. */
  async getDonationCampaigns(
    organization: IndividualOrganizationRow,
  ): Promise<readonly IndividualGridRow[]> {
    const ein = organization.ein ? String(organization.ein).padStart(9, '0') : '';
    const path = ein
      ? `organization/ein/${encodeURIComponent(ein)}/dashboard/info`
      : `organization/${encodeURIComponent(organization.organizationId ?? '')}/dashboard/info`;
    if (!ein && !organization.organizationId) throw new Error('Missing organization identifier');

    let dashboard: Record<string, unknown> | null = null;
    try {
      dashboard = await firstValueFrom(this.api.get<Record<string, unknown>>(path));
    } catch (error) {
      // Web imports an EIN only for a missing dashboard (400), never a timeout/auth error.
      if (!ein || (error as { status?: number }).status !== 400) throw error;
    }
    const campaigns = arrayFromApi<IndividualGridRow>(dashboard, 'open_campaigns');
    if (campaigns.length || !ein) return campaigns;

    const request = {
      name: organization.organizationName.trim(),
      description: String(organization['description'] ?? '').trim(),
      address: {
        street_1: String(organization['street_1'] ?? '').trim(),
        street_2: String(organization['street_2'] ?? '').trim(),
        postal_code: String(organization['postal_code'] ?? '').trim(),
        city: organization.city.trim(),
        state: organization.state.trim(),
      },
    };
    const imported = await firstValueFrom(
      this.api.post<Record<string, unknown>, typeof request>(
        `organization/ein/${encodeURIComponent(ein)}/import`,
        request,
      ),
    );
    const organizationId = String(imported['organization_id'] ?? '').trim();
    if (!organizationId) throw new Error('Organization import did not return an identifier');
    const attempts = imported['imported'] === false ? 3 : 1;
    for (let attempt = 0; attempt < attempts; attempt++) {
      dashboard = await firstValueFrom(
        this.api.get<Record<string, unknown>>(
          `organization/${encodeURIComponent(organizationId)}/dashboard/info`,
        ),
      );
      const importedCampaigns = arrayFromApi<IndividualGridRow>(dashboard, 'open_campaigns');
      if (importedCampaigns.length) return importedCampaigns;
    }
    return [];
  }

  getOrganizationDashboardInfo(organizationId: string): Observable<Record<string, unknown> | null> {
    return organizationId
      ? this.api
          .get<Record<string, unknown>>(`organization/${organizationId}/dashboard/info`)
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  getOrganizationDashboardInfoByEin(ein: string): Observable<Record<string, unknown> | null> {
    return ein
      ? this.api
          .get<Record<string, unknown>>(`organization/ein/${ein}/dashboard/info`)
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  importOrganization(
    ein: string,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown> | null> {
    return ein
      ? this.api
          .post<Record<string, unknown>, Record<string, unknown>>(
            `organization/ein/${ein}/import`,
            request,
          )
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  sponsorToNonprofit(
    session: AuthSession,
    organizationId: string,
  ): Observable<Record<string, unknown> | null> {
    const accountId = this.accountId(session);
    return accountId && organizationId
      ? this.api
          .post<Record<string, unknown>, Record<string, unknown>>(
            `individual/${accountId}/sponsorship`,
            { organization_id: organizationId },
          )
          .pipe(catchError(() => of(null)))
      : of(null);
  }

  getCampaignTeamDashboardInfo(
    campaignId: string,
    teamId: string,
  ): Observable<Record<string, unknown> | null> {
    return campaignId && teamId
      ? this.api.get<Record<string, unknown>>(
          `campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/dashboard/info`,
        )
      : of(null);
  }

  getCampaignTeamMembers(campaignId: string, teamId: string): Observable<unknown> {
    return this.api.get(
      `campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/members`,
    );
  }

  getCampaignTeamDetails(campaignId: string, teamId: string): Observable<Record<string, unknown>> {
    return this.api.get(
      `campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}`,
    );
  }

  getIndividualSponsoredTeams(individualId: string): Observable<unknown> {
    return this.api.get(`individual/${encodeURIComponent(individualId)}/sponsorship/teams`);
  }

  getIndividualSponsoredTeam(individualId: string, teamId: string): Observable<unknown> {
    return this.api.get(
      `individual/${encodeURIComponent(individualId)}/sponsorship/teams/${encodeURIComponent(teamId)}`,
    );
  }

  saveIndividualSponsoredTeam(
    individualId: string,
    teamId: string,
    request: Record<string, unknown>,
  ): Observable<unknown> {
    const path = `individual/${encodeURIComponent(individualId)}/sponsorship/teams`;
    return teamId
      ? this.api.put(`${path}/${encodeURIComponent(teamId)}`, request)
      : this.api.post(path, request);
  }

  deleteIndividualSponsoredTeam(individualId: string, teamId: string): Observable<unknown> {
    return this.api.delete(
      `individual/${encodeURIComponent(individualId)}/sponsorship/teams/${encodeURIComponent(teamId)}`,
    );
  }

  updateCampaignTeam(
    campaignId: string,
    teamId: string,
    team: Record<string, unknown>,
  ): Observable<unknown> {
    return this.api.put(
      `campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}`,
      { team },
    );
  }

  inviteCampaignTeamMembers(
    campaignId: string,
    teamId: string,
    emails: string[],
  ): Observable<unknown> {
    return this.api.post(
      `campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/invite`,
      { emails },
    );
  }

  updateCampaignTeamMember(
    campaignId: string,
    teamId: string,
    memberId: string,
    name: string,
    message: string,
  ): Observable<unknown> {
    return this.api.put(
      `campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/members/${encodeURIComponent(memberId)}`,
      { team_member: { name, message } },
    );
  }

  deleteCampaignTeamMember(
    campaignId: string,
    teamId: string,
    memberId: string,
  ): Observable<unknown> {
    return this.api.delete(
      `campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/members/${encodeURIComponent(memberId)}`,
    );
  }

  addCampaignTeamMember(
    campaignId: string,
    teamId: string,
    request: Record<string, unknown>,
  ): Observable<Record<string, unknown> | null> {
    return campaignId && teamId
      ? this.api.post<Record<string, unknown>, Record<string, unknown>>(
          `campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/members`,
          request,
        )
      : of(null);
  }

  private accountId(session: AuthSession): string {
    return session.accountId || session.organizationId;
  }
}

function escapeSql(value: string): string {
  return value.replace(/'/g, "''");
}
