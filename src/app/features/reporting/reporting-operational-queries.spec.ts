import { describe, expect, it } from 'vitest';
import * as queries from './reporting-operational-queries';

const criteria: queries.OperationalReportCriteria = {
  organizationId: "organization's-id",
  startDate: new Date(2026, 0, 1),
  endDate: new Date(2026, 8, 26),
  campaignIds: ["campaign's-id"],
  channels: ["store's-channel"],
};

describe('Source operational reporting contracts', () => {
  for (const [name, query] of Object.entries(queries)) {
    it(`${name} preserves escaped tenant scope and the selected date range`, () => {
      const sql = query(criteria);
      expect(sql).toContain("organization''s-id");
      expect(sql).toContain('2026-01-01');
      expect(sql).toContain('2026-09-26');
      expect(sql).not.toContain('undefined');
      expect(sql).not.toContain('${');
    });
  }

  it('keeps forecast account identity and campaign scope distinct from organization-wide metrics', () => {
    expect(queries.donationForecastQuery(criteria)).toContain("accountid ='organization''s-id'");
    expect(queries.donationForecastQuery(criteria)).toContain("campaign''s-id");
    expect(queries.donationSummaryQuery(criteria)).toContain("campaign''s-id");
    expect(queries.donorSummaryQuery(criteria)).not.toContain("campaign''s-id");
    expect(queries.channelShareQuery(criteria)).not.toContain("campaign''s-id");
  });

  it('applies escaped channel restrictions to all promo reports', () => {
    for (const query of [
      queries.promoSummaryQuery,
      queries.promoRevenueQuery,
      queries.promoTrendQuery,
    ]) {
      expect(query(criteria)).toContain("store''s-channel");
      expect(query({ ...criteria, channels: [] })).not.toMatch(/IN\s*\(\s*\)/i);
    }
  });
});
