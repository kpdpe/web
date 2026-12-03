export type ResourceCenterContentType =
  | 'article'
  | 'external'
  | 'guide'
  | 'newsletter'
  | 'fundraising-tip'
  | 'ai-fundraising'
  | 'product-update'
  | 'webinar'
  | 'case-study'
  | 'partner-resource'
  | 'blog'
  | 'faq'
  | 'unknown';

export interface ResourceCenterContentQuery {
  readonly type?: string;
  readonly category?: string;
  readonly tag?: string;
  readonly featured?: boolean;
  readonly articleType?: string;
  readonly sortBy?: string;
  readonly q?: string;
}

export interface ResourceCenterCategory {
  readonly id: string;
  readonly name: string;
  readonly description: string;
}

export interface ResourceCenterContentItem {
  readonly id: string;
  readonly slug: string;
  readonly type: ResourceCenterContentType;
  readonly articleType: string;
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly body: string;
  readonly visibility?: string;
  readonly externalUrl?: string;
  readonly htmlUrl: string;
  readonly pdfUrl: string;
  readonly videoUrl?: string;
  readonly author: string;
  readonly heroImageUrl: string;
  readonly featuredImageUrl: string;
  readonly tags: readonly string[];
  readonly seoTitle: string;
  readonly metaDescription: string;
  readonly canonicalUrl: string;
  readonly featured: boolean;
  readonly publishedAt: string;
}

export interface ResourceCenterTestimonial {
  readonly id: string;
  readonly quote: string;
  readonly personName: string;
  readonly personTitle: string;
  readonly organizationName: string;
  readonly organizationId: string;
  readonly imageUrl: string;
  readonly outcomeMetric: string;
  readonly capabilityTags: readonly string[];
  readonly featured: boolean;
}

export interface ResourceCenterLane {
  readonly label: string;
  readonly title: string;
  readonly text: string;
  readonly path: string;
  readonly queryParams?: ResourceCenterContentQuery;
}
