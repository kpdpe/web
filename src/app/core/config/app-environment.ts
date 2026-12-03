import { environment } from '../../../environments/environment';

export interface AppEnvironment {
  /** Enable only after the structured-template backend is deployed and qualified. */
  /** Optional proposal route, enabled locally only after DEV gateway verification. */
  readonly emailProposalPath?: string;
  readonly emailBuilderEnabled?: boolean;
  readonly emailBuilderOrganizations?: readonly string[];
  /** Remains empty until protected media routes and native image decoding are qualified. */
  readonly emailMediaOrganizations?: readonly string[];
  readonly donationPolicyAdministration?: { readonly enabled: boolean; readonly path: string };
  readonly localResourcePreview?: boolean;
  readonly production: boolean;
  readonly apiBaseUrl: string;
  readonly sampleReporting?: { readonly apiBaseUrl: string; readonly organizationId: string };
  readonly siteUrl: string;
  readonly campaignSiteUrl: string;
  readonly paymentIntakeUrl: string;
  readonly stripePublishableKey: string;
  readonly syncfusionLicenseKey: string;
  readonly apiEndpoints: {
    readonly login: string;
    readonly createAccount: string;
    readonly createIndividual: string;
    readonly createOrganization: string;
    readonly campaignDashboard: string;
    readonly campaign: string;
    readonly campaignInfo: string;
    readonly organizationCampaigns: string;
    readonly organizationProfile: string;
    readonly sponsoredCampaignsDashboard: string;
    readonly donorContacts: string;
    readonly donorContact: string;
    readonly donorContactGroups: string;
    readonly resourceCenterContent: string;
    readonly resourceCenterArticles: string;
    readonly resourceCenterCategories: string;
    readonly resourceCenterFeatured: string;
    readonly resourceCenterSearch: string;
    readonly resourceCenterFaqs: string;
    readonly resourceCenterTestimonials: string;
    readonly contactUs: string;
  };
}

export const appEnvironment: AppEnvironment = environment;

/** Rollout availability only; CRM authorization still controls access and mutations. */
export function emailBuilderEnabledForOrganization(organizationId: string): boolean {
  return !!organizationId && (appEnvironment.emailBuilderEnabled === true
    || appEnvironment.emailBuilderOrganizations?.includes(organizationId) === true);
}
