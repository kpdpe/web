import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, map, of, switchMap, throwError } from 'rxjs';
import { testimonials } from '../../data/marketing-content.model';
import { appEnvironment } from '../config/app-environment';
import * as i0 from "@angular/core";
import * as i1 from "../api/api-client.service";
export class ResourceCenterService {
    api;
    constructor(api) {
        this.api = api;
    }
    getContentItems(query = {}) {
        return this.api.get(this.contentPath(query)).pipe(map((response) => normalizeContentItems(response)), map((items) => items.filter((item) => matchesQuery(item, query))));
    }
    getContentItem(articleId) {
        return this.api.get(`${appEnvironment.apiEndpoints.resourceCenterArticles}/${encodeURIComponent(articleId)}`).pipe(map(normalizeContentItemResponse), catchError((error) => {
            if (error instanceof HttpErrorResponse && (error.status === 404 ||
                (error.status === 400 && error.error?.Message === 'Article not found.')))
                return of(null);
            return throwError(() => error);
        }));
    }
    getContentItemBySlug(slug) {
        return this.getContentItems().pipe(switchMap((items) => {
            const item = items.find((candidate) => candidate.slug === slug);
            return item ? this.getContentItem(item.id) : of(null);
        }));
    }
    getCategories() {
        return this.api.get(appEnvironment.apiEndpoints.resourceCenterCategories).pipe(map((response) => arrayPayload(response).map((item) => ({
            id: text(item, 'category'), name: text(item, 'name'), description: text(item, 'description'),
        })).filter((item) => item.id && item.name)));
    }
    getTestimonials(featured) {
        const params = new URLSearchParams();
        if (featured !== undefined) {
            params.set('featured', String(featured));
        }
        const suffix = params.toString();
        const path = `${appEnvironment.apiEndpoints.resourceCenterTestimonials}${suffix ? `?${suffix}` : ''}`;
        return this.api.get(path).pipe(map((response) => normalizeTestimonials(response)), map((items) => (items.length > 0 ? items : fallbackTestimonials(featured))), catchError(() => of(fallbackTestimonials(featured))));
    }
    contentPath(query) {
        const params = new URLSearchParams();
        const endpoints = appEnvironment.apiEndpoints;
        const path = query.q ? endpoints.resourceCenterSearch : query.type === 'faq' ? endpoints.resourceCenterFaqs :
            query.featured === true ? endpoints.resourceCenterFeatured : query.type === 'article' || query.type === 'blog' ?
                endpoints.resourceCenterArticles : endpoints.resourceCenterContent;
        if (query.q)
            params.set('q', query.q);
        if (query.articleType || query.type === 'blog')
            params.set('article_type', query.articleType || 'blog');
        if (query.sortBy)
            params.set('sort_by', query.sortBy);
        if (query.type) {
            params.set('type', query.type === 'blog' ? 'article' : query.type.replaceAll('-', '_'));
        }
        if (query.category) {
            params.set('category', query.category);
        }
        if (query.tag) {
            params.set('tag', query.tag);
        }
        if (query.featured !== undefined) {
            params.set('featured', String(query.featured));
        }
        const suffix = params.toString();
        return `${path}${suffix ? `?${suffix}` : ''}`;
    }
    static ɵfac = function ResourceCenterService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ResourceCenterService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ResourceCenterService, factory: ResourceCenterService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ResourceCenterService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
function normalizeContentItemResponse(response) {
    const payload = unwrapPayload(response);
    if (isRecord(payload)) {
        return normalizeContentItem(payload);
    }
    return null;
}
function normalizeContentItems(response) {
    return arrayPayload(response).map(normalizeContentItem).filter((item) => item !== null);
}
function normalizeTestimonials(response) {
    return arrayPayload(response).map(normalizeTestimonial).filter((item) => item !== null);
}
function normalizeContentItem(source) {
    const status = text(source, 'status', 'Status');
    if (status && status.toLowerCase() !== 'published')
        return null;
    const title = text(source, 'title', 'Title');
    const slug = text(source, 'slug', 'Slug') || slugify(title);
    if (!title || !slug) {
        return null;
    }
    const category = text(source, 'category', 'Category') || 'general';
    const type = normalizeType(text(source, 'type', 'Type') || category);
    return {
        id: text(source, 'content_id', 'contentId', 'contentID', 'ContentID', 'id', 'ID') || slug,
        slug,
        type,
        articleType: text(source, 'article_type', 'articleType', 'ArticleType') || (type === 'article' ? 'article' : type === 'blog' ? 'blog' : ''),
        category,
        title,
        summary: text(source, 'summary', 'Summary', 'description', 'Description'),
        body: text(source, 'body', 'Body', 'content', 'Content'),
        externalUrl: externalArticleUrl(text(source, 'external_url', 'externalUrl', 'ExternalUrl')),
        htmlUrl: publicAssetUrl(text(source, 'html_url', 'HtmlUrl')),
        pdfUrl: publicAssetUrl(text(source, 'pdf_url', 'PdfUrl')),
        videoUrl: publicAssetUrl(text(source, 'video_url', 'videoUrl', 'VideoUrl')),
        author: text(source, 'author', 'Author') || 'GiveAnywhere Team',
        heroImageUrl: text(source, 'hero_image_url', 'heroImageUrl', 'HeroImageUrl'),
        featuredImageUrl: text(source, 'featured_image_url', 'featuredImageUrl', 'FeaturedImageUrl', 'image_url', 'imageUrl', 'ImageUrl'),
        tags: stringList(source, 'tags', 'Tags'),
        seoTitle: text(source, 'seo_title', 'seoTitle', 'SeoTitle'),
        metaDescription: text(source, 'meta_description', 'metaDescription', 'MetaDescription'),
        canonicalUrl: text(source, 'canonical_url', 'canonicalUrl', 'CanonicalUrl'),
        featured: bool(source, 'featured', 'Featured'),
        publishedAt: text(source, 'published_at', 'publishedAt', 'PublishedAt', 'date', 'Date'),
    };
}
export function externalArticleUrl(value) {
    const candidate = value.trim();
    if (!candidate || candidate.length > 2048 || /[\s\\]/.test(candidate))
        return '';
    try {
        const url = new URL(candidate);
        return /^https?:$/.test(url.protocol) && !url.username && !url.password ? candidate : '';
    }
    catch {
        return '';
    }
}
export function publicAssetUrl(value) {
    try {
        const url = new URL(value);
        const local = appEnvironment.localResourcePreview && url.origin === 'http://127.0.0.1:4317';
        return (url.protocol === 'https:' || local) && !url.username && !url.password ? url.href : '';
    }
    catch {
        return '';
    }
}
function normalizeTestimonial(source) {
    const quote = text(source, 'quote', 'Quote');
    const personName = text(source, 'person_name', 'personName', 'PersonName', 'name', 'Name');
    if (!quote || !personName) {
        return null;
    }
    return {
        id: text(source, 'testimonial_id', 'testimonialID', 'TestimonialID', 'id', 'ID') || slugify(personName),
        quote,
        personName,
        personTitle: text(source, 'person_title', 'personTitle', 'PersonTitle', 'role', 'Role'),
        organizationName: text(source, 'organization_name', 'organizationName', 'OrganizationName'),
        organizationId: text(source, 'organization_id', 'organizationID', 'OrganizationID'),
        imageUrl: text(source, 'image_url', 'imageUrl', 'ImageUrl', 'image', 'Image'),
        outcomeMetric: text(source, 'outcome_metric', 'outcomeMetric', 'OutcomeMetric'),
        capabilityTags: stringList(source, 'capability_tags', 'capabilityTags', 'CapabilityTags'),
        featured: bool(source, 'featured', 'Featured'),
    };
}
function arrayPayload(response) {
    const payload = unwrapPayload(response);
    if (Array.isArray(payload)) {
        return payload.filter(isRecord);
    }
    if (isRecord(payload)) {
        for (const key of ['items', 'Items', 'content_items', 'contentItems', 'ContentItems', 'testimonials', 'Testimonials']) {
            const value = payload[key];
            if (Array.isArray(value)) {
                return value.filter(isRecord);
            }
        }
    }
    return [];
}
function unwrapPayload(value) {
    if (typeof value === 'string') {
        try {
            return unwrapPayload(JSON.parse(value));
        }
        catch {
            return value;
        }
    }
    if (!isRecord(value)) {
        return value;
    }
    // An article's body is content, not a transport envelope.
    if (value['title'] !== undefined || value['Title'] !== undefined)
        return value;
    for (const key of ['result', 'Result', 'data', 'Data', 'body', 'Body', 'payload', 'Payload']) {
        if (value[key] !== undefined) {
            return unwrapPayload(value[key]);
        }
    }
    return value;
}
function fallbackTestimonials(featured) {
    const items = testimonials.map((testimonial) => ({
        id: slugify(`${testimonial.name}-${testimonial.detail}`),
        quote: testimonial.quote,
        personName: testimonial.name,
        personTitle: testimonial.role,
        organizationName: '',
        organizationId: '',
        imageUrl: testimonial.image,
        outcomeMetric: testimonial.highlight,
        capabilityTags: [testimonial.detail],
        featured: true,
    }));
    return featured === undefined ? items : items.filter((item) => item.featured === featured);
}
function matchesQuery(item, query) {
    if (query.type === 'blog' && item.articleType !== 'blog')
        return false;
    if (query.articleType && item.articleType !== query.articleType.toLowerCase())
        return false;
    if (query.type && query.type !== 'blog' && item.type !== normalizeType(query.type) && !(query.type === 'article' && item.type === 'external')) {
        return false;
    }
    if (query.category && item.category.toLowerCase() !== query.category.toLowerCase()) {
        return false;
    }
    if (query.tag && !item.tags.some((tag) => tag.toLowerCase() === query.tag?.toLowerCase())) {
        return false;
    }
    if (query.featured !== undefined && item.featured !== query.featured) {
        return false;
    }
    return true;
}
function normalizeType(value) {
    const normalized = value.trim().toLowerCase().replace(/&/g, 'and').replace(/[_-]/g, ' ');
    if (normalized === 'external')
        return 'external';
    if (normalized === 'faq')
        return 'faq';
    if (normalized.includes('guide')) {
        return 'guide';
    }
    if (normalized.includes('newsletter')) {
        return 'newsletter';
    }
    if (normalized.includes('fundraising tip')) {
        return 'fundraising-tip';
    }
    if (normalized.includes('ai') && normalized.includes('fundraising')) {
        return 'ai-fundraising';
    }
    if (normalized.includes('product')) {
        return 'product-update';
    }
    if (normalized.includes('webinar')) {
        return 'webinar';
    }
    if (normalized.includes('case')) {
        return 'case-study';
    }
    if (normalized.includes('partner')) {
        return 'partner-resource';
    }
    if (normalized.includes('blog')) {
        return 'blog';
    }
    if (normalized.includes('article')) {
        return 'article';
    }
    return normalized ? 'article' : 'unknown';
}
function stringList(source, ...keys) {
    const value = first(source, keys);
    if (Array.isArray(value)) {
        return value.filter((item) => typeof item === 'string' && item.trim().length > 0);
    }
    if (typeof value === 'string') {
        return value
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean);
    }
    return [];
}
function text(source, ...keys) {
    const value = first(source, keys);
    if (value === null || value === undefined) {
        return '';
    }
    if (value instanceof Date) {
        return value.toISOString();
    }
    return String(value).trim();
}
function bool(source, ...keys) {
    const value = first(source, keys);
    if (typeof value === 'boolean') {
        return value;
    }
    if (typeof value === 'string') {
        return value.toLowerCase() === 'true';
    }
    return false;
}
function first(source, keys) {
    for (const key of keys) {
        if (source[key] !== undefined) {
            return source[key];
        }
    }
    return undefined;
}
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function slugify(value) {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
function titleCase(value) {
    return value
        .split(/[-_\s]+/)
        .filter(Boolean)
        .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
        .join(' ');
}
