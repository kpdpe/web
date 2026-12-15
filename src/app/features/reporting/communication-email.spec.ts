import { it, expect, describe } from 'vitest';
import { samples } from './communication.model';
import {
  change,
  mailStats,
  sampleEmail,
  emailTrends,
  measured,
  rateLabel,
} from './email-performance';

describe('Email Performance', () => {
  const now = Date.parse('2026-12-12T02:00:00Z');
  const b = sampleEmail(samples(now)[0], 0);
  it('uses sent and delivered denominators and reconciles partitions', () => {
    const s = mailStats([b]);
    expect(s.deliveryRate).toBe((100 * s.delivered!) / s.sent!);
    expect(s.clickRate).toBe((100 * s.clicks!) / s.delivered!);
    expect(s.openRate).toBe((100 * s.opens!) / s.delivered!);
    expect(s.unopened! + s.opens! + s.unknown!).toBe(s.delivered);
    expect(s.delivered! + s.bounced! + s.other!).toBe(s.sent);
  });
  it('excludes untracked messages from no recorded open', () => {
    const s = mailStats([{ ...b, mail: { ...b.mail!, open_unknown: 2 } }]);
    expect(s.openRate).toBeNull();
    expect(s.unopened).toBe(s.delivered! - s.opens! - 2);
    expect(mailStats([]).deliveryRate).toBeNull();
    expect(measured(b, { ...b.mail!, observed: 1 })).toBe(b);
  });
  it('deduplicates donations and hides incomplete conversions', () => {
    expect(mailStats([b, b]).donations.count).toBe(b.donations);
    expect(mailStats([b, { ...b, mail: undefined }]).conversion).toBeNull();
  });
  it('uses organization days and gaps', () => {
    const trend = emailTrends([{ ...b, time: now }], '2026-12-11', 2, 'America/New_York');
    expect(trend[0].sent).toBe(b.messages);
    expect(trend[1].openRate).toBeNull();
    expect(emailTrends([], '2026-01-01', 365, 'UTC')).toHaveLength(12);
  });
  it('compares rates in points and handles small values', () => {
    expect(change(7, 5, true)?.label).toBe('+2.0 pp');
    expect(change(7, 0)).toBeNull();
    expect(rateLabel(0.01)).toBe('<0.1%');
  });
});
