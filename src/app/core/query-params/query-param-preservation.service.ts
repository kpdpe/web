import { Injectable, signal } from '@angular/core';
import { NavigationEnd, Params, Router } from '@angular/router';
import { filter } from 'rxjs';

export const preservedQueryParamNames = [
  'returnUrl',
  'ownerId',
  'campaignId',
  'iswhitelabel',
  'emailid',
  'socialpostid',
  'socialdeliveryid',
  'socialat',
  'socialclickid',
  'socialvisitorid',
  'smsid',
  'smsclickid',
  'smsvisitorid',
  'smsat',
  'actionid',
  'communityid',
  'communityId',
  'REFPROG',
  'organizationid',
  'organizationId',
  'qrcode_id',
  'teamid',
  'teamId',
  'whitelabel',
  'promocode',
  'promoCode',
  'promo_code',
  'referral',
  'referralCode',
  'referral_code',
  'ref',
  'accountType',
  'subscription',
  'plan',
  'billing_frequency',
  'billingCycle',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

@Injectable({ providedIn: 'root' })
export class QueryParamPreservationService {
  readonly queryParams = signal<Params>({});
  readonly fragment = signal<string | undefined>(undefined);

  constructor(private readonly router: Router) {
    this.captureFromUrl(this.router.url);
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.captureFromUrl(event.urlAfterRedirects));
  }

  merge(extra: Params = {}): Params {
    return { ...this.queryParams(), ...extra };
  }

  getFirst(names: readonly string[]): string {
    const params = this.queryParams();
    const match = names.find((name) => String(params[name] ?? '').trim().length > 0);
    return match ? String(params[match]) : '';
  }

  preserveFrom(source: Params): Params {
    return preservedQueryParamNames.reduce<Params>((params, name) => {
      if (source[name] !== undefined && source[name] !== null && source[name] !== '') {
        params[name] = source[name];
      }

      return params;
    }, {});
  }

  private captureFromUrl(url: string): void {
    const tree = this.router.parseUrl(url);
    this.queryParams.set(this.preserveFrom(tree.queryParams));
    this.fragment.set(tree.fragment ?? undefined);
  }
}
