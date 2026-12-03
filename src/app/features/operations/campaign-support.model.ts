export type CampaignRecordType = 'campaign' | 'general_fund' | 'event' | 'raffle' | 'auction' | 'store' | 'class';

export interface CampaignSupportContext {
  readonly operator_id: string;
  readonly runway: string;
  readonly organization: {
    readonly organization_id: string;
    readonly name: string;
    readonly status_state: string;
    readonly time_zone: string;
    readonly currency: string;
  };
  readonly record: {
    readonly record_id: string;
    readonly record_type: CampaignRecordType;
    readonly organization_id: string;
    readonly name: string;
    readonly status_state: string;
    readonly total_raised: number;
    readonly donation_count: number;
    readonly public_url: string;
    readonly poster_url: string;
    readonly qrcode_url: string;
  } | null;
}

export function validateSupportContext(
  context: CampaignSupportContext,
  organizationId: string,
  recordId?: string,
  recordType?: CampaignRecordType,
): CampaignSupportContext {
  if (!context?.operator_id || !context.runway || context.organization?.organization_id !== organizationId ||
      (recordId && (context.record?.record_id !== recordId || context.record?.record_type !== recordType ||
        context.record?.organization_id !== organizationId))) {
    throw new Error('The support context changed. Select the organization again.');
  }
  return context;
}
