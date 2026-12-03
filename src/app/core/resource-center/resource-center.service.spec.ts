import { ApiClientService } from '../api/api-client.service';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ResourceCenterService } from './resource-center.service';
import { appEnvironment } from '../config/app-environment';

describe('ResourceCenterService', () => {
  let service: ResourceCenterService;
  let http: HttpTestingController;
  const base = appEnvironment.apiBaseUrl;
  const article = { content_id: 'article-123', slug: 'donor-guide', title: 'Donor guide', body: 'Full article text',
    status: 'published', type: 'article', article_type: 'blog', category: 'donor-engagement' };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), { provide: ApiClientService, useFactory: (http: HttpClient) => new ApiClientService(http), deps: [HttpClient] }, { provide: ResourceCenterService, useFactory: (api: ApiClientService) => new ResourceCenterService(api), deps: [ApiClientService] }] });
    service = TestBed.inject(ResourceCenterService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => { http?.verify(); TestBed.resetTestingModule(); });
  it('excludes marketing email from collections and search but loads it by ID', () => {
    for (const query of [{}, { q: 'Donor' }, { featured: true }, { type: 'faq' }]) {
      service.getContentItems(query).subscribe(items => {
        expect(items.map(item => item.id)).toEqual(['article-123']);
        expect(items[0].visibility).toBe('website');
      });
      http.expectOne(request => request.method === 'GET').flush([
        { ...article, type: query.type || 'article', featured: true },
        { ...article, content_id: 'email', type: query.type || 'article', featured: true, visibility: 'marketing_email' },
      ]);
    }
    service.getContentItem('email').subscribe(item => expect(item?.visibility).toBe('marketing_email'));
    http.expectOne(`${base}/resources/articles/email`).flush({ ...article, content_id: 'email', visibility: 'marketing_email' });
    service.getContentItem('draft').subscribe(item => expect(item).toBeNull());
    http.expectOne(`${base}/resources/articles/draft`).flush({ ...article, status: 'draft', visibility: 'marketing_email' });
  });

  it('includes external articles in article collections and strips unsafe URLs', () => {
    service.getContentItems({ type: 'article' }).subscribe(items => {
      expect(items.length).toBe(3);
      expect(items.map(item => item.externalUrl)).toEqual(['https://example.org/story', 'http://example.org/story', '']);
      expect(items.every(item => item.type === 'external')).toBe(true);
    });
    http.expectOne(`${base}/resources/articles?type=article`).flush([
      { ...article, type: 'external', external_url: 'https://example.org/story' },
      { ...article, type: 'external', externalUrl: 'http://example.org/story' },
      { ...article, type: 'external', external_url: 'javascript:alert(1)' }
    ]);
  });
  it('preserves HTTPS video URLs and rejects unsafe playback sources', () => {
    service.getContentItems().subscribe(items => {
      expect(items.map(item => item.videoUrl)).toEqual(['https://resources.example/webinar.mp4', '', '', '']);
    });
    http.expectOne(`${base}/resources`).flush(['https://resources.example/webinar.mp4', 'javascript:alert(1)', 'http://127.0.0.1:4317/private.mp4', 'https://user:password@example.com/video.mp4'].map((url, index) => ({ ...article, content_id: String(index), video_url: url })));
  });

  it('uses the deployed list endpoint and preserves an empty catalog', () => {
    service.getContentItems().subscribe((items) => expect(items).toEqual([]));
    http.expectOne(`${base}/resources`).flush([]);
  });

  it('propagates failures rather than substituting sample resources', () => {
    let failed = false;
    service.getContentItems().subscribe({ error: () => { failed = true; } });
    http.expectOne(`${base}/resources`).flush({}, { status: 500, statusText: 'Error' });
    expect(failed).toBe(true);
  });

  it('fetches details by ID without mistaking content body for an envelope', () => {
    service.getContentItem('article-123').subscribe((item) => {
      expect(item?.id).toBe('article-123');
      expect(item?.body).toBe('Full article text');
      expect(item?.articleType).toBe('blog');
    });
    http.expectOne(`${base}/resources/articles/article-123`).flush(article);
  });

  it('resolves legacy slug links to the ID endpoint', () => {
    service.getContentItemBySlug('donor-guide').subscribe((item) => expect(item?.id).toBe('article-123'));
    http.expectOne(`${base}/resources`).flush([article]);
    http.expectOne(`${base}/resources/articles/article-123`).flush(article);
  });

  it('recognizes the current API not-found contract but preserves other errors', () => {
    service.getContentItem('missing').subscribe((item) => expect(item).toBeNull());
    http.expectOne(`${base}/resources/articles/missing`).flush({ Status: 400, Message: 'Article not found.' }, { status: 400, statusText: 'Bad Request' });
  });

  it('loads categories from their catalog endpoint', () => {
    service.getCategories().subscribe((categories) => expect(categories[0]).toEqual({ id: 'general', name: 'General', description: 'All other topics' }));
    http.expectOne(`${base}/resources/categories`).flush([{ category: 'general', name: 'General', description: 'All other topics' }]);
  });

  it('uses article_type to filter blogs and does not expose drafts', () => {
    service.getContentItems({ type: 'article', articleType: 'blog', sortBy: 'article_type' }).subscribe((items) => expect(items.map((item) => item.id)).toEqual(['article-123']));
    const request = http.expectOne((r) => r.url.startsWith(`${base}/resources/articles?`));
    const url = new URL(request.request.url);
    expect(url.searchParams.get('article_type')).toBe('blog');
    expect(url.searchParams.get('sort_by')).toBe('article_type');
    request.flush([article, { ...article, content_id: 'regular', article_type: 'article' }, { ...article, content_id: 'draft', status: 'draft' }]);
  });

  it('sends encoded search and category parameters to search', () => {
    service.getContentItems({ q: "donor's & gifts", category: 'donor-engagement' }).subscribe();
    const request = http.expectOne((r) => r.url.startsWith(`${base}/resources/search?`));
    expect(new URL(request.request.url).searchParams.get('q')).toBe("donor's & gifts");
    request.flush([]);
  });

  it('uses featured and FAQ endpoints', () => {
    service.getContentItems({ featured: true }).subscribe();
    http.expectOne(`${base}/resources/featured?featured=true`).flush([]);
    service.getContentItems({ type: 'faq' }).subscribe((items) => expect(items[0].type).toBe('faq'));
    http.expectOne(`${base}/resources/faqs?type=faq`).flush([{ ...article, type: 'faq' }]);
  });

  it('normalizes existing underscore content types for collection filtering', () => {
    service.getContentItems({ type: 'fundraising-tip' }).subscribe((items) => expect(items.length).toBe(1));
    http.expectOne(`${base}/resources?type=fundraising_tip`).flush([{ ...article, type: 'fundraising_tip' }]);
  });

  it('exposes HTTPS newsletter and PDF links and rejects executable URLs', () => {
    service.getContentItem('article-123').subscribe((item) => {
      expect(item?.htmlUrl).toBe('https://example.com/newsletter.html');
      expect(item?.pdfUrl).toBe('');
    });
    http.expectOne(`${base}/resources/articles/article-123`).flush({ ...article,
      html_url: 'https://example.com/newsletter.html', pdf_url: 'javascript:alert(1)' });
  });
});
