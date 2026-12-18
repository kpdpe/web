import { apiDate } from '../../shared/forms/api-date';
export interface GivingEntry {
  amount: number;
  date: Date | null;
  campaign: string;
  organization: string;
  organizationid?: string;
}

// transactionreport uses giveamount and transactiondate in the existing Web reports.
export function givingEntries(rows: readonly Record<string, unknown>[]): GivingEntry[] {
  return rows.flatMap((row) => {
    const amount = Number(row['giveamount'] ?? row['giveAmount']);
    if (!Number.isFinite(amount)) return [];
    const rawDate = row['transactiondate'] ?? row['transactionDate'];
    const date = rawDate ? apiDate(rawDate) : null;
    return [
      {
        amount,
        date: date && Number.isFinite(date.getTime()) ? date : null,
        campaign: String(row['campaign'] || 'Other giving'),
        organizationid: String(row['organizationid'] || ''),
        organization: String(row['organizationid'] || row['organizationname'] || ''),
      },
    ];
  });
}

export function givingSummary(entries: readonly GivingEntry[], months: number, now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth() - months + 1, 1);
  const selected = entries.filter(
    (entry) => entry.date && entry.date >= start && entry.date <= now,
  );
  const totals = Array.from({ length: months }, (_, index) => {
    const date = new Date(start.getFullYear(), start.getMonth() + index, 1);
    return {
      label: date.toLocaleDateString('en-US', { month: 'short' }),
      amount: selected
        .filter(
          (entry) =>
            entry.date!.getMonth() === date.getMonth() &&
            entry.date!.getFullYear() === date.getFullYear(),
        )
        .reduce((sum, entry) => sum + entry.amount, 0),
    };
  });
  const groups = new Map<string, number>();
  selected.forEach((entry) =>
    groups.set(entry.campaign, (groups.get(entry.campaign) ?? 0) + entry.amount),
  );
  return {
    total: selected.reduce((sum, entry) => sum + entry.amount, 0),
    organizations: new Set(selected.map((entry) => entry.organization).filter(Boolean)).size,
    totals,
    causes: [...groups]
      .map(([name, amount]) => ({ name, amount }))
      .filter((item) => item.amount > 0)
      .sort((a, b) => b.amount - a.amount),
    recent: [...selected].sort((a, b) => b.date!.getTime() - a.date!.getTime()).slice(0, 5),
  };
}

export function recordAmountTotal(rows: readonly Record<string, unknown>[], field: string): number {
  return rows.reduce((sum, row) => {
    const value = Number(row[field]);
    return sum + (Number.isFinite(value) ? value : 0);
  }, 0);
}

export function monthlyRecurringTotal(rows: readonly Record<string, unknown>[]): number {
  return recordAmountTotal(rows.filter(row => String(row['frequency']).toLowerCase() === 'monthly'), 'amount');
}
