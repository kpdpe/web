import { DOCUMENT } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { SeoService } from './seo.service';

@Component({ template: '' })
class EmptyPage {}

describe('SeoService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'home', component: EmptyPage, title: 'GiveAnywhere' },
          { path: 'pricing', component: EmptyPage, title: 'Pricing | GiveAnywhere' },
          { path: 'resources/guides', component: EmptyPage, title: 'Resources | GiveAnywhere' },
        ]),
      ],
    });
  });

  it('applies route-specific metadata and excludes query parameters from the canonical URL', async () => {
    const router = TestBed.inject(Router);
    const service = TestBed.inject(SeoService);
    const meta = TestBed.inject(Meta);
    const title = TestBed.inject(Title);
    const document = TestBed.inject(DOCUMENT);

    service.initialize();
    await router.navigateByUrl('/pricing?promoCode=PARTNER');

    expect(title.getTitle()).toBe('Pricing | GiveAnywhere');
    expect(meta.getTag('name="description"')?.content).toContain('transparent GiveAnywhere plans');
    expect(meta.getTag('property="og:url"')?.content).toBe('http://localhost:4200/pricing');
    expect(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      'http://localhost:4200/pricing',
    );
  });

  it('maps resource collections to Resource Center metadata and publishes organization schema', async () => {
    const router = TestBed.inject(Router);
    const service = TestBed.inject(SeoService);
    const title = TestBed.inject(Title);
    const document = TestBed.inject(DOCUMENT);

    service.initialize();
    await router.navigateByUrl('/resources/guides');

    expect(title.getTitle()).toBe('Resources | GiveAnywhere');
    const schema = document.getElementById('giveanywhere-organization-schema');
    expect(schema?.getAttribute('type')).toBe('application/ld+json');
    expect(schema?.textContent).toContain('"name":"GiveAnywhere"');
  });
});
