import { describe, expect, it } from 'vitest';
import * as queries from './reporting-crm-queries';

const criteria: queries.CrmReportCriteria = {
  organizationId: "organization'one",
  startDate: new Date(2026, 0, 1),
  endDate: new Date(2026, 1, 2),
  campaignIds: ["campaign'one"],
};

describe('Source CRM query contracts', () => {
  for (const [name, buildQuery] of Object.entries(queries)) {
    it(`${name} preserves escaped tenant and date scope`, () => {
      const query = buildQuery(criteria);
      expect(query).toContain("organization''one");
      expect(query).toContain('2026-01-01');
      expect(query).toContain('2026-02-02');
      expect(query).not.toContain('${');
    });
  }

  it('retains campaign scope only where Web defines it', () => {
    for (const buildQuery of [
      queries.emailFundRaisedQuery,
      queries.averageEmailDonationQuery,
      queries.emailConversionSummaryQuery,
    ]) {
      expect(buildQuery(criteria)).toContain("campaign''one");
      expect(buildQuery({ ...criteria, campaignIds: [] })).not.toContain('IN ()');
    }
    for (const buildQuery of [
      queries.emailOpenSummaryQuery,
      queries.emailClickSummaryQuery,
      queries.emailOpenTrendQuery,
      queries.emailClickTrendQuery,
      queries.emailConversionTrendQuery,
      queries.emailActionFundQuery,
    ]) {
      expect(buildQuery(criteria)).not.toContain("campaign''one");
    }
  });

  it('corrects missing conversion CTE aliases and zero denominators without changing attribution', () => {
    const query = queries.emailConversionSummaryQuery(criteria);
    expect(query).toContain('AS NoOfMailsClicked');
    expect(query).toContain('AS NoOfMailsConverted');
    expect(query).toContain('NULLIF(sum(NoOfMailsClicked), 0)');
    expect(query).toContain('action_amount > 0');
    expect(query).toContain("deliverystatus = 'delivery'");
  });
});
