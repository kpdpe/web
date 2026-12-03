import { periodChange, validateOverview, CampaignOverviewResponseError, campaignOverviewErrorMessage } from './campaign-overview.model';
describe('Campaign overview reporting', () => {
  it('does not convert an undeployed or partial API response into zero metrics', () => {
    expect(() => validateOverview({ items: [] } as any,12)).toThrow();
    expect(() => validateOverview({ months: 6 } as any,12)).toThrow();
  });
  it('distinguishes an incompatible summary from a retryable request failure', () => {
    expect(campaignOverviewErrorMessage(new CampaignOverviewResponseError())).toContain('service version');
    expect(campaignOverviewErrorMessage(new Error('network'))).toContain('Refresh to try again');
  });
  it('keeps zero prior periods undefined instead of claiming an infinite increase', () => {
    expect(periodChange(50,0)).toContain('N/A');
    expect(periodChange(150,100)).toBe('+50.0% vs prior period');
    expect(periodChange(0,100)).toBe('-100.0% vs prior period');
  });
});
