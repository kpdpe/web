import { Injectable } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { filter } from 'rxjs';

interface SocialAttribution {
  postId: string;
  channel?: 'social' | 'sms';
  campaignId: string;
  capturedAt: number;
  clickId?: string;
  visitorId?: string;
  clickRecorded?: boolean;
  deliveryId?: string;
}

const storageKey = 'giveanywhere.social-attribution';
const attributionLifetime = 24 * 60 * 60 * 1000;
const guid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Existing pledges use their saved attribution, never the current browsing session.
export function withSocialPostId(destination: string, postId: unknown): string {
  if (typeof postId !== 'string' || !guid.test(postId)) return destination;
  const url = new URL(destination);
  url.searchParams.set('socialpostid', postId.toLowerCase());
  return url.toString();
}
@Injectable({ providedIn: 'root' })
export class SocialAttributionService {
  private attribution: SocialAttribution | null = this.restore();
  private initialized = false;

  initialize(router: Router, recordClick?: (body: Record<string, string>) => Promise<unknown>, recordSmsClick?: (body: Record<string, string>) => Promise<unknown>): void {
    if (this.initialized) return;
    this.initialized = true;
    const recording = new Set<string>();
    const capture = (url: string) => {
      const tree = router.parseUrl(url);
      const pathCampaign = url
        .split('?')[0]
        .match(/\/individual\/(?:pledgedonation|recuringsetup)\/([^/]+)/)?.[1];
      this.capture(
        tree.queryParams['smsid'] || tree.queryParams['socialpostid'],
        tree.queryParams['campaignId'] || tree.queryParams['qrcode_id'] || pathCampaign || '',
        tree.queryParams['smsid'] ? 'sms' : 'social',
        Number(tree.queryParams[tree.queryParams['smsid'] ? 'smsat' : 'socialat']) || undefined,
        tree.queryParams['socialdeliveryid'],
      );
      const attribution = this.current();
      const recorder = attribution?.channel === 'sms' ? recordSmsClick : recordClick;
      if (!recorder || !attribution || attribution.clickRecorded) return;
      const recordingKey = (attribution.channel || 'social') + ':' + attribution.postId + ':' + (attribution.deliveryId || '');
      if (recording.has(recordingKey)) return;
      const suppliedClick = tree.queryParams[attribution.channel === 'sms' ? 'smsclickid' : 'socialclickid'];
      const suppliedVisitor = tree.queryParams[attribution.channel === 'sms' ? 'smsvisitorid' : 'socialvisitorid'];
      attribution.clickId ||= typeof suppliedClick === 'string' && guid.test(suppliedClick) ? suppliedClick : crypto.randomUUID();
      attribution.visitorId ||= typeof suppliedVisitor === 'string' && guid.test(suppliedVisitor) ? suppliedVisitor : this.visitorId();
      this.persist();
      recording.add(recordingKey);
      void recorder({ [attribution.channel === 'sms' ? 'sms_message_id' : 'social_post_id']: attribution.postId, click_id: attribution.clickId, visitor_id: attribution.visitorId,
        ...(attribution.channel !== 'sms' && attribution.deliveryId ? { social_delivery_id: attribution.deliveryId } : {}) })
        .then(() => { attribution.clickRecorded = true; this.persist(); })
        .catch(() => { /* Tracking failure must not block checkout. Retry on later navigation. */ })
        .finally(() => { recording.delete(recordingKey); });
    };
    // Capture before redirects can remove the incoming tracking parameter.
    capture(
      typeof window === 'undefined'
        ? router.url
        : window.location.pathname + window.location.search,
    );
    router.events
      .pipe(
        filter(
          (event): event is NavigationStart | NavigationEnd =>
            event instanceof NavigationStart || event instanceof NavigationEnd,
        ),
      )
      .subscribe((event) =>
        capture(event instanceof NavigationEnd ? event.urlAfterRedirects : event.url),
      );
  }

  capture(postId: unknown, campaignId = '', channel: 'social' | 'sms' = 'social', capturedAt = Date.now(), deliveryId?: unknown): void {
    if (typeof postId !== 'string' || !guid.test(postId)) return;
    const normalized = postId.toLowerCase();
    const delivery = channel === 'social' && typeof deliveryId === 'string' &&
      /^(facebook|instagram|threads|x|linkedin|tiktok)-[0-9a-f-]{36}(?:-[0-9]+)?$/i.test(deliveryId)
      ? deliveryId.toLowerCase() : undefined;
    // Internal links carrying the same ID must not extend the attribution window.
    if (this.current()?.postId === normalized && (this.attribution?.channel || 'social') === channel &&
        (!delivery || this.attribution?.deliveryId === delivery)) return;
    if (capturedAt > Date.now() || Date.now() - capturedAt >= attributionLifetime) return;
    this.attribution = { postId: normalized, channel, campaignId, capturedAt, deliveryId: delivery };
    this.persist();
  }

  donationFields(campaignId: string): Record<string, string> {
    const attribution = this.current();
    if (
      !attribution ||
      !campaignId ||
      (attribution.campaignId && attribution.campaignId !== campaignId)
    )
      return {};
    // URLs containing only a post ID bind to the first selected campaign.
    // The backend must validate the authoritative post/campaign relationship.
    if (!attribution.campaignId) {
      attribution.campaignId = campaignId;
      this.persist();
    }
    return { [attribution.channel === 'sms' ? 'sms_message_id' : 'social_post_id']: attribution.postId };
  }

  checkoutUrl(destination: string, campaignId: string): string {
    const url = new URL(destination);
    const fields = this.donationFields(campaignId);
    const smsId = fields['sms_message_id'];
    if (smsId) {
      for (const key of ['socialpostid', 'socialclickid', 'socialvisitorid', 'socialdeliveryid', 'socialat']) url.searchParams.delete(key);
      url.searchParams.set('smsid', smsId);
      url.searchParams.set('smsat', String(this.attribution!.capturedAt));
      if (this.attribution?.clickId) url.searchParams.set('smsclickid', this.attribution.clickId);
      if (this.attribution?.visitorId) url.searchParams.set('smsvisitorid', this.attribution.visitorId);
    }
    const postId = fields['social_post_id'];
    if (postId) {
      for (const key of ['smsid', 'smsclickid', 'smsvisitorid', 'smsat']) url.searchParams.delete(key);
      url.searchParams.set('socialpostid', postId);
      url.searchParams.set('socialat', String(this.attribution!.capturedAt));
      if (this.attribution?.deliveryId) url.searchParams.set('socialdeliveryid', this.attribution.deliveryId);
      else url.searchParams.delete('socialdeliveryid');
      if (this.attribution?.clickId) url.searchParams.set('socialclickid', this.attribution.clickId);
      if (this.attribution?.visitorId) url.searchParams.set('socialvisitorid', this.attribution.visitorId);
    }
    return url.toString();
  }

  private current(): SocialAttribution | null {
    if (
      this.attribution &&
      (Date.now() - this.attribution.capturedAt >= attributionLifetime ||
        this.attribution.capturedAt > Date.now())
    ) {
      this.attribution = null;
      this.persist();
    }
    return this.attribution;
  }

  private visitorId(): string {
    try {
      const saved = localStorage.getItem('giveanywhere.social-visitor');
      if (saved && guid.test(saved)) return saved;
      const id = crypto.randomUUID();
      localStorage.setItem('giveanywhere.social-visitor', id);
      return id;
    } catch { return crypto.randomUUID(); }
  }

  private restore(): SocialAttribution | null {
    try {
      const value = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
      return value &&
        typeof value.postId === 'string' &&
        guid.test(value.postId) &&
        (!value.channel || value.channel === 'sms' || value.channel === 'social') &&
        typeof value.campaignId === 'string' &&
        Number.isFinite(value.capturedAt)
        ? value
        : null;
    } catch {
      return null;
    }
  }

  private persist(): void {
    try {
      if (this.attribution) sessionStorage.setItem(storageKey, JSON.stringify(this.attribution));
      else sessionStorage.removeItem(storageKey);
    } catch {
      // Restricted storage must never prevent giving; retain in-memory attribution.
    }
  }
}
