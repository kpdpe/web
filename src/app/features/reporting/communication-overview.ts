import { Batch, channels, total } from './communication.model';
import { organizationDay } from '../../shared/ui/organization-date';

export const palette = [
  { name: 'Email', icon: 'envelope', color: '#8149bc' },
  { name: 'SMS', icon: 'chat-dots', color: '#009d98' },
  { name: 'Social Media', icon: 'share', color: '#f5a62a' },
];

export function currency(value: number, code: string) {
  if (!/^[A-Z]{3}$/.test(code)) return code + ' ' + value.toLocaleString('en-US');
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: code,
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  });
}

export function revenue(rows: Batch[]) {
  const sums = new Map<string, number>();
  for (const row of rows)
    for (const [key, value] of Object.entries(row.amounts ?? {})) {
      const code = key.toUpperCase();
      sums.set(code, (sums.get(code) ?? 0) + value);
    }
  const code = sums.size === 1 ? [...sums.keys()][0] : '';
  const value = code ? sums.get(code)! : null;
  const label =
    [...sums].map(([key, v]) => currency(v, key)).join(' · ') ||
    (rows.some((b) => b.amounts) ? 'No donations' : '—');
  return { value, code, label };
}

export function revenueSplit(rows: Batch[]) {
  const all = revenue(rows);
  let start = 0;
  const parts = channels.map((ch, i) => {
    const group = rows.filter((b) => b.channel === ch);
    const amount = revenue(group);
    const share =
      all.value && all.value > 0 && amount.value !== null ? (amount.value / all.value) * 100 : null;
    const stop = start + (share ?? 0);
    const segment = palette[i].color + ' ' + start + '% ' + stop + '%';
    start = stop;
    return {
      ...palette[i],
      segment,
      share: share === null ? '' : share.toFixed(1) + '%',
      label: amount.label,
    };
  });
  const gradient =
    all.value && all.value > 0 && parts.every((p) => !p.share.startsWith('-'))
      ? 'conic-gradient(' + parts.map((p) => p.segment).join(',') + ')'
      : '';
  return { parts, gradient, label: all.label };
}

export function overviewCards(rows: Batch[], previous: Batch[], days: number, complete: boolean) {
  const current = revenue(rows),
    prior = revenue(previous);
  const metrics = (list: Batch[], key: 'messages' | 'clicks') => total(list.map((b) => b[key]));
  const known = (key: 'messages' | 'clicks' | 'amounts') =>
    [...rows, ...previous].every((b) => b[key] != null);
  function card(
    title: string,
    icon: string,
    value: number | null,
    before: number | null,
    valid = true,
    label?: string,
  ) {
    const change =
      complete && valid && before !== null && before > 0 && value !== null
        ? Math.round((100 * (value - before)) / before)
        : null;
    return {
      title,
      icon,
      label: label ?? value?.toLocaleString('en-US') ?? '—',
      change,
      note:
        change === null
          ? 'Comparison unavailable'
          : (change > 0 ? '+' : '') +
            change +
            '% vs prior ' +
            days +
            (days === 1 ? ' day' : ' days'),
    };
  }
  return [
    card('Communication Batches', 'send', rows.length, previous.length),
    card(
      'Messages / Posts',
      'people',
      metrics(rows, 'messages'),
      metrics(previous, 'messages'),
      known('messages'),
    ),
    card(
      'Tracked Clicks',
      'cursor-fill',
      metrics(rows, 'clicks'),
      metrics(previous, 'clicks'),
      known('clicks'),
    ),
    card(
      'Attributed Donations',
      'currency-dollar',
      current.value,
      prior.value,
      known('amounts') && current.code === prior.code,
      current.label,
    ),
  ];
}

export function activityBuckets(rows: Batch[], start: string, days: number, zone: string) {
  const first = Date.parse(start),
    step = Math.max(1, Math.ceil(days / 7));
  const date = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const buckets = Array.from({ length: Math.ceil(days / step) }, (_, i) => ({
    day: date.format(first + i * step * 86400000),
    Email: 0,
    SMS: 0,
    Social: 0,
  }));
  for (const b of rows) {
    const stamp = Date.parse(organizationDay(new Date(b.time).toISOString(), zone));
    const bucket = buckets[Math.floor((stamp - first) / (86400000 * step))];
    if (bucket && channels.includes(b.channel)) bucket[b.channel as 'Email' | 'SMS' | 'Social']++;
  }
  return buckets;
}
