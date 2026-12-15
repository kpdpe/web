import { Injectable } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { preparePolicyDraft } from './donation-policy-review.model';

type Draft = ReturnType<typeof preparePolicyDraft>;
export interface ReviewedPolicy { command: Record<string, any>; organization: string; campaign: string; }

@Injectable({ providedIn: 'root' })
export class DonationPolicyTransport {
  constructor(private readonly api: ApiClientService, private readonly auth: AuthSessionService) {}

  available(organization: string): boolean {
    const config = appEnvironment.donationPolicyAdministration;
    const owner = this.auth.session();
    return config?.enabled === true && /^\/[a-z0-9][a-z0-9/-]*$/i.test(config.path) && !config.path.includes('//') &&
      this.auth.isAuthenticated() && owner?.accountType === 'organization' && owner.accountId === organization;
  }

  async review(draft: Draft): Promise<ReviewedPolicy> {
    if (!this.available(draft.organization_id)) throw new Error('Owner policy review is unavailable.');
    const response = await firstValueFrom(this.api.post<any, object>(appEnvironment.donationPolicyAdministration!.path, {
      operation: 'review', operation_id: crypto.randomUUID(), organization: draft.organization_id,
      campaign: draft.campaign_id, expected_revision: 0,
    }).pipe(timeout(3000)));
    const review = response?.result;
    const settings = review?.settings;
    if (response?.code !== 'review' || review?.organization !== draft.organization_id || review?.campaign !== draft.campaign_id ||
        !Number.isSafeInteger(review?.expected_revision) || review.expected_revision < 0 || !/^[a-f0-9]{64}$/.test(review?.settings_fingerprint) ||
        settings?.OrganizationID !== draft.organization_id || settings?.IntakeSettingsID !== draft.campaign_id ||
        !['dev', 'development', 'prod'].includes(settings?.Runway) || settings?.Optimization !== true ||
        settings?.PredefinedAmounts?.some((item: any) => item.frequency !== 'onetime') ||
        JSON.stringify(settings?.AllowCurrencies) !== '["USD"]') throw new Error('Fresh server settings are unavailable.');
    const serverDraft = preparePolicyDraft({
      organizationId: draft.organization_id, campaignId: draft.campaign_id, defaultFrequency: settings.DefaultFrequency,
      recurringFrequencies: settings.RecurringFrequencies, allowCustomDonation: settings.AllowCustomDonation,
      minimumDonationAmount: settings.MinimumDonationAmount,
      predefinedAmounts: settings.PredefinedAmounts?.map((item: any) => ({ amount: item.amount, description: item.description })),
    }, draft.proposed_mode, draft.actions[1].presets_minor.map(value => (value / 100).toFixed(2)).join(', '), draft.actions[0].probability_basis_points / 100);
    if (serverDraft.minimum_minor !== draft.minimum_minor || JSON.stringify(serverDraft.actions) !== JSON.stringify(draft.actions)) {
      throw new Error('Saved settings differ from this draft. Save settings and prepare a new draft.');
    }
    const version = crypto.randomUUID();
    return { organization: draft.organization_id, campaign: draft.campaign_id, command: {
      operation: 'publish', operation_id: crypto.randomUUID(), organization: draft.organization_id, campaign: draft.campaign_id,
      expected_revision: review.expected_revision,
      policy: { Runway: settings.Runway, Organization: draft.organization_id, Campaign: draft.campaign_id,
        Experiment: version, AllocationVersion: version, PolicyVersion: version, SettingsFingerprint: review.settings_fingerprint,
        Mode: draft.proposed_mode, Currency: 'usd', AllowCustomAmount: true, MinimumMinor: draft.minimum_minor, MaximumMinor: 100000000,
        Actions: draft.actions.map(action => ({ Id: action.id, PresetsMinor: [...action.presets_minor],
          ProbabilityBasisPoints: action.probability_basis_points, Holdout: action.holdout })),
      },
    } };
  }

  async publish(review: ReviewedPolicy): Promise<void> {
    if (!this.available(review.organization)) throw new Error('Owner publication is unavailable.');
    const response = await firstValueFrom(this.api.post<any, object>(appEnvironment.donationPolicyAdministration!.path, review.command).pipe(timeout(3000)));
    if (response?.code !== 'applied' || response?.result?.ServingAuthorized !== false ||
        response.result.Revision !== review.command['expected_revision'] + 1) throw new Error('Publication was not confirmed. Refresh review before changing the proposal.');
  }
}
