import { describe, it, expect } from 'vitest';
import { blankEmail, newEmailBlock } from './email-document';
import { applyFeaturedResource, restoreFeaturedConfiguration, reconcileFeaturedResources, fundraiserMismatch } from './email-featured-resource';

function sample() {
  const doc = blankEmail();
  doc.blocks = [newEmailBlock('campaign-progress'), newEmailBlock('campaign-summary'), newEmailBlock('donation-cta')];
  return doc;
}
describe('Featured fundraiser draft intent', () => {
  it('assigns all compatible unbound sections once without mutating the template', () => {
    const doc = sample(); const config = restoreFeaturedConfiguration(doc); config.featuredId = 'campaign-a';
    const result = applyFeaturedResource(doc, config);
    expect(result.blocks.every(block => block.resourceId === 'campaign-a')).toBe(true);
    expect(doc.blocks.every(block => !block.resourceId)).toBe(true);
  });
  it('preserves explicit overrides even when they equal the former featured resource', () => {
    const doc = sample(); const config = restoreFeaturedConfiguration(doc); config.featuredId = 'a';
    let result = applyFeaturedResource(doc, config);
    config.assignments[result.blocks[2].id] = 'override'; config.featuredId = 'b';
    result = applyFeaturedResource(result, config);
    expect(result.blocks.map(block => block.resourceId)).toEqual(['b', 'b', 'a']);
  });
  it('clears only inherited assignments', () => {
    const doc = sample(); doc.blocks[2].resourceId = 'custom';
    const config = restoreFeaturedConfiguration(doc); config.featuredId = '';
    expect(applyFeaturedResource(doc, config).blocks.map(block => block.resourceId)).toEqual(['', '', 'custom']);
  });
  it('restores mixed historical assignments without choosing an arbitrary primary', () => {
    const doc = sample(); doc.blocks[0].resourceId = 'a'; doc.blocks[1].resourceId = 'b';
    const config = restoreFeaturedConfiguration(doc);
    expect(config.featuredId).toBe(''); expect(config.assignments[doc.blocks[0].id]).toBe('override');
    expect(applyFeaturedResource(doc, config).blocks[1].resourceId).toBe('b');
  });
  it('keeps assignments stable across reorder, removal and duplicate', () => {
    const doc = sample(); const config = restoreFeaturedConfiguration(doc); config.featuredId = 'a';
    const bound = applyFeaturedResource(doc, config); const edited = structuredClone(bound);
    edited.blocks.reverse(); edited.blocks.pop();
    edited.blocks.push({ ...bound.blocks[0], id: 'copy' });
    const result = reconcileFeaturedResources(bound, edited, config);
    expect(result.config.assignments['copy']).toBe('inherit');
    expect(result.config.assignments[bound.blocks[0].id]).toBeUndefined();
  });
  it('inherits new blocks but keeps explicit editor resource changes', () => {
    const doc = sample(); const config = restoreFeaturedConfiguration(doc); config.featuredId = 'a';
    const bound = applyFeaturedResource(doc, config); const edited = structuredClone(bound);
    edited.blocks[0].resourceId = 'b'; edited.blocks.push(newEmailBlock('campaign-image'));
    const result = reconcileFeaturedResources(bound, edited, config);
    expect(result.document.blocks[0].resourceId).toBe('b');
    expect(result.config.assignments[bound.blocks[0].id]).toBe('override');
    expect(result.document.blocks[3].resourceId).toBe('a');
  });
  it('does not assign campaigns to incompatible event sections or ordinary HTML', () => {
    const doc = sample(); doc.blocks.push(newEmailBlock('event-details'), newEmailBlock('custom-html'));
    const config = restoreFeaturedConfiguration(doc); config.featuredId = 'a';
    expect(applyFeaturedResource(doc, config).blocks[3].resourceId).toBe('');
    expect(Object.keys(config.assignments)).toHaveLength(3);
  });
  it('invalidates mismatch acknowledgement only when relevant assignments change', () => {
    const doc = sample(); doc.blocks.forEach(block => block.resourceId = 'a'); doc.blocks[2].resourceId = 'b';
    const config = restoreFeaturedConfiguration(doc); const fingerprint = fundraiserMismatch(doc, config);
    expect(fingerprint).not.toBe(''); doc.blocks[0].text = 'Edited story';
    expect(fundraiserMismatch(doc, config)).toBe(fingerprint);
    doc.blocks[2].resourceId = 'a'; expect(fundraiserMismatch(doc, config)).toBe('');
  });
  it('round trips draft intent independently of renderer JSON', () => {
    const doc = sample(); const config = restoreFeaturedConfiguration(doc); config.featuredId = 'a';
    const bound = applyFeaturedResource(doc, config);
    expect(restoreFeaturedConfiguration(bound, JSON.parse(JSON.stringify(config)))).toEqual(config);
    expect(JSON.stringify(bound)).not.toContain('assignments');
  });
});
