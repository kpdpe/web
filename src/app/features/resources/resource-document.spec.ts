// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { prepareResourceDocument } from './resource-document';

describe('newsletter document navigation', () => {
  it('opens all authored targets outside the frame and preserves URLs, promo codes and assets', () => {
    const result = prepareResourceDocument('<html><head><base href="/offers/" target="_self"></head><body><img src="logo.png"><a href="signup?programCode=CCDA-HALFFEE365" target="_self">Get Started</a><a href="https://example.org" target="named">Other</a><a href="mailto:team@example.org">Email</a></body></html>', 'https://example.org/content/news.html');
    const document = new DOMParser().parseFromString(result, 'text/html');
    expect(document.querySelectorAll('base')).toHaveLength(1);
    expect(document.querySelector('base')?.href).toBe('https://example.org/offers/');
    expect(document.querySelector('img')?.getAttribute('src')).toBe('logo.png');
    const links = [...document.querySelectorAll('a')];
    expect(links[0].getAttribute('href')).toBe('signup?programCode=CCDA-HALFFEE365');
    for (const link of links) {
      expect(link.target).toBe('_blank');
      expect(link.rel).toContain('noopener');
      expect(link.rel).toContain('noreferrer');
    }
  });
});
