import { InjectionToken } from '@angular/core';
import { Subject } from 'rxjs';
import { CampaignSupportContext } from '../../features/operations/campaign-support.model';

/** A verified target, separate from the authenticated user. Scoped to one mounted editor. */
export class CampaignEditorContext {
  readonly closed = new Subject<void>();
  private active = true;
  constructor(readonly value: CampaignSupportContext, readonly creationChannel?: Exclude<import('../../features/operations/campaign-support.model').CampaignRecordType, 'general_fund'>, readonly reason = '') {
    if (!value.record && !creationChannel) throw new Error('A verified campaign or General Fund is required.');
  }
  get available(): boolean { return this.active; }
  close(): void { this.active = false; this.closed.next(); this.closed.complete(); }
}
export const CAMPAIGN_EDITOR_CONTEXT = new InjectionToken<CampaignEditorContext>('Verified platform campaign editor context');

export function supportManagementPath(type: string | undefined): string {
  const paths: Record<string, string> = { event: 'events', raffle: 'raffles', auction: 'auctions', store: 'stores', class: 'classes' };
  return '/operations/' + (paths[type ?? ''] ?? 'campaigns');
}
