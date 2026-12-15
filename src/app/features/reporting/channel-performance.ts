import { Batch, Row } from './communication.model';
import { measured, pct, rateLabel, numberLabel, change } from './email-performance';
import { currency, revenue } from './communication-overview';
import { organizationDay } from '../../shared/ui/organization-date';

export interface SmsCounts {
  unique: number | null;
  eligible: number | null;
  clicked: number | null;
  converted: number | null;
  blocked: number | null;
}
export function smsCounts(r: Row): SmsCounts {
  const n = (k: string) =>
    typeof r[k] === 'number' && Number.isSafeInteger(r[k]) && r[k] >= 0 ? r[k] : null;
  return {
    unique: n('unique_clicks'),
    eligible: n('eligible_delivered'),
    clicked: n('clicked_delivered'),
    converted: n('converted_delivered'),
    blocked: n('blocked'),
  };
}
const sum = <T>(rows: T[], get: (r: T) => unknown) => {
  let total = 0;
  for (const r of rows) {
    const n = get(r);
    if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) return null;
    total += n;
  }
  return rows.length ? total : null;
};
export function platformName(value: unknown) {
  const key = String(value || 'Unknown').toLowerCase();
  return (
    (
      {
        linkedin: 'LinkedIn',
        facebook: 'Facebook',
        instagram: 'Instagram',
        threads: 'Threads',
        x: 'X',
        tiktok: 'TikTok',
      } as Record<string, string>
    )[key] ?? key
  );
}
export function publication(b: Batch, deliveries: Row[], analytics?: Row): Batch {
  const byPlatform = new Map<string, Row>();
  for (const row of [...b.activity, ...deliveries]) {
    const name = platformName(row['platform']);
    const raw = String(row['status'] || '').toLowerCase();
    const status =
      raw === 'published'
        ? 'Published'
        : ['failed', 'rejected', 'error'].includes(raw)
          ? 'Failed'
          : ['scheduled', 'pending', 'publishing', 'queued', 'processing', 'initializing'].includes(
                raw,
              )
            ? 'Pending'
            : 'Unavailable';
    const item: Row = { ...row, platform: name, status };
    const clicks = Object.entries((analytics?.['clicks_by_platform'] ?? {}) as Row).find(
      ([p]) => platformName(p) === name,
    )?.[1];
    if (typeof clicks === 'number') item['clicks'] = clicks;
    byPlatform.set(name, item);
  }
  const activity = [...byPlatform.values()];
  const published = activity.filter((p) => p['status'] === 'Published').length;
  const failed = activity.filter((p) => p['status'] === 'Failed').length;
  const known = activity.length > 0 && activity.every((p) => p['status'] !== 'Unavailable');
  return {
    ...b,
    activity,
    messages: activity.length || null,
    delivered: known ? published : null,
    issues: known ? failed : null,
    status: !known
      ? b.status
      : published === activity.length
        ? 'Completed'
        : published
          ? 'Partial'
          : failed === activity.length
            ? 'Failed'
            : 'Pending',
    clicks: typeof analytics?.['clicks'] === 'number' ? analytics['clicks'] : b.clicks,
    donations: typeof analytics?.['donations'] === 'number' ? analytics['donations'] : b.donations,
    giftKeys: Array.isArray(analytics?.['gift_keys'])
      ? (analytics['gift_keys'] as string[])
      : b.giftKeys,
    amounts: (analytics?.['amount_raised_by_currency'] as Record<string, number>) ?? b.amounts,
  };
}
export function platformSlice(rows: Batch[], name: string) {
  if (!name) return rows;
  return rows.flatMap((b) => {
    const activity = b.activity.filter((p) => p['platform'] === name);
    if (!activity.length) return [];
    if (activity.length === b.activity.length) return [b];
    return [
      publication(
        {
          ...b,
          activity,
          clicks: sum(activity, (p) => p['clicks']),
          amounts: null,
          donations: null,
        },
        activity,
      ),
    ];
  });
}
export function channelSample(b: Batch): Batch {
  if (b.channel === 'SMS')
    return {
      ...b,
      sms: {
        unique: b.clicks,
        clicked: b.clicks,
        eligible: b.delivered,
        converted: b.donations,
        blocked: 0,
      },
      activity: b.activity.map((r, i) => ({
        ...r,
        clicks: i >= (b.issues ?? 0) && i < (b.clicks ?? 0) + (b.issues ?? 0) ? 1 : 0,
      })),
    };
  if (b.channel !== 'Social') return b;
  const count = (Number(b.id.match(/\d+/)?.[0]) % 7) + 1;
  const size = b.issues ? 3 : 1 + (Math.floor(Number(b.id.match(/\d+/)?.[0]) / 3) % 3);
  const good = size - (b.issues ?? 0);
  const activity = ['Facebook', 'Instagram', 'LinkedIn'].slice(0, size).map((platform, i) =>
    i >= good
      ? {
          platform,
          status: 'Failed',
          issue: 'Authorization issue',
          clicks: 0,
          engagements: 0,
          impressions: 0,
        }
      : {
          platform,
          status: 'Published',
          clicks: Math.floor(b.clicks! / good) + (i === 0 ? b.clicks! % good : 0),
          engagements: 40 + i * 12 + count + good,
          impressions: 650 + 100 * i + good * 82,
        },
  );
  return publication({ ...b, activity }, activity);
}
export function stats(rows: Batch[], social: boolean) {
  const posts = rows.flatMap((b) => b.activity);
  const sent = sum(rows, (b) => b.messages),
    done = sum(rows, (b) => b.delivered),
    failed = sum(rows, (b) => b.issues);
  const other =
    sent !== null && done !== null && failed !== null && sent >= done + failed
      ? sent - done - failed
      : null;
  const published = posts.filter((p) => p['status'] === 'Published');
  const impressions = sum(published, (p) => p['impressions']),
    engagements = sum(published, (p) => p['engagements']);
  const clicks = sum(rows, (b) => b.clicks),
    unique = sum(rows, (b) => b.sms?.unique);
  const eligible = sum(rows, (b) => b.sms?.eligible);
  const clicked = sum(rows, (b) => b.sms?.clicked);
  const clickRate =
    clicked !== null && eligible !== null && clicked <= eligible ? pct(clicked, eligible) : null;
  const conversion = social
    ? null
    : pct(
        sum(rows, (b) => b.sms?.converted),
        eligible,
      );
  const success = pct(done, sent);
  const known = rows.filter((b) => b.amounts !== null && b.donations !== null);
  const money = revenue(known),
    gifts = sum(known, (b) => b.donations);
  const average =
    money.code && money.value !== null && gifts ? currency(money.value / gifts, money.code) : '—';
  return {
    sent,
    done,
    failed,
    other,
    success,
    impressions,
    engagements,
    clicks,
    unique,
    eligible,
    clicked,
    clickRate,
    conversion,
    money,
    gifts,
    average,
    partial: known.length !== rows.length,
    blocked: sum(rows, (b) => b.sms?.blocked),
  };
}
export function indicators(
  s: ReturnType<typeof stats>,
  p: ReturnType<typeof stats>,
  social: boolean,
) {
  const card = (
    label: string,
    icon: string,
    n: number | null,
    last: number | null,
    rate = false,
  ) => ({
    label,
    icon,
    value: n === null ? 'Unavailable' : rate ? rateLabel(n) : numberLabel(n),
    delta: change(n, last, rate),
  });
  return [
    card(social ? 'Total Posts' : 'Total Sent', social ? 'share' : 'send', s.sent, p.sent),
    card(social ? 'Published' : 'Delivered', social ? 'check-circle' : 'chat-dots', s.done, p.done),
    card(social ? 'Success Rate' : 'Delivery Rate', 'shield-check', s.success, p.success, true),
    ...(social
      ? [
          card('Impressions', 'eye', s.impressions, p.impressions),
          card('Engagements', 'heart', s.engagements, p.engagements),
          card('Link Clicks', 'cursor', s.clicks, p.clicks),
        ]
      : [
          s.unique !== null
            ? card('Unique Clicks', 'cursor', s.unique, p.unique)
            : s.clicks !== null
              ? card('Link Clicks', 'cursor', s.clicks, p.clicks)
              : card('Messages Clicked', 'cursor', s.clicked, p.clicked),
          card('Click Rate', 'percent', s.clickRate, p.clickRate, true),
          card('Trackable Deliveries', 'link-45deg', s.eligible, p.eligible),
        ]),
  ];
}
export function trend(rows: Batch[], start: string, days: number, zone: string, social: boolean) {
  if (!start) return [];
  const base = Date.parse(start),
    width = days <= 14 ? 1 : 7;
  if (days > 90) {
    const months = new Map<string, Batch[]>();
    for (let i = 0; i < days; i++)
      months.set(new Date(base + i * 86400000).toISOString().slice(0, 7), []);
    for (const b of rows)
      months.get(organizationDay(new Date(b.time).toISOString(), zone).slice(0, 7))?.push(b);
    return [...months].map(([label, items]) => ({ ...stats(items, social), label }));
  }
  const groups = Array.from({ length: Math.ceil(days / width) }, () => [] as Batch[]);
  for (const b of rows) {
    const day = Date.parse(organizationDay(new Date(b.time).toISOString(), zone));
    groups[Math.floor((day - base) / 86400000 / width)]?.push(b);
  }
  return groups.map((items, i) => ({
    ...stats(items, social),
    label: new Date(base + i * width * 86400000).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }),
  }));
}

// One explicit transaction can occur in multiple historical action maps.
export function deduplicateMail(rows: Batch[]) {
  const seen = new Set<string>();
  return rows.map((b) => {
    if (!b.mail?.gifts) return b;
    const gifts = b.mail.gifts.filter((g) => {
      if (seen.has(g.key)) return false;
      seen.add(g.key);
      return true;
    });
    return gifts.length === b.mail.gifts.length ? b : measured(b, { ...b.mail, gifts });
  });
}

// The status endpoint may refresh provider state. Dashboard reads use the saved analytics summary.
export function storedPublication(b: Batch, analytics: Row) {
  const q = analytics['summary'] as Row | undefined;
  const result = publication(b, [], analytics);
  if (!q) return result;
  const n = q['total_deliveries'],
    ok = q['published'],
    failed = q['failed'];
  if (
    typeof n !== 'number' ||
    n !== result.activity.length ||
    !n ||
    typeof ok !== 'number' ||
    typeof failed !== 'number' ||
    ok < 0 ||
    failed < 0 ||
    ok + failed > n ||
    q['cancelled'] ||
    q['submission_unknown']
  )
    return result;
  const state =
    ok === n ? 'Published' : failed === n ? 'Failed' : ok + failed === 0 ? 'Pending' : null;
  // Mixed results cannot be allocated to a particular platform until the detail request.
  return {
    ...result,
    delivered: ok,
    issues: failed,
    status: ok === n ? 'Completed' : ok ? 'Partial' : failed === n ? 'Failed' : 'Pending',
    activity: state ? result.activity.map((r) => ({ ...r, status: state })) : result.activity,
  };
}
export function externalPost(value: unknown) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value);
    if (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      /(^|\.)(facebook\.com|instagram\.com|linkedin\.com|threads\.(net|com)|tiktok\.com|x\.com|twitter\.com)$/.test(
        url.hostname,
      )
    )
      return url.href;
  } catch {
    /* Invalid provider reference. */
  }
  return '';
}
