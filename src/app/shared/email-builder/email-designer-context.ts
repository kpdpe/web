import { EmailBlockType, EMAIL_STANDARD_BLOCKS, EMAIL_FUNDRAISING_BLOCKS } from './email-document';

/** Editor capabilities only. Server policies independently authorize every document. */
export interface EmailDesignerContext {
  context: 'PLATFORM_MARKETING' | 'NONPROFIT_CRM';
  blockTypes: readonly EmailBlockType[];
  personalizationFields: readonly string[];
  enableAI: boolean;
  enableActions: boolean;
  managedResourceTypes?: readonly string[];
}

export const NONPROFIT_EMAIL_CONTEXT: EmailDesignerContext = {
  context: 'NONPROFIT_CRM',
  blockTypes: [...EMAIL_STANDARD_BLOCKS, ...EMAIL_FUNDRAISING_BLOCKS, 'columns', 'custom-html'],
  personalizationFields: ['contact.first_name', 'contact.last_name', 'organization.name', 'campaign.name', 'campaign.goal', 'event.name', 'event.date', 'donor.total_given'],
  enableAI: true,
  enableActions: true,
};

export const MARKETING_EMAIL_CONTEXT: EmailDesignerContext = {
  context: 'PLATFORM_MARKETING',
  managedResourceTypes: ['platform-resource', 'platform-promotion', 'platform-spotlight', 'platform-plan'],
  blockTypes: [...EMAIL_STANDARD_BLOCKS, 'columns', 'custom-html'],
  personalizationFields: [],
  enableAI: false,
  enableActions: false,
};
