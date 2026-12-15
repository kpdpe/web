export function donationSplit(rows: readonly Record<string, unknown>[]) {
  const parts = ['One Time Donation', 'Recurring Donation', 'Pledge Donation', 'Other'].map(
    (label, i) => ({
      label,
      color: ['#8346c1', '#09aeb6', '#f7a621', '#a3a1bd'][i],
      value: 0,
      count: 0,
    }),
  );
  let total = 0;
  for (const row of rows) {
    const type = String(row['payType'] ?? '')
      .toLowerCase()
      .replace(/[ -]/g, '');
    const group =
      parts[
        type.includes('pledge')
          ? 2
          : type.includes('recurring')
            ? 1
            : type.includes('onetime')
              ? 0
              : 3
      ];
    group.count++;
    group.value += Number(row['amount']);
    total += Number(row['amount']);
  }
  let angle = 0;
  const stops = parts.map((p) => {
    const from = angle;
    angle += total ? (100 * p.value) / total : 0;
    return p.color + ' ' + from + '% ' + angle + '%';
  });
  return {
    parts: parts.filter((p, i) => i < 3 || p.count),
    ring:
      total > 0 && parts.every((p) => p.value >= 0)
        ? 'conic-gradient(' + stops.join(',') + ')'
        : '',
  };
}

export function shortTrend(rows: readonly Record<string, unknown>[], start: Date, days: number) {
  const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const step = days <= 30 ? 1 : 7;
  const bars = Array.from({ length: Math.ceil(days / step) }, (_, i) => {
    const date = new Date(start);
    date.setDate(date.getDate() + i * step);
    return {
      label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      total: 0,
    };
  });
  for (const row of rows) {
    const offset = (utc(new Date(String(row['transactionDateStr']))) - utc(start)) / 86400000;
    const bar = bars[Math.floor(offset / step)];
    if (bar) bar.total += Number(row['amount']);
  }
  return bars;
}
