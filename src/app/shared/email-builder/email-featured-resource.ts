import { allEmailBlocks, EmailBlock, EmailDocument, EMAIL_RESOURCE_KINDS } from './email-document';

/** Draft-only editing intent. Effective IDs remain in the existing renderer contract. */
export interface FeaturedResourceConfiguration {
  featuredId: string;
  assignments: Record<string, 'inherit' | 'override'>;
  acknowledgedMismatch?: string;
}
export const fundraiserSectionLabels: Record<string, string> = {
  'campaign-progress': 'Fundraising progress', 'campaign-summary': 'Campaign story and details',
  'campaign-image': 'Fundraiser image', 'campaign-deadline': 'Fundraising deadline',
  'donation-cta': 'Donate button', 'sponsorship-cta': 'Sponsorship button',
  'event-image': 'Event image', 'event-details': 'Event details', 'event-registration': 'Registration button',
  'raffle-promotion': 'Raffle details', 'auction-promotion': 'Auction details', 'workshop-registration': 'Workshop registration',
};
export function campaignSections(document: EmailDocument | null): EmailBlock[] {
  return document ? allEmailBlocks(document).filter(block => (!block.callToAction || block.resourceAction) && EMAIL_RESOURCE_KINDS[block.type] === 'campaign') : [];
}
export function restoreFeaturedConfiguration(document: EmailDocument | null, saved?: FeaturedResourceConfiguration): FeaturedResourceConfiguration {
  const sections = campaignSections(document);
  const ids = [...new Set(sections.map(block => block.resourceId).filter(Boolean))];
  const featuredId = typeof saved?.featuredId === 'string' ? saved.featuredId : ids.length === 1 && sections.every(block => !!block.resourceId) ? ids[0]! : '';
  const assignments: FeaturedResourceConfiguration['assignments'] = {};
  for (const block of sections) {
    // Historical bound sections are explicit: matching IDs alone never erase user intent.
    assignments[block.id] = saved?.assignments?.[block.id] === 'inherit' ? 'inherit'
      : saved?.assignments?.[block.id] === 'override' || block.resourceId ? 'override' : 'inherit';
  }
  return { featuredId, assignments, acknowledgedMismatch: saved?.acknowledgedMismatch };
}
export function applyFeaturedResource(document: EmailDocument, config: FeaturedResourceConfiguration): EmailDocument {
  const result = structuredClone(document);
  for (const block of campaignSections(result)) {
    if (config.assignments[block.id] === 'inherit') {
      block.resourceType = 'campaign';
      block.resourceId = config.featuredId;
    }
  }
  return result;
}
export function reconcileFeaturedResources(previous: EmailDocument | null, document: EmailDocument, config: FeaturedResourceConfiguration): { document: EmailDocument; config: FeaturedResourceConfiguration } {
  const next = structuredClone(config);
  const old = campaignSections(previous);
  const sections = campaignSections(document);
  next.assignments = {};
  for (const block of sections) {
    const original = old.find(item => item.id === block.id);
    if (original) {
      next.assignments[block.id] = original.resourceId !== block.resourceId || original.resourceType !== block.resourceType
        ? 'override' : config.assignments[block.id] || (block.resourceId ? 'override' : 'inherit');
    } else {
      const copy = old.find(item => JSON.stringify({ ...item, id: '' }) === JSON.stringify({ ...block, id: '' }));
      next.assignments[block.id] = copy ? config.assignments[copy.id] || 'override' : block.resourceId ? 'override' : 'inherit';
    }
  }
  return { document: applyFeaturedResource(document, next), config: next };
}
export function fundraiserMismatch(document: EmailDocument | null, config: FeaturedResourceConfiguration): string {
  const sections = campaignSections(document);
  const stories = sections.filter(block => !['donation-cta', 'sponsorship-cta'].includes(block.type));
  const destinations = sections.filter(block => ['donation-cta', 'sponsorship-cta'].includes(block.type));
  if (!stories.length || !destinations.length) return '';
  const storyIds = new Set(stories.map(block => block.resourceId).filter(Boolean));
  if (storyIds.size !== 1 || destinations.every(block => !block.resourceId || storyIds.has(block.resourceId))) return '';
  return JSON.stringify(sections.map(block => [block.id, block.resourceId]));
}
