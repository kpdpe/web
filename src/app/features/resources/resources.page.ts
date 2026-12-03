import { ResourceDocumentComponent } from './resource-document.component';
import { ResourceSummaryDirective } from './resource-summary.directive';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import {
  Observable,
  defer,
  Subject,
  catchError,
  combineLatest,
  map,
  of,
  shareReplay,
  startWith,
  switchMap,
} from 'rxjs';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';
import {
  ResourceCenterCategory,
  ResourceCenterContentItem,
  ResourceCenterContentQuery,
  ResourceCenterLane,
} from '../../core/resource-center/resource-center.model';
import { ResourcePublishingService } from '../../core/resource-center/resource-publishing.service';
import { normalizeResourceContent, ResourceCenterService } from '../../core/resource-center/resource-center.service';

type ResourceCollection = {
  readonly eyebrow: string;
  readonly title: string;
  readonly lede: string;
  readonly query: ResourceCenterContentQuery;
};

type ResourceViewModel =
  | { readonly mode: 'loading' }
  | { readonly mode: 'error' }
  | {
      readonly mode: 'detail';
      readonly resource: ResourceCenterContentItem | null;
    }
  | {
      readonly mode: 'list';
      readonly collection: ResourceCollection;
      readonly resources: readonly ResourceCenterContentItem[];
      readonly featured: readonly ResourceCenterContentItem[];
      readonly faqs: readonly ResourceCenterContentItem[];
      readonly categories: readonly ResourceCenterCategory[];
    };

@Component({
  selector: 'app-resources-page',
  imports: [
    ResourceDocumentComponent,
    AsyncPipe,
    RouterLink,
    FormsModule,
    ResourceSummaryDirective,
    AccordionModule,
    ButtonModule,
  ],
  templateUrl: './resources.page.html',
  styleUrl: './resources.page.css',
})
export class ResourcesPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly refresh = new Subject<void>();
  private readonly resourceCenter = inject(ResourceCenterService);
  private readonly publishing = inject(ResourcePublishingService);
  readonly query = inject(QueryParamPreservationService);

  get privatePreview(): boolean {
    return this.marketingLanding && this.route.snapshot.queryParamMap.get('preview') === 'draft';
  }

  get marketingLanding(): boolean {
    return this.route.snapshot.data['marketingLanding'] === true;
  }

  readonly lanes: readonly ResourceCenterLane[] = [
    {
      label: 'FAQs',
      title: 'Answers to common questions',
      text: 'Helpful answers from the GiveAnywhere team.',
      path: '/resources/faqs',
    },
    {
      label: 'Articles',
      title: 'Fundraising perspective and platform thinking',
      text: 'Plain-language insight on nonprofit fundraising, AI-native workflows, donor engagement, and operational focus.',
      path: '/resources/articles',
    },
    {
      label: 'Guides',
      title: 'Practical playbooks for nonprofit teams',
      text: 'Step-by-step education for launching campaigns, QR giving, outreach, events, and supporter follow-up.',
      path: '/resources/guides',
    },
    {
      label: 'Newsletters',
      title: 'Recurring updates for teams and partners',
      text: 'Product updates, fundraising lessons, partner news, and nonprofit education in one organized publishing lane.',
      path: '/resources/newsletters',
    },
    {
      label: 'Fundraising Tips',
      title: 'Small improvements that help teams raise more',
      text: 'Short, practical ideas for improving reach, participation, donor confidence, and post-campaign follow-up.',
      path: '/resources/fundraising-tips',
    },
    {
      label: 'AI & Fundraising',
      title: 'How AI helps reduce fundraising friction',
      text: 'Clear explanations of how GiveAnywhere helps turn nonprofit goals into recommended, reviewable next steps.',
      path: '/resources/ai-fundraising',
    },
    {
      label: 'Product Updates',
      title: 'What is new across the GiveAnywhere platform',
      text: 'Updates on campaign, supporter, outreach, reporting, and operational capabilities as the platform evolves.',
      path: '/resources/product-updates',
    },
    {
      label: 'Webinars',
      title: 'Educational sessions for nonprofit teams',
      text: 'Recorded and upcoming learning sessions for nonprofit operators, partners, fundraisers, and community leaders.',
      path: '/resources/webinars',
    },
    {
      label: 'Case Studies',
      title: 'Customer stories and campaign lessons',
      text: 'Verified examples that show how nonprofits use GiveAnywhere to simplify work and improve fundraising execution.',
      path: '/resources/case-studies',
    },
    {
      label: 'Partner Resources',
      title: 'Support for referral and solution partners',
      text: 'Materials that help partners explain GiveAnywhere, support nonprofit customers, and connect the right teams.',
      path: '/resources/partner-resources',
    },
  ];

  readonly vm$: Observable<ResourceViewModel> = combineLatest([
    this.route.paramMap,
    this.route.url,
    this.route.queryParamMap,
    this.refresh.pipe(startWith(undefined)),
  ]).pipe(
    switchMap(([params, segments, queryParams]) => {
      const slug = params.get('slug');

      if (this.marketingLanding) {
        const ids = queryParams.getAll('resourceId');
        const id = ids.length === 1 ? ids[0].trim() : '';
        if (!id || id.length > 200) {
          return of<ResourceViewModel>({ mode: 'detail', resource: null });
        }
        const content = queryParams.get('preview') === 'draft'
          ? defer(() => this.publishing.get(id)).pipe(
              map(item => item.status === 'draft' || item.status === 'published'
                ? normalizeResourceContent(item) : null),
            )
          : this.resourceCenter.getContentItem(id);
        return content.pipe(
          map((resource): ResourceViewModel => ({ mode: 'detail', resource })),
          catchError(() => of<ResourceViewModel>({ mode: 'error' })),
          startWith<ResourceViewModel>({ mode: 'loading' }),
        );
      }

      if (slug) {
        const id = params.get('articleid');
        return (
          id
            ? this.resourceCenter.getContentItem(id)
            : this.resourceCenter.getContentItemBySlug(slug)
        ).pipe(
          map((resource): ResourceViewModel => ({ mode: 'detail', resource })),
          catchError(() => of<ResourceViewModel>({ mode: 'error' })),
          startWith<ResourceViewModel>({ mode: 'loading' }),
        );
      }

      const base = this.collectionFor(
        segments.map((segment) => segment.path).join('/') || 'resources',
        queryParams.get('type'),
        null,
      );
      const collection: ResourceCollection = {
        ...base,
        query: {
          ...base.query,
          ...(queryParams.get('category') ? { category: queryParams.get('category')! } : {}),
          ...(queryParams.has('article_type')
            ? { articleType: queryParams.get('article_type')! }
            : {}),
          ...(queryParams.get('q')?.trim() ? { q: queryParams.get('q')!.trim() } : {}),
          ...(queryParams.get('sort_by') === 'article_type' ? { sortBy: 'article_type' } : {}),
        },
      };

      return combineLatest([
        this.resourceCenter.getContentItems(collection.query),
        this.resourceCenter.getCategories(),
        collection.query.q
          ? of([])
          : this.resourceCenter
              .getContentItems({ ...collection.query, featured: true })
              .pipe(catchError(() => of([]))),
        base.query.type || collection.query.q
          ? of([])
          : this.resourceCenter.getContentItems({ type: 'faq' }).pipe(catchError(() => of([]))),
      ]).pipe(
        map(([resourceItems, categories, featured, faqs]): ResourceViewModel => ({
          mode: 'list' as const,
          collection,
          resources: resourceItems,
          featured: collection.query.q
            ? []
            : featured.filter((resource) => resource.featured).slice(0, 3),
          faqs: collection.query.type === 'faq' ? resourceItems : faqs.slice(0, 5),
          categories,
        })),
        catchError(() => of<ResourceViewModel>({ mode: 'error' })),
        startWith<ResourceViewModel>({ mode: 'loading' }),
      );
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  retry(): void {
    this.refresh.next();
  }

  categoryName(id: string, categories: readonly ResourceCenterCategory[]): string {
    return categories.find((category) => category.id === id)?.name ?? titleCase(id);
  }

  applyFilters(
    event: Event,
    q: string,
    category: string,
    articleType: string,
    sortBy: string,
  ): void {
    event.preventDefault();
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParamsHandling: 'merge',
      queryParams: {
        q: q.trim() || null,
        category: category || null,
        article_type: articleType || null,
        sort_by: sortBy || null,
      },
    });
  }

  laneParams(lane: ResourceCenterLane): Params {
    return this.query.merge(lane.queryParams ?? {});
  }

  resourceTypeLabel(resource: ResourceCenterContentItem): string {
    if (resource.type === 'external') return 'Article · External';
    if (resource.type === 'article') return resource.articleType === 'blog' ? 'Blog' : 'Article';
    if (resource.type === 'faq') return 'FAQ';
    return resource.type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }

  imageFor(resource: ResourceCenterContentItem): string {
    return resource.heroImageUrl || resource.featuredImageUrl;
  }

  dateFor(resource: ResourceCenterContentItem): string {
    if (!resource.publishedAt) {
      return 'GiveAnywhere';
    }

    const date = new Date(resource.publishedAt);
    if (Number.isNaN(date.getTime())) {
      return resource.publishedAt;
    }

    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  }

  private collectionFor(
    path: string,
    type: string | null,
    category: string | null,
  ): ResourceCollection {
    if (type || category) {
      const label = titleCase(type ?? category ?? 'Resources');
      return {
        eyebrow: label,
        title: `${label} for nonprofit fundraising teams.`,
        lede: 'Focused Resource Center content for nonprofit teams evaluating, launching, and improving fundraising work.',
        query: {
          ...(type ? { type } : {}),
          ...(category ? { category } : {}),
        },
      };
    }

    const collections: Record<string, ResourceCollection> = {
      'resources/faqs': {
        eyebrow: 'FAQs',
        title: 'Frequently asked questions.',
        lede: 'Answers and guidance from the GiveAnywhere team.',
        query: { type: 'faq' },
      },
      articles: {
        eyebrow: 'Articles',
        title: 'Articles from the GiveAnywhere team.',
        lede: 'Perspective on AI-native fundraising, connected operations, donor engagement, and practical nonprofit execution.',
        query: { type: 'article' },
      },
      'resources/articles': {
        eyebrow: 'Articles',
        title: 'Articles from the GiveAnywhere team.',
        lede: 'Perspective on AI-native fundraising, connected operations, donor engagement, and practical nonprofit execution.',
        query: { type: 'article' },
      },
      blog: {
        eyebrow: 'Blog',
        title: 'Ideas for simpler nonprofit fundraising.',
        lede: 'Shorter updates, product thinking, and fundraising observations from the GiveAnywhere team.',
        query: { type: 'article', articleType: 'blog' },
      },
      newsletters: {
        eyebrow: 'Newsletters',
        title: 'GiveAnywhere newsletters and updates.',
        lede: 'Recurring fundraising guidance, nonprofit education, partner updates, and platform news.',
        query: { type: 'newsletter' },
      },
      'resources/newsletters': {
        eyebrow: 'Newsletters',
        title: 'GiveAnywhere newsletters and updates.',
        lede: 'Recurring fundraising guidance, nonprofit education, partner updates, and platform news.',
        query: { type: 'newsletter' },
      },
      guides: {
        eyebrow: 'Guides',
        title: 'Guides and playbooks for nonprofit teams.',
        lede: 'Practical learning content for launching campaigns, improving outreach, and using GiveAnywhere with confidence.',
        query: { type: 'guide' },
      },
      'resources/guides': {
        eyebrow: 'Guides',
        title: 'Guides and playbooks for nonprofit teams.',
        lede: 'Practical learning content for launching campaigns, improving outreach, and using GiveAnywhere with confidence.',
        query: { type: 'guide' },
      },
      'resources/fundraising-tips': {
        eyebrow: 'Fundraising Tips',
        title: 'Fundraising tips for nonprofit teams.',
        lede: 'Practical ideas for improving reach, participation, follow-up, and campaign momentum.',
        query: { type: 'fundraising-tip' },
      },
      'resources/ai-fundraising': {
        eyebrow: 'Guided Fundraising',
        title: 'Helpful fundraising guidance, explained in plain language.',
        lede: 'How GiveAnywhere helps teams move from a fundraising objective to a recommended, reviewable path forward.',
        query: { type: 'ai-fundraising' },
      },
      'resources/product-updates': {
        eyebrow: 'Product Updates',
        title: 'GiveAnywhere product updates.',
        lede: 'What is new across campaigns, supporters, outreach, payments, reporting, and platform operations.',
        query: { type: 'product-update' },
      },
      'resources/webinars': {
        eyebrow: 'Webinars',
        title: 'Webinars for nonprofit teams and partners.',
        lede: 'Educational sessions for learning modern fundraising workflows, partner enablement, and GiveAnywhere best practices.',
        query: { type: 'webinar' },
      },
      'resources/case-studies': {
        eyebrow: 'Case Studies',
        title: 'Nonprofit stories and campaign lessons.',
        lede: 'Verified examples and practical lessons from teams using GiveAnywhere to simplify fundraising work.',
        query: { type: 'case-study' },
      },
      'resources/partner-resources': {
        eyebrow: 'Partner Resources',
        title: 'Resources for GiveAnywhere partners.',
        lede: 'Materials for referral, solution, community, and association partners supporting nonprofit customers.',
        query: { type: 'partner-resource' },
      },
      resources: {
        eyebrow: 'Resources',
        title: 'Resource Center for nonprofit fundraising teams.',
        lede: 'Articles, guides, newsletters, case studies, webinars, and fundraising playbooks from the GiveAnywhere team.',
        query: {},
      },
    };

    return collections[path] ?? collections['resources'];
  }
}

function titleCase(value: string): string {
  return value
    .replace(/-/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(' ');
}
