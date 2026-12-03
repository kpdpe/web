import { assertApiSuccess } from '../../core/api/api-response';
import { nextRecurringDonationDate } from './recurring-donation.model';
import { Injectable } from '@angular/core';
import { firstValueFrom, catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { arrayFromApi } from '../reporting/reporting.service';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
import * as i2 from "../my-account/my-account.service";
import * as i3 from "../reporting/reporting.service";
export class IndividualService {
    api;
    myAccount;
    reporting;
    constructor(api, myAccount, reporting) {
        this.api = api;
        this.myAccount = myAccount;
        this.reporting = reporting;
    }
    getSupportedOrganizations(session) {
        const accountId = this.accountId(session);
        if (!accountId)
            return of([]);
        const sql = `SELECT distinct organizationid, organizationname, Orgcity, Orgstate FROM transactionreport where payerAccountId = '${escapeSql(accountId)}'`;
        return this.reporting.runSql(sql).pipe(map((response) => arrayFromApi(response, 'data_set')
            .map((row) => ({
            organizationName: stringValue(row['organizationname'] ?? row['organizationName']),
            organizationId: stringValue(row['organizationid'] ?? row['organizationId']),
            city: stringValue(row['orgcity'] ?? row['city']),
            state: stringValue(row['orgstate'] ?? row['state']),
            ...row,
        }))
            .filter((row) => row.organizationName)));
    }
    searchOrganizations(country, state, keyword) {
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
        return this.reporting.runSql(filters).pipe(map((response) => arrayFromApi(response, 'data_set')
            .map((row) => ({
            organizationName: stringValue(row['orgname'] ?? row['organizationName']),
            organizationId: stringValue(row['organizationid'] ?? row['organizationId']),
            ein: stringValue(row['ein']),
            city: stringValue(row['city']),
            state: stringValue(row['state']),
            ...row,
        }))
            .filter((row) => row.organizationName)));
    }
    getDonationRows(session) {
        const accountId = this.accountId(session);
        if (!accountId)
            return of([]);
        const sql = `SELECT transactiondate, givemethod, organizationname, campaign, giveamount, accounttype, tax_receipt_url, donation_type, statusstate, transactionid FROM transactionallstatus where payerAccountId = '${escapeSql(accountId)}' order by transactiondate desc`;
        return this.reporting.runSql(sql).pipe(map((response) => arrayFromApi(response, 'data_set').map((row) => ({
            ...row,
            transactionDate: row['transactiondate'] ? new Date(String(row['transactiondate'])) : null,
            campaignName: row['campaign'],
            amount: Number(row['giveamount'] ?? 0),
            giveMethod: row['givemethod'],
            accountType: row['accounttype'],
            donationtype: row['donation_type'],
            taxReceiptURL: String(row['tax_receipt_url'] || '').trim(),
        }))));
    }
    getDonationTotal(session) {
        const accountId = this.accountId(session);
        if (!accountId)
            return of(0);
        // Web uses transactionreport for the all-time total, not the date-filtered
        // transactionallstatus grid (which can also contain failed transactions).
        const sql = `SELECT sum(giveamount) as giveamount FROM transactionreport WHERE payerAccountId = '${escapeSql(accountId)}'`;
        return this.reporting.runSql(sql).pipe(map(response => {
            const row = arrayFromApi(response, 'data_set')[0];
            const amount = Number(row?.['giveamount'] ?? 0);
            return Number.isFinite(amount) ? amount : 0;
        }));
    }
    confirmPayment(transactionId, paymentIntentId) {
        return this.api.post('give/confirm/payment', {
            transaction_id: transactionId,
            payment_intent_id: paymentIntentId,
        });
    }
    getRecurringRows(session) {
        const accountId = session.accountId;
        if (!accountId)
            return of([]);
        return this.api.get(`${encodeURIComponent(accountId)}/give/recurring`).pipe(map((response) => arrayFromApi(response, 'schedule_payments', 'scheduledPaymentData', 'scheduled_payments', 'items').filter((payment) => payment.schedule_type === 'user' || payment.schedule_type === 'donate')), switchMap((payments) => {
            if (!payments.length)
                return of([]);
            const sql = `SELECT organizationid, campaignid, MAX(transactiondate) AS paid_date FROM transactionreport WHERE payeraccountid = '${escapeSql(accountId)}' AND statusstate = 'success' GROUP BY organizationid, campaignid`;
            return this.reporting.runSql(sql).pipe(map((response) => {
                const paidDates = new Map();
                for (const row of response.data_set ?? []) {
                    if (row['paid_date']) {
                        paidDates.set(`${row['organizationid']}|${row['campaignid']}`, new Date(String(row['paid_date'])));
                    }
                }
                return payments.map((payment) => ({
                    ...payment,
                    paid_date: paidDates.get(`${payment.payee_account_id}|${payment.target_source_id}`) ?? null,
                    next_due_date: nextRecurringDonationDate(payment),
                }));
            }));
        }));
    }
    deleteRecurringDonation(session, schedulePaymentId) {
        return this.api.delete(`${encodeURIComponent(session.accountId)}/give/recurring/${encodeURIComponent(schedulePaymentId)}`).pipe(map(assertApiSuccess));
    }
    getPledgeRows(session) {
        const accountId = this.accountId(session);
        return accountId
            ? this.api.get(`individual/${accountId}/give/pledge`).pipe(map((response) => arrayFromApi(response, 'pledgeData', 'pledges', 'items').map((row) => ({
                ...row,
                due_date: row['due_date'] ? new Date(String(row['due_date'])) : null,
            }))))
            : of([]);
    }
    deletePledge(session, pledgeId) {
        return this.api.delete(`individual/${encodeURIComponent(this.accountId(session))}/give/pledge/${encodeURIComponent(pledgeId)}`).pipe(map(assertApiSuccess));
    }
    getPaymentRows(session) {
        const accountId = session.accountId;
        if (!accountId)
            return of([]);
        return this.api
            .post(`${encodeURIComponent(accountId)}/wallet`, { account_id: accountId })
            .pipe(map((wallet) => {
            const defaultSource = wallet['default_payment_source'];
            const rows = [];
            for (const card of arrayFromApi(wallet, 'charge_cards')) {
                rows.push({
                    ...card,
                    fundType: card['brand_of_card'],
                    account: card['last_four'],
                    accountType: card['type_of_card'],
                    status: card['status_state'],
                    wallet_id: wallet['wallet_id'],
                    payment_source_id: card['card_id'],
                    payment_source_type: 'charge_card',
                    isDefault: defaultSource?.['payment_source_type'] === 'charge_card' &&
                        defaultSource?.['payment_source_id'] === card['card_id'],
                });
            }
            for (const bank of arrayFromApi(wallet, 'bank_accounts')) {
                rows.push({
                    ...bank,
                    fundType: bank['bank_name'],
                    account: bank['last_four'],
                    accountType: bank['account_type'],
                    status: bank['status_state'],
                    wallet_id: wallet['wallet_id'],
                    payment_source_id: bank['bank_id'],
                    payment_source_type: 'ach',
                    isDefault: defaultSource?.['payment_source_type'] === 'ach' &&
                        defaultSource?.['payment_source_id'] === bank['bank_id'],
                });
            }
            for (const paypal of arrayFromApi(wallet, 'paypal_commerce_paypal_accounts')) {
                rows.push({
                    ...paypal,
                    fundType: 'PayPal',
                    account: paypal['email'],
                    accountType: paypal['account_type'],
                    status: paypal['status_state'],
                    wallet_id: wallet['wallet_id'],
                    payment_method_id: paypal['payment_source_id'],
                    payment_source_type: 'paypal_commerce_paypal',
                    isDefault: defaultSource?.['payment_source_type'] === 'paypal_commerce_paypal' &&
                        defaultSource?.['payment_source_id'] === paypal['payment_source_id'],
                });
            }
            for (const venmo of arrayFromApi(wallet, 'paypal_commerce_venmo_accounts')) {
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
        }));
    }
    getWallet(session) {
        const accountId = this.accountId(session);
        return accountId
            ? this.api
                .post(`${accountId}/wallet`, {
                account_id: accountId,
            })
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    getWalletSetup(session) {
        const accountId = this.accountId(session);
        return accountId
            ? this.api
                .get(`${accountId}/wallet/setup`)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    addPaymentSource(walletId, request) {
        return walletId
            ? this.api
                .post(`wallet/${walletId}/paymentsource`, request)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    updateDefaultPaymentSource(session, walletId, request) {
        const accountId = session.accountType?.toLowerCase() === 'organization'
            ? session.organizationId
            : session.accountId;
        return accountId && walletId
            ? this.api
                .put(`${accountId}/wallet/${walletId}/paymentsource/default`, request)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    getSponsorRows(session) {
        const accountId = this.accountId(session);
        return accountId
            ? this.api.get(`individual/${accountId}/campaigns/sponsored`).pipe(map((response) => arrayFromApi(response, 'sponsored_campaigns', 'items')), catchError(() => of([])))
            : of([]);
    }
    loadSponsorships(session) {
        return this.api
            .get(`individual/${encodeURIComponent(this.accountId(session))}/campaigns/sponsored`)
            .pipe(map((response) => arrayFromApi(response, 'sponsored_campaigns', 'items')));
    }
    getSponsorship(session, id) {
        return this.api.get(`individual/${encodeURIComponent(this.accountId(session))}/campaigns/sponsored/${encodeURIComponent(id)}`);
    }
    saveSponsorship(session, id, campaign) {
        const individualId = this.accountId(session);
        return this.api.put(`individual/${encodeURIComponent(individualId)}/campaigns/sponsored/${encodeURIComponent(id)}`, {
            individual_id: individualId,
            campaign_id: id,
            campaign: { ...campaign, individual_id: individualId },
        }).pipe(map(assertApiSuccess));
    }
    deleteSponsorship(session, id) {
        return this.api.delete(`individual/${encodeURIComponent(this.accountId(session))}/campaigns/sponsored/${encodeURIComponent(id)}`).pipe(map(assertApiSuccess));
    }
    getRewardRows(session) {
        return this.getSponsorRows(session);
    }
    getReferralRows(session) {
        return forkJoin({
            referrals: this.myAccount.getReferrals(session).pipe(catchError(() => of([]))),
            credit: this.myAccount.getReferralCredit(session).pipe(catchError(() => of(null))),
        }).pipe(map(({ referrals }) => referrals), catchError(() => of([])));
    }
    getGivingSetup(session) {
        const accountId = this.accountId(session);
        return accountId
            ? this.api
                .get(`${accountId}/give/recurring/setup`)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    getGivingFees(organizationId) {
        return this.api.get(`organization/${encodeURIComponent(organizationId)}/coverfees/6000`).pipe(map(assertApiSuccess));
    }
    getGivingCampaign(campaignId) {
        return this.api.get(`campaign/${encodeURIComponent(campaignId)}/info`);
    }
    recordGivingEmailAction(session, emailId, actionId, campaignId, kind, amount) {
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
    getPledgePayment(session, pledgeId) {
        return this.api.get(`individual/${encodeURIComponent(this.accountId(session))}/give/pledge/${encodeURIComponent(pledgeId)}`);
    }
    getRecurringPayment(session, schedulePaymentId) {
        const accountId = this.accountId(session);
        return accountId && schedulePaymentId
            ? this.api
                .get(`${accountId}/give/recurring/${schedulePaymentId}`)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    saveRecurringPayment(session, schedulePaymentId, request) {
        const accountId = this.accountId(session);
        if (!accountId)
            return of(null);
        return schedulePaymentId
            ? this.api
                .put(`${accountId}/give/recurring/${schedulePaymentId}`, request)
                .pipe(catchError(() => of(null)))
            : this.api
                .post(`${accountId}/give/recurring`, request)
                .pipe(catchError(() => of(null)));
    }
    savePledgePayment(session, pledgeId, request) {
        const accountId = this.accountId(session);
        if (!accountId)
            return of(null);
        return pledgeId
            ? this.api
                .put(`individual/${accountId}/give/pledge/${pledgeId}`, request)
                .pipe(catchError(() => of(null)))
            : this.api
                .post(`individual/${accountId}/give/pledge`, request)
                .pipe(catchError(() => of(null)));
    }
    getPledgeHistory(organizationId, contactId, pledgeId) {
        return organizationId && contactId && pledgeId
            ? this.api
                .get(`organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}/payments`)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    getTicketStatus(ticketId) {
        return ticketId
            ? this.api
                .get(`ticket/${ticketId}/info`)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    updateTicketStatus(session, ticketId, status) {
        const accountId = session.organizationId || session.accountId;
        return ticketId && accountId
            ? this.api
                .put(`ticket/${ticketId}/info`, {
                account_id: accountId,
                ticket_id: ticketId,
                ticket_status: status,
            })
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    getClassAdmission(admissionId) {
        return admissionId
            ? this.api
                .get(`classes/${admissionId}/info`)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    updateClassAdmission(session, admissionId, status) {
        const accountId = session.organizationId || session.accountId;
        return admissionId && accountId
            ? this.api
                .put(`classes/${admissionId}/info`, {
                account_id: accountId,
                signedup_admissionid: admissionId,
                class_status: status,
            })
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    /** Find & Give imports a listed nonprofit when Web has no active dashboard yet. */
    async getDonationCampaigns(organization) {
        const ein = organization.ein ? String(organization.ein).padStart(9, '0') : '';
        const path = ein
            ? `organization/ein/${encodeURIComponent(ein)}/dashboard/info`
            : `organization/${encodeURIComponent(organization.organizationId ?? '')}/dashboard/info`;
        if (!ein && !organization.organizationId)
            throw new Error('Missing organization identifier');
        let dashboard = null;
        try {
            dashboard = await firstValueFrom(this.api.get(path));
        }
        catch (error) {
            // Web imports an EIN only for a missing dashboard (400), never a timeout/auth error.
            if (!ein || error.status !== 400)
                throw error;
        }
        const campaigns = arrayFromApi(dashboard, 'open_campaigns');
        if (campaigns.length || !ein)
            return campaigns;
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
        const imported = await firstValueFrom(this.api.post(`organization/ein/${encodeURIComponent(ein)}/import`, request));
        const organizationId = String(imported['organization_id'] ?? '').trim();
        if (!organizationId)
            throw new Error('Organization import did not return an identifier');
        const attempts = imported['imported'] === false ? 3 : 1;
        for (let attempt = 0; attempt < attempts; attempt++) {
            dashboard = await firstValueFrom(this.api.get(`organization/${encodeURIComponent(organizationId)}/dashboard/info`));
            const importedCampaigns = arrayFromApi(dashboard, 'open_campaigns');
            if (importedCampaigns.length)
                return importedCampaigns;
        }
        return [];
    }
    getOrganizationDashboardInfo(organizationId) {
        return organizationId
            ? this.api
                .get(`organization/${organizationId}/dashboard/info`)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    getOrganizationDashboardInfoByEin(ein) {
        return ein
            ? this.api
                .get(`organization/ein/${ein}/dashboard/info`)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    importOrganization(ein, request) {
        return ein
            ? this.api
                .post(`organization/ein/${ein}/import`, request)
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    sponsorToNonprofit(session, organizationId) {
        const accountId = this.accountId(session);
        return accountId && organizationId
            ? this.api
                .post(`individual/${accountId}/sponsorship`, { organization_id: organizationId })
                .pipe(catchError(() => of(null)))
            : of(null);
    }
    getCampaignTeamDashboardInfo(campaignId, teamId) {
        return campaignId && teamId
            ? this.api.get(`campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/dashboard/info`)
            : of(null);
    }
    getCampaignTeamMembers(campaignId, teamId) {
        return this.api.get(`campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/members`);
    }
    getCampaignTeamDetails(campaignId, teamId) {
        return this.api.get(`campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}`);
    }
    getIndividualSponsoredTeams(individualId) {
        return this.api.get(`individual/${encodeURIComponent(individualId)}/sponsorship/teams`);
    }
    getIndividualSponsoredTeam(individualId, teamId) {
        return this.api.get(`individual/${encodeURIComponent(individualId)}/sponsorship/teams/${encodeURIComponent(teamId)}`);
    }
    saveIndividualSponsoredTeam(individualId, teamId, request) {
        const path = `individual/${encodeURIComponent(individualId)}/sponsorship/teams`;
        return teamId
            ? this.api.put(`${path}/${encodeURIComponent(teamId)}`, request)
            : this.api.post(path, request);
    }
    deleteIndividualSponsoredTeam(individualId, teamId) {
        return this.api.delete(`individual/${encodeURIComponent(individualId)}/sponsorship/teams/${encodeURIComponent(teamId)}`);
    }
    updateCampaignTeam(campaignId, teamId, team) {
        return this.api.put(`campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}`, { team });
    }
    inviteCampaignTeamMembers(campaignId, teamId, emails) {
        return this.api.post(`campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/invite`, { emails });
    }
    updateCampaignTeamMember(campaignId, teamId, memberId, name, message) {
        return this.api.put(`campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/members/${encodeURIComponent(memberId)}`, { team_member: { name, message } });
    }
    deleteCampaignTeamMember(campaignId, teamId, memberId) {
        return this.api.delete(`campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/members/${encodeURIComponent(memberId)}`);
    }
    addCampaignTeamMember(campaignId, teamId, request) {
        return campaignId && teamId
            ? this.api.post(`campaign/${encodeURIComponent(campaignId)}/teams/${encodeURIComponent(teamId)}/members`, request)
            : of(null);
    }
    accountId(session) {
        return session.accountId || session.organizationId;
    }
    static ɵfac = function IndividualService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || IndividualService)(i0.ɵɵinject(i1.ApiClientService), i0.ɵɵinject(i2.MyAccountService), i0.ɵɵinject(i3.ReportingService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: IndividualService, factory: IndividualService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }, { type: i2.MyAccountService }, { type: i3.ReportingService }], null); })();
function stringValue(value) {
    return (typeof value === 'string' ? value : value === null || value === undefined ? '' : String(value)).trim();
}
function escapeSql(value) {
    return value.replace(/'/g, "''");
}
