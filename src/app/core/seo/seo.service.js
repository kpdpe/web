import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { appEnvironment } from '../config/app-environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/platform-browser";
import * as i2 from "@angular/router";
const defaultSeo = {
    title: 'GiveAnywhere | Fundraising for Nonprofits',
    description: 'Launch a fundraiser, donation page, QR code, and supporter outreach with guided help from GiveAnywhere.',
};
const routeSeo = {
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
export class SeoService {
    meta;
    router;
    title;
    document;
    constructor(meta, router, title, document) {
        this.meta = meta;
        this.router = router;
        this.title = title;
        this.document = document;
    }
    initialize() {
        this.applyForCurrentRoute();
        this.setOrganizationSchema();
        this.router.events
            .pipe(filter((event) => event instanceof NavigationEnd))
            .subscribe(() => this.applyForCurrentRoute());
    }
    apply(seo) {
        this.title.setTitle(seo.title);
        this.meta.updateTag({ name: 'description', content: seo.description });
        this.meta.updateTag({ property: 'og:title', content: seo.title });
        this.meta.updateTag({ property: 'og:description', content: seo.description });
        this.meta.updateTag({ property: 'og:type', content: 'website' });
        this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl() });
        this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
        this.setCanonical();
    }
    applyForCurrentRoute() {
        const path = this.currentPath();
        const resourcePath = path.startsWith('/resources/') ? '/resources' : path;
        this.apply(routeSeo[resourcePath] ?? defaultSeo);
    }
    canonicalUrl() {
        return `${appEnvironment.siteUrl}${this.currentPath()}`;
    }
    currentPath() {
        return this.router.url.split(/[?#]/, 1)[0] || this.document.location.pathname;
    }
    setCanonical() {
        const href = this.canonicalUrl();
        let canonical = this.document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = this.document.createElement('link');
            canonical.rel = 'canonical';
            this.document.head.appendChild(canonical);
        }
        canonical.href = href;
    }
    setOrganizationSchema() {
        const id = 'giveanywhere-organization-schema';
        let schema = this.document.getElementById(id);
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
    static ɵfac = function SeoService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || SeoService)(i0.ɵɵinject(i1.Meta), i0.ɵɵinject(i2.Router), i0.ɵɵinject(i1.Title), i0.ɵɵinject(DOCUMENT)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: SeoService, factory: SeoService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SeoService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.Meta }, { type: i2.Router }, { type: i1.Title }, { type: Document, decorators: [{
                type: Inject,
                args: [DOCUMENT]
            }] }], null); })();
