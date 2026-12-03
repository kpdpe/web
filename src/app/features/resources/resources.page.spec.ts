// Syncfusion browser rendering is verified in the local browser; route tests use inert modules.
vi.mock('@syncfusion/ej2-angular-navigations', async () => {
  const { NgModule } = await import('@angular/core');
  class AccordionModule {}
  NgModule({})(AccordionModule);
  return new Proxy(
    { AccordionModule },
    {
      has: () => true,
      get: (target, name) =>
        name === 'then'
          ? undefined
          : name === 'AccordionModule'
            ? target.AccordionModule
            : class {},
    },
  );
});
vi.mock('@syncfusion/ej2-angular-buttons', async () => {
  const { NgModule } = await import('@angular/core');
  class ButtonModule {}
  NgModule({})(ButtonModule);
  return new Proxy(
    { ButtonModule },
    {
      has: () => true,
      get: (target, name) =>
        name === 'then' ? undefined : name === 'ButtonModule' ? target.ButtonModule : class {},
    },
  );
});
import { NO_ERRORS_SCHEMA, ɵresolveComponentResources }  from '@angular/core';
import { readFileSync } from 'node:fs';
const pageTemplate = readFileSync('src/app/features/resources/resources.page.html', 'utf8');
const documentTemplate = readFileSync('src/app/features/resources/resource-document.component.html', 'utf8');
import { ResourceDocumentComponent } from './resource-document.component';
import { ResourcesPage } from './resources.page';
import { TestBed } from '@angular/core/testing';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { routes } from '../../app.routes';
import { ResourcePublishingService } from '../../core/resource-center/resource-publishing.service';
import { ResourceCenterService } from '../../core/resource-center/resource-center.service';

describe('Resource Center routes', () => {
  let service: {
    getContentItems: ReturnType<typeof vi.fn>;
    getCategories: ReturnType<typeof vi.fn>;
    getContentItem: ReturnType<typeof vi.fn>;
    getContentItemBySlug: ReturnType<typeof vi.fn>;
  };

  const publishing = { get: vi.fn() };
  beforeEach(async () => {
    publishing.get.mockReset();
    await ɵresolveComponentResources(async (url) => url.endsWith('resource-document.component.html') ? documentTemplate : url.endsWith('resources.page.html') ? pageTemplate : '');
    service = {
      getContentItems: vi.fn(() => of([])),
      getCategories: vi.fn(() => of([{ id: 'fundraising', name: 'Fundraising', description: '' }])),
      getContentItem: vi.fn(() => of(null)),
      getContentItemBySlug: vi.fn(() => of(null)),
    };
    TestBed.overrideComponent(ResourceDocumentComponent, { set: { template: documentTemplate, templateUrl: undefined, styleUrl: undefined } });
    TestBed.overrideComponent(ResourcesPage, { set: { template: pageTemplate, templateUrl: undefined, styleUrl: undefined, schemas: [NO_ERRORS_SCHEMA] } });
    TestBed.configureTestingModule({
      providers: [{ provide: ResourcePublishingService, useValue: publishing }, { provide: QueryParamPreservationService, useFactory: (router: Router) => new QueryParamPreservationService(router), deps: [Router] }, provideRouter(routes), { provide: ResourceCenterService, useValue: service }],
    });
  });


  it('loads an authorized draft in the actual landing template without public lookup', async () => {
    publishing.get.mockResolvedValue({ content_id: 'draft-1', title: 'Draft landing', status: 'draft', body: 'Private draft body', html_url: 'https://example.org/design.html' });
    const harness = await RouterTestingHarness.create('/resources/view?resourceId=draft-1&preview=draft');
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(publishing.get).toHaveBeenCalledWith('draft-1');
    expect(service.getContentItem).not.toHaveBeenCalled();
    expect(harness.routeNativeElement?.querySelector('.resource-html-landing')?.getAttribute('aria-label')).toBe('Draft landing');

  });

  it('does not fall back to public content when private access is denied', async () => {
    publishing.get.mockRejectedValue(new Error('Forbidden'));
    const harness = await RouterTestingHarness.create('/resources/view?resourceId=draft-1&preview=draft');
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('authorized Resource Center account');
    expect(service.getContentItem).not.toHaveBeenCalled();
  });

  it('displays only the HTML design for a landing content ID', async () => {
    service.getContentItem.mockReturnValue(of({
      id: 'guide-1', slug: 'guide', title: 'Nonprofit guide', type: 'guide', visibility: 'marketing_email',
      category: 'general', summary: 'Fundraising ideas', body: 'Guide content',
      tags: [], pdfUrl: 'https://example.org/guide.pdf', htmlUrl: 'https://example.org/guide.html',
    } as never));
    const harness = await RouterTestingHarness.create('/resource-center/view?resourceId=guide-1&utm_source=ccda&utm_medium=email');
    harness.detectChanges();
    expect(service.getContentItem).toHaveBeenCalledWith('guide-1');
    expect(harness.routeNativeElement?.querySelector('app-resource-document')).not.toBeNull();
    expect(service.getContentItems).not.toHaveBeenCalled();
    expect(harness.routeNativeElement?.querySelector('.resource-html-landing')?.getAttribute('aria-label')).toBe('Nonprofit guide');
    expect(harness.routeNativeElement?.querySelector('.resource-detail')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('.hero-actions')).toBeNull();
    expect(harness.routeNativeElement?.textContent).not.toContain('Back to Resource Center');

  });

  it('rejects missing and repeated landing IDs without loading the catalog', async () => {
    const harness = await RouterTestingHarness.create('/resources/view');
    expect(service.getContentItem).not.toHaveBeenCalled();
    await harness.navigateByUrl('/resources/view?resourceId=one&resourceId=two');
    expect(service.getContentItem).not.toHaveBeenCalled();
    expect(service.getContentItems).not.toHaveBeenCalled();
  });

  it('reloads the landing resource when the query ID changes and allows retry after failure', async () => {
    service.getContentItem.mockReturnValueOnce(throwError(() => new Error('Unavailable')));
    const harness = await RouterTestingHarness.create('/resources/view?resourceId=one');
    expect(harness.routeNativeElement?.textContent).toContain('Try again');
    (harness.routeNativeElement?.querySelector('button') as HTMLButtonElement).click();
    harness.detectChanges();
    expect(service.getContentItem).toHaveBeenCalledTimes(2);
    await harness.navigateByUrl('/resources/view?resourceId=two');
    expect(service.getContentItem).toHaveBeenLastCalledWith('two');
    expect(service.getContentItemBySlug).not.toHaveBeenCalled();
  });

  it('renders external article cards as outbound links', async () => {
    service.getContentItems.mockReturnValue(
      of([
        {
          id: 'ext',
          slug: 'external',
          type: 'external',
          title: 'Online article',
          category: 'fundraising',
          tags: [],
          externalUrl: 'https://example.org/story',
        },
      ] as never),
    );
    const harness = await RouterTestingHarness.create('/resources');
    const link = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
      'a[href="https://example.org/story"]',
    );
    expect(link?.target).toBe('_blank');
    expect(link?.rel).toContain('noopener');
    expect(link?.textContent).toContain('Read more');
  });
  it('provides an outbound link on bookmarked external article detail pages', async () => {
    service.getContentItem.mockReturnValue(
      of({
        id: 'ext',
        slug: 'external',
        type: 'external',
        title: 'Online article',
        category: 'fundraising',
        tags: [],
        externalUrl: 'https://example.org/story',
      } as never),
    );
    const harness = await RouterTestingHarness.create('/resources/read/ext/external');
    expect(
      harness.routeNativeElement?.querySelector('a[href="https://example.org/story"]')?.textContent,
    ).toContain("publisher's website");
  });
  it('routes collections before the legacy slug route and shows an honest empty state', async () => {
    const harness = await RouterTestingHarness.create('/resources/guides');
    expect(harness.routeNativeElement?.textContent).toContain('Guides and playbooks');
    expect(harness.routeNativeElement?.textContent).toContain('No resources to show.');
    expect(service.getContentItems).toHaveBeenCalledWith({ type: 'guide' });
    expect(service.getContentItemBySlug).not.toHaveBeenCalled();
  });

  it('loads the FAQ collection from its content type', async () => {
    const harness = await RouterTestingHarness.create('/resources/faqs');
    expect(harness.routeNativeElement?.textContent).toContain('Frequently asked questions.');
    expect(service.getContentItems).toHaveBeenCalledWith({ type: 'faq' });
  });

  it('uses the blog subtype and applies category/search query parameters', async () => {
    const harness = await RouterTestingHarness.create('/blog?category=fundraising&q=donors');
    await harness.fixture.whenStable();
    expect(service.getContentItems).toHaveBeenCalledWith({
      type: 'article',
      articleType: 'blog',
      category: 'fundraising',
      q: 'donors',
    });
    expect(
      harness.routeNativeElement?.querySelector<HTMLSelectElement>('select[name="category"]')
        ?.value,
    ).toBe('fundraising');
    expect(
      harness.routeNativeElement?.querySelector<HTMLSelectElement>('select[name="article_type"]')
        ?.value,
    ).toBe('blog');
  });

  it('loads an ID-based detail link rather than fetching the slug as an ID', async () => {
    const harness = await RouterTestingHarness.create('/resources/read/id-123/donor-guide');
    expect(service.getContentItem).toHaveBeenCalledWith('id-123');
    expect(service.getContentItemBySlug).not.toHaveBeenCalled();
    expect(harness.routeNativeElement?.textContent).toContain('We could not find that resource.');
  });

  it('keeps legacy resource slug links working', async () => {
    await RouterTestingHarness.create('/resources/donor-guide');
    expect(service.getContentItemBySlug).toHaveBeenCalledWith('donor-guide');
  });

  it('shows a retryable error when the API is unavailable', async () => {
    service.getContentItems.mockReturnValue(throwError(() => new Error('Unavailable')));
    const harness = await RouterTestingHarness.create('/resources');
    expect(harness.routeNativeElement?.textContent).toContain('We couldn’t load the resources.');
    service.getContentItems.mockReturnValue(of([]));
    harness.routeNativeElement?.querySelector<HTMLButtonElement>('button')?.click();
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('No resources to show.');
  });

  it('puts featured content before filters and gives guides a distinct destination', async () => {
    service.getContentItems.mockImplementation((query: { featured?: boolean; type?: string }) =>
      of(
        query.featured
          ? ([
              {
                id: 'featured',
                featured: true,
                slug: 'launch',
                type: 'guide',
                title: 'Launch guide',
                tags: [],
                category: 'fundraising',
                body: '',
                summary: 'Plan your campaign',
              },
            ] as never)
          : [],
      ),
    );
    const harness = await RouterTestingHarness.create('/resources');
    const page = harness.routeNativeElement!;
    const featured = page.querySelector('.resource-featured')!;
    const filters = page.querySelector('.resource-filters')!;
    expect(
      featured.compareDocumentPosition(filters) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(page.querySelector('a[href="/resources/guides"]')).not.toBeNull();
    expect(page.querySelector('a[href="/resources#resource-results"]')).not.toBeNull();
  });

  it('features newsletters without admitting unfeatured resources', async () => {
    const newsletter = {
      id: 'newsletter',
      slug: 'september',
      type: 'newsletter',
      title: 'September newsletter',
      featured: true,
      tags: [],
      category: 'general',
      body: '',
      summary: '',
    };
    const article = {
      ...newsletter,
      id: 'ordinary',
      type: 'article',
      title: 'Ordinary article',
      featured: false,
    };
    service.getContentItems.mockReturnValue(of([newsletter, article] as never));
    const harness = await RouterTestingHarness.create('/resources');
    const featured = harness.routeNativeElement!.querySelector('.resource-featured')!;
    expect(featured.textContent).toContain('September newsletter');
    expect(featured.textContent).not.toContain('Ordinary article');
  });

  it('hides Start here when no resources are featured instead of falling back to articles', async () => {
    service.getContentItems.mockImplementation((query: { featured?: boolean }) =>
      of(
        query.featured
          ? []
          : ([
              {
                id: 'ordinary',
                slug: 'ordinary',
                type: 'article',
                title: 'Ordinary article',
                featured: false,
                tags: [],
                category: 'general',
                body: '',
                summary: '',
              },
            ] as never),
      ),
    );
    const harness = await RouterTestingHarness.create('/resources');
    expect(harness.routeNativeElement!.querySelector('.resource-featured')).toBeNull();
    expect(harness.routeNativeElement!.textContent).toContain('Ordinary article');
  });

  it('renders published FAQ answers as expandable content with a detail link', async () => {
    service.getContentItems.mockReturnValue(
      of([
        {
          id: 'faq-1',
          slug: 'start',
          type: 'faq',
          title: 'How do I start?',
          body: 'Choose your goal and create a campaign.',
          summary: 'Getting started',
          tags: [],
          category: 'fundraising',
        },
      ] as never),
    );
    const harness = await RouterTestingHarness.create('/resources/faqs');
    const page = harness.routeNativeElement!;
    expect(page.querySelector('.resource-faqs ejs-accordion')).not.toBeNull();
    expect(page.querySelector('.resource-featured')).toBeNull();
    expect(
      (page.querySelector('.resource-faqs e-accordionitem') as unknown as { header: string })
        .header,
    ).toBe('How do I start?');
  });
});
