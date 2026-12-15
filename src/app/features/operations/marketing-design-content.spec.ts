import { describe, it, expect } from 'vitest';
import { allEmailBlocks, validateEmail } from '../../shared/email-builder/email-document';
import { independentMarketingDesign, marketingContentSection } from './marketing-design-content';

describe('marketing content sections', () => {
  it('keeps the authoritative reference while making copies independent', () => {
    const document = marketingContentSection({ id: 'resource', kind: 'platform-resource', name: 'Public guide', summary: 'Useful information', image_url: 'https://example.org/image.png', url: 'https://example.org/guide', cta: 'Read guide' });
    expect(validateEmail(document)).toBeNull();
    const copy = independentMarketingDesign(document);
    const ids = new Set(allEmailBlocks(document).map(block => block.id));
    expect(allEmailBlocks(copy).every(block => !ids.has(block.id))).toBe(true);
    expect(copy.blocks[0].resourceId).toBe('resource');
    copy.blocks[0].columns![0].blocks[0].text = 'Changed';
    expect(document.blocks[0].columns![0].blocks[0].text).toBe('Public guide');
  });
});
