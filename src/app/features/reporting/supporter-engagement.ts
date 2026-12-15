import type { Batch, Row } from './communication.model';
import { organizationDay } from '../../shared/ui/organization-date';
export interface Touch {
  channel: string;
  day: string;
  action: string;
  name: string;
  campaign: string;
}
export interface Contact {
  id: string;
  name: string;
  events: Touch[];
  joined?: boolean;
  returning?: boolean;
}
export interface Audience {
  contacts: Contact[];
  anonymous: number | null;
  social: number | null;
  partial: boolean;
  linked: boolean;
}
export const dateAt = (start: string, offset: number) =>
  new Date(Date.parse(start) + 86400000 * offset).toISOString().slice(0, 10);
export async function supporterKey(org: string, id: string) {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(org + '|supporter|' + id.trim()),
  );
  return Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}
export function activity(b: Batch, row: Row, zone: string, start: string, end: string): Touch[] {
  const email = b.channel === 'Email';
  const entries = email
    ? [
        ['opened', 'Opened email'],
        ['clicked', 'Clicked email link'],
      ]
    : [['last_click_utc', 'Visited SMS link']];
  return entries.flatMap(([field, action]) => {
    const time = Date.parse(String(row[field] ?? ''));
    if (!Number.isFinite(time)) return [];
    const day = organizationDay(new Date(time).toISOString(), zone);
    return day >= start && day <= end
      ? [{ day, action, channel: b.channel, name: b.name, campaign: b.campaign }]
      : [];
  });
}
export function sampleAudience(
  start: string,
  days: number,
  channel: string,
  campaign: string,
  prior = false,
): Audience {
  const first = [
    'Maya',
    'Jordan',
    'Alex',
    'Nora',
    'Eli',
    'Sam',
    'Lina',
    'Diego',
    'June',
    'Ava',
    'Leah',
    'Noah',
    'Kai',
    'Mia',
    'Zoe',
    'Finn',
    'Aria',
    'Aiden',
  ];
  const last = [
    'Patel',
    'Lee',
    'Morgan',
    'Kim',
    'Rivera',
    'Chen',
    'Wilson',
    'Diaz',
    'Park',
    'Martinez',
    'Allen',
    'Reed',
    'Smith',
    'Perez',
    'Nguyen',
    'Ortiz',
    'Evans',
    'Williams',
    'Brooks',
  ];
  const contacts: Contact[] = [];
  const volume = Math.min(1, days / 30);
  for (let i = 0; i < 3000; i++) {
    const channels =
      i < 80
        ? ['Email', 'SMS', 'Social']
        : i < 380
          ? ['Email', 'SMS']
          : i < 440
            ? ['Email', 'Social']
            : i < 486
              ? ['SMS', 'Social']
              : i < 1526
                ? ['Email']
                : i < 1780
                  ? ['SMS']
                  : i < 1842
                    ? ['Social']
                    : [];
    const events: Touch[] = [];
    if ((i * 131) % 1842 < 1842 * volume * (prior ? 0.82 : 1)) {
      channels.forEach((c, j) => {
        const fund = (i + j) % 2 ? 'Winter appeal' : 'Community fund';
        if ((channel && channel !== c) || (campaign && campaign !== fund)) return;
        events.push({
          day: dateAt(start, days - 1 - ((i * 7 + j * 3) % Math.min(days, 30))),
          channel: c,
          campaign: fund,
          name: fund === 'Winter appeal' ? 'Year-end giving appeal' : 'Community update',
          action:
            c === 'Social'
              ? 'Identified social visit'
              : c === 'SMS'
                ? 'Visited SMS link'
                : i % 2
                  ? 'Clicked email link'
                  : 'Opened email',
        });
      });
    }
    const name =
      i < 3
        ? first[i] + ' ' + last[i]
        : first[i % first.length] +
          ' ' +
          String.fromCharCode(65 + Math.floor(i / 342)) +
          '. ' +
          last[Math.floor(i / 18) % last.length];
    contacts.push({
      name,
      id: 'sample-' + i,
      events,
      joined: i % 15 === 2 || i === 3,
      returning: (i % 9 === 1 && i % 15 !== 2) || (i % 123 === 4 && i % 15 !== 2),
    });
  }
  const factor = volume * (campaign ? 0.5 : 1);
  return {
    contacts,
    linked: true,
    partial: false,
    social: !channel || channel === 'Social' ? Math.round(1248 * factor) : null,
    anonymous: Math.round((channel ? 112 : 386) * factor),
  };
}
export function segment(a: Audience) {
  return a.contacts
    .map((person) => {
      const events = [...person.events].sort((x, y) => y.day.localeCompare(x.day));
      const channels = [...new Set(events.map((e) => e.channel))];
      const active = channels.length > 0;
      const tags = !active
        ? ['Inactive']
        : [
            ...(channels.length > 1 ? ['Multi-channel'] : []),
            ...(person.joined ? ['New subscriber'] : []),
            ...(person.returning ? ['Re-engaged'] : []),
          ];
      return {
        ...person,
        events,
        channels,
        active,
        tags,
        label: tags[0] || 'Engaged',
        latest: events[0]?.day ?? '',
        action: events[0]?.action ?? 'No recorded activity',
        initials: person.name
          .split(/\s+/)
          .map((w) => w[0])
          .filter(Boolean)
          .filter((_, i, list) => i === 0 || i === list.length - 1)
          .join('')
          .toUpperCase(),
      };
    })
    .sort((a, b) => b.latest.localeCompare(a.latest));
}
export type Supporter = ReturnType<typeof segment>[number];
export function totals(rows: Supporter[], available: boolean, sample: boolean) {
  const active = rows.filter((r) => r.active);
  return [
    available ? active.length : null,
    available ? active.filter((r) => r.channels.length > 1).length : null,
    sample ? active.filter((r) => r.joined).length : null,
    sample ? active.filter((r) => r.returning).length : null,
  ];
}
export function participation(rows: Supporter[], start: string, days: number, interval: string) {
  const step = interval === 'Daily' ? 1 : interval === 'Weekly' ? 7 : 30;
  const out = [];
  for (let i = 0; i < days; i += step) {
    const end = dateAt(start, Math.min(days, i + step) - 1);
    let unique = 0,
      multi = 0;
    for (const r of rows) {
      const channels = new Set(r.events.filter((e) => e.day <= end).map((e) => e.channel));
      if (channels.size) unique++;
      if (channels.size > 1) multi++;
    }
    out.push({
      label: new Date(end).toLocaleDateString('en-US', {
        timeZone: 'UTC',
        month: 'short',
        day: 'numeric',
      }),
      unique,
      multi,
    });
  }
  return out;
}
