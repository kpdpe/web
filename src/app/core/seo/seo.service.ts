import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { appEnvironment } from '../config/app-environment';

export interface RouteSeo {
  readonly title: string;
  readonly description: string;
}

const defaultSeo: RouteSeo = {
  title: 'GiveAnywhere | Fundraising for Nonprofits',
  description:
    'Launch a fundraiser, donation page, QR code, and supporter outreach with guided help from GiveAnywhere.',
};

const routeSeo: Readonly<Record<string, RouteSeo>> = {
  '/home': defaultSeo,
  '/solutions': {
    title: 'Platform | GiveAnywhere',
    description: 'Create fundraising experiences, reach supporters, manage relationships, and understand results.',
  },
  '/pricing': {
    title: 'Pricing | GiveAnywhere',
    description: 'Compare transparent GiveAnywhere plans and start fundraising free.',
  },
  '/partners': {
    title: 'Partners | GiveAnywhere',
    description: 'Help nonprofits succeed with GiveAnywhere fundraising tools, onboarding, and support.',
  },
  '/resources': {
    title: 'Resources | GiveAnywhere',
    description: 'Practical fundraising guides, articles, stories, and ideas for nonprofit teams.',
  },
  '/about': {
    title: 'About Us | GiveAnywhere',
    description: 'Learn why GiveAnywhere helps small nonprofit teams access powerful fundraising tools and real support.',
  },
  '/contact': {
    title: 'Contact | GiveAnywhere',
    description: 'Talk with the GiveAnywhere team about fundraising, partnerships, product support, or a demo.',
  },
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private readonly meta: Meta,
    private readonly router: Router,
    private readonly title: Title,
    @Inject(DOCUMENT) private readonly document: Document,
  ) {}

  initialize(): void {
    this.applyForCurrentRoute();
    this.setOrganizationSchema();
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.applyForCurrentRoute());
  }

  apply(seo: RouteSeo): void {
    this.title.setTitle(seo.title);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ property: 'og:title', content: seo.title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl() });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.setCanonical();
  }

  private applyForCurrentRoute(): void {
    const path = this.currentPath();
    const resourcePath = path.startsWith('/resources/') ? '/resources' : path;
    this.apply(routeSeo[resourcePath] ?? defaultSeo);
  }

  private canonicalUrl(): string {
    return `${appEnvironment.siteUrl}${this.currentPath()}`;
  }

  private currentPath(): string {
    return this.router.url.split(/[?#]/, 1)[0] || this.document.location.pathname;
  }

  private setCanonical(): void {
    const href = this.canonicalUrl();
    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = href;
  }

  private setOrganizationSchema(): void {
    const id = 'giveanywhere-organization-schema';
    let schema = this.document.getElementById(id) as HTMLScriptElement | null;

    if (!schema) {
      schema = this.document.createElement('script');
      schema.id = id;
      schema.type = 'application/ld+json';
      this.document.head.appendChild(schema);
    }

    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'GiveAnywhere',
      url: appEnvironment.siteUrl,
      logo: `${appEnvironment.siteUrl}/assets/giveanywhere-logo.png`,
    });
  }
}
