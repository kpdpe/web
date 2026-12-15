import { EMPTY, switchMap } from 'rxjs';
import { WritableSignal } from '@angular/core';
import { Observable, finalize } from 'rxjs';
import { trimmedStringValue as stringValue } from '../../shared/forms/value-conversion';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';

export const iconRoot = '/assets/individual-dashboard';

export interface IndividualTile {
  readonly title: string;
  readonly light: string;
  readonly route: string;
  readonly image: string;
  readonly help: string;
}

export const donationTiles: readonly IndividualTile[] = [
  {
    title: 'Find',
    light: '& Give',
    route: '/individualdashboard/individualdonor',
    image: `${iconRoot}/find.png`,
    help: 'Find nonprofits and make a one-time gift or set up recurring donations.',
  },
  {
    title: 'Track',
    light: 'Donations',
    route: '/individualdashboard/individualtrackdonation',
    image: `${iconRoot}/data-analytics.png`,
    help: 'Review your donation history and track the causes you support.',
  },
  {
    title: 'Recurring',
    light: 'Donations',
    route: '/individualdashboard/recurringdonations',
    image: `${iconRoot}/data--analysis.png`,
    help: 'Review and manage your scheduled recurring donations.',
  },
  {
    title: 'Pledge',
    light: 'Donations',
    route: '/individualdashboard/pledgedonation',
    image: `${iconRoot}/pledge-donate-sm.png`,
    help: 'Review and manage donations pledged for a future date.',
  },
];

export const supportTiles: readonly IndividualTile[] = [
  {
    title: 'Donation',
    light: 'Wallet',
    route: '/individualdashboard/settings',
    image: `${iconRoot}/wallet.png`,
    help: 'Manage the payment methods you use for donations.',
  },
  {
    title: 'Sponsorship',
    light: 'Tracking',
    route: '/individualdashboard/sponsortracking',
    image: `${iconRoot}/donwload-QR.png`,
    help: 'Track donations linked to your sponsorship posters and QR codes.',
  },
];

export const incentiveTiles: readonly IndividualTile[] = [
  {
    title: 'Referral',
    light: 'Program',
    route: '/account/referrals',
    image: `${iconRoot}/referral-program.png`,
    help: 'Share your referral link and track your referrals.',
  },
  {
    title: 'Rewards',
    light: 'Eligibility',
    route: '/individualdashboard/rewardeligibility',
    image: `${iconRoot}/self-checkout.png`,
    help: 'Review your sponsorship activity and check your eligibility for rewards.',
  },
];

export function activeSession(sessions: Pick<AuthSessionService, 'session'>): AuthSession | null {
  return sessions.session();
}

export function openDirections(locationName: string, location: unknown): void {
  const record = isRecord(location) ? location : {};
  const address = [
    locationName,
    stringValue(record['street_1']),
    stringValue(record['street_2']),
    stringValue(record['locality']),
    stringValue(record['city']),
    stringValue(record['province']),
    stringValue(record['state']),
    stringValue(record['postal_code']),
    stringValue(record['country_code']),
  ]
    .filter(Boolean)
    .join(', ');
  window.open(
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}&travelmode=driving&dir_action=navigate`,
    '_blank',
  );
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export {
  numberValue,
  trimmedStringValue as stringValue,
} from '../../shared/forms/value-conversion';

/** Wallet and recurring-donation lists share account loading and error lifecycle. */
export function loadIndividualRows<T>(options: {
  sessions: Pick<AuthSessionService, 'session'>;
  busy: WritableSignal<boolean>;
  error: WritableSignal<string>;
  rows: { set(value: readonly T[]): void };
  request: (session: AuthSession) => Observable<readonly T[]>;
  failure: string;
}): void {
  const session = options.sessions.session();
  if (!session?.accountId) return;
  options.busy.set(true);
  options.error.set('');
  options
    .request(session)
    .pipe(finalize(() => options.busy.set(false)))
    .subscribe({
      next: (rows) => {
        if (session === options.sessions.session()) options.rows.set(rows);
      },
      error: () => {
        if (session === options.sessions.session()) options.error.set(options.failure);
      },
    });
}

/** Ticket and class admission share the update-then-refresh workflow. */
export function admitIndividualRecord<T>(options: {
  sessions: Pick<AuthSessionService, 'session'>;
  update: (session: AuthSession) => Observable<unknown>;
  reload: () => Observable<T>;
  apply: (record: T) => void;
  finished?: () => void;
  current: () => boolean;
}): void {
  const session = activeSession(options.sessions);
  if (!session) return;
  const current = () => session === options.sessions.session() && options.current();
  options
    .update(session)
    .pipe(
      switchMap(() => (current() ? options.reload() : EMPTY)),
      finalize(() => options.finished?.()),
    )
    .subscribe((record) => {
      if (current()) options.apply(record);
    });
}
