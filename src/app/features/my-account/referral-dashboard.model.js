import { Directive, inject, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { MyAccountService } from './my-account.service';
import { arrayFromApi } from '../reporting/reporting.service';
import * as i0 from "@angular/core";
export function referralRows(value, key) {
    return arrayFromApi(value, key).map(row => {
        const result = { ...row };
        for (const field of ['create_date', 'earned_date', 'available_date', 'paid_date', 'post_date', 'redeemed_date']) {
            if (result[field]) {
                const date = new Date(String(result[field]));
                result[field] = isNaN(date.getTime()) ? null : date;
            }
        }
        for (const field of ['amount', 'gross_transaction_amount', 'platform_fee_amount', 'commission_rate', 'commission_amount']) {
            if (result[field] != null)
                result[field] = Number(result[field]);
        }
        return result;
    });
}
export class ReferralDashboardModel {
    api = inject(ApiClientService);
    accounts = inject(MyAccountService);
    session = inject(AuthSessionService).session;
    info = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "info" }] : /* istanbul ignore next */ []));
    earnings = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "earnings" }] : /* istanbul ignore next */ []));
    commissionInfo = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "commissionInfo" }] : /* istanbul ignore next */ []));
    referrals = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "referrals" }] : /* istanbul ignore next */ []));
    payouts = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "payouts" }] : /* istanbul ignore next */ []));
    commissions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "commissions" }] : /* istanbul ignore next */ []));
    credits = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "credits" }] : /* istanbul ignore next */ []));
    redemptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "redemptions" }] : /* istanbul ignore next */ []));
    balance = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "balance" }] : /* istanbul ignore next */ []));
    link = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "link" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    errors = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errors" }] : /* istanbul ignore next */ []));
    pending = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pending" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    requiresOnboarding = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "requiresOnboarding" }] : /* istanbul ignore next */ []));
    program = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "program" }] : /* istanbul ignore next */ []));
    emailOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "emailOpen" }] : /* istanbul ignore next */ []));
    verificationOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "verificationOpen" }] : /* istanbul ignore next */ []));
    programCode = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] });
    status = new FormControl('all', { nonNullable: true });
    year = new FormControl(new Date(), { nonNullable: true });
    month = new FormControl(new Date().getMonth() + 1);
    statuses = ['All', 'Pending', 'Available', 'Redeemed', 'Paid', 'Reversed', 'Cancelled'].map(name => ({ name, value: name.toLowerCase() }));
    months = Array.from({ length: 12 }, (_, i) => ({ name: new Date(2026, i).toLocaleString('en-US', { month: 'long' }), value: i + 1 }));
    get root() { return `/${encodeURIComponent(this.session()?.accountId || '')}`; }
    get available() { return Number(this.commissionInfo()['available_amount'] || 0); }
    get canCollect() { return this.commissionInfo()['can_collect'] === true && !this.requiresOnboarding() && !this.errors()['commissions'] && !this.errors()['onboarding status'] && this.pending() === 0; }
    ngOnInit() { this.reload(); }
    read(name, source, next) {
        this.pending.update(n => n + 1);
        this.errors.update(errors => { const copy = { ...errors }; delete copy[name]; return copy; });
        source.pipe(finalize(() => this.pending.update(n => n - 1))).subscribe({ next,
            error: () => this.errors.update(errors => ({ ...errors, [name]: `Unable to load ${name}. Please retry.` })),
        });
    }
    reload() {
        const session = this.session();
        if (!session) {
            this.message.set('Please sign in to view referrals.');
            return;
        }
        this.read('referral link', this.accounts.getReferralLink(session), value => this.link.set(String(value || '').trim()));
        this.read('program information', this.accounts.getReferralInfo(session), value => { this.info.set(value); this.programCode.setValue(String(value['program_code'] || '')); });
        this.read('referrals', this.accounts.getReferrals(session), value => this.referrals.set(referralRows(value, 'referrals')));
        this.read('earnings', this.accounts.getReferralEarnings(session), value => {
            const summary = (value['earnings_summary'] || value);
            this.earnings.set(summary);
            if (summary['require_onboarding'] === true)
                this.requiresOnboarding.set(true);
        });
        this.read('onboarding status', this.api.get(`${this.root}/onboarded`), value => {
            const result = typeof value === 'object' && value !== null ? value['status'] : value;
            this.requiresOnboarding.set(!(result === true || result === 'onboarded') || this.earnings()['require_onboarding'] === true);
        });
        this.read('payout history', this.accounts.getReferralPayouts(session), value => this.payouts.set(referralRows(value, 'payout_history_item')));
        this.read('referral credits', this.accounts.getReferralCredit(session), value => {
            this.balance.set(Number(value['credit_balance'] || 0));
            this.credits.set(referralRows(value, 'referral_credits'));
        });
        this.loadCommissions();
        this.loadRedemptions();
    }
    loadCommissions() {
        const session = this.session();
        if (!session)
            return;
        this.read('commissions', this.accounts.getReferralCommissions(session, this.status.value), value => {
            this.commissionInfo.set(value);
            this.commissions.set(referralRows(value, 'commissions'));
        });
    }
    loadRedemptions() {
        if (!this.session() || !this.year.value || isNaN(this.year.value.getTime()))
            return;
        const month = this.month.value;
        this.read('redemption history', this.api.get(`${this.root}/referral/redeem/history/${this.year.value.getFullYear()}${month ? '/' + month : ''}`), value => this.redemptions.set(referralRows(value, 'referral_credits')));
    }
    details() {
        this.read('program details', this.api.get(`${this.root}/referral/program/${encodeURIComponent(String(this.info()['program_code'] || 'default-program'))}`), value => this.program.set((value['referral_program'] || value)));
    }
    updateProgram() {
        const session = this.session();
        if (!session || this.busy())
            return;
        const code = this.programCode.value.trim();
        if (!code) {
            this.message.set('Please enter a valid program code.');
            this.programCode.markAsTouched();
            return;
        }
        this.mutate(this.accounts.updateReferralProgramCode(session, code), result => {
            if (!result['referral_program']) {
                this.message.set('Referral program does not exist.');
                return;
            }
            this.program.set(result['referral_program']);
            this.message.set('Referral program updated successfully.');
            this.reload();
        });
    }
    mutate(source, next) {
        if (this.busy())
            return;
        this.busy.set(true);
        this.message.set('');
        source.pipe(finalize(() => this.busy.set(false))).subscribe({ next,
            error: () => this.message.set('The action failed. Please try again. Your information has been kept.'),
        });
    }
    collect() {
        if (!this.canCollect || this.busy())
            return;
        this.mutate(this.api.post(`${this.root}/referral/commissions/collect`, { amount: this.available }), result => {
            this.message.set(String(result['message'] || (result['success'] || result['status'] === 'success' ? 'Commission collected successfully.' : 'Unable to collect commissions.')));
            if (result['success'] || result['status'] === 'success')
                this.reload();
        });
    }
    redeem() {
        if (!this.balance() || this.busy())
            return;
        this.mutate(this.api.post(`${this.root}/referral/redeem`, { account_id: this.session()?.accountId }), result => {
            this.message.set(String(result['message'] || 'Unable to redeem credits.'));
            if (result['status'] === 'require-connected-token')
                this.verificationOpen.set(true);
            if (result['status'] === 'success')
                this.reload();
        });
    }
    verify() {
        const session = this.session();
        if (!session)
            return;
        const individual = ['individual', 'user'].includes(session.accountType.trim().toLowerCase());
        const path = individual ? `/individual/${encodeURIComponent(session.accountId)}/verify` : `${this.root}/onboarding/organization`;
        this.mutate(this.api.post(path, { account_id: session.accountId, account_type: individual ? 'individual' : 'organization' }), result => {
            const url = this.safeUrl(String(result['onboarding_url'] || ''));
            if (url)
                window.location.assign(url);
            else
                this.message.set('Verification link is unavailable. Please try again.');
        });
    }
    async copyLink() {
        if (!this.link())
            return;
        try {
            await navigator.clipboard.writeText(this.link());
            this.message.set('Referral link copied.');
        }
        catch {
            this.message.set('Unable to copy automatically. Your referral link: ' + this.link());
        }
    }
    safeUrl(value) { try {
        const url = new URL(value);
        return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    }
    catch {
        return '';
    } }
    homeUrl(row) { return `${appEnvironment.campaignSiteUrl.replace(/\/$/, '')}/campaign?organizationid=${encodeURIComponent(String(row['referee_id'] || '').trim())}`; }
    shareUrl() {
        const session = this.session();
        const individual = ['individual', 'user'].includes(session?.accountType.trim().toLowerCase() || '');
        const query = new URLSearchParams({ [individual ? 'individualid' : 'organizationid']: session?.accountId || '', referral_code: String(this.info()['referral_code'] || ''), programid: String(this.info()['program_id'] || '') });
        return `${appEnvironment.campaignSiteUrl.replace(/\/$/, '')}/referral?${query}`;
    }
    emailUrl(provider) {
        const subject = encodeURIComponent('Start Fundraising Today — No Platform Fees');
        const body = encodeURIComponent(`Hi,\n\nMany nonprofits struggle with expensive fundraising tools, complicated setup processes, and high transaction costs.\n\nThat's why I wanted to introduce you to GiveAnywhere—a modern fundraising platform designed to help organizations raise more money while keeping costs low.\n\nWhy organizations are choosing GiveAnywhere:\n✔ Launch fundraising campaigns in minutes\n✔ Accept online donations securely\n✔ Manage events, raffles, auctions, and fundraising activities in one place\n✔ Built specifically for nonprofits\n\nIf your organization is planning any fundraising this year, it's worth taking a look.\n\nStart here:\n${this.link()}\n\nI think you'll be pleasantly surprised by how easy it is to get started.`);
        return provider === 'gmail' ? `https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}` : `https://outlook.cloud.microsoft/mail/deeplink/compose?subject=${subject}&body=${body}`;
    }
    errorMessages() { return Object.values(this.errors()); }
    amount(value) { return Number(value || 0); }
    date(value) { const date = new Date(String(value)); return isNaN(date.getTime()) ? null : date; }
    programAttributes() {
        return Object.entries((this.program()?.['program_attributes'] || {}))
            .filter(([, value]) => value != null && typeof value !== 'object')
            .map(([key, value]) => [key.replace(/([a-z])([A-Z])/g, '$1 $2').replaceAll('_', ' ').replace(/^./, s => s.toUpperCase()), value]);
    }
    static ɵfac = function ReferralDashboardModel_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ReferralDashboardModel)(); };
    static ɵdir = /*@__PURE__*/ i0.ɵɵdefineDirective({ type: ReferralDashboardModel });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ReferralDashboardModel, [{
        type: Directive
    }], null, null); })();
