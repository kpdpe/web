import { TestBed } from '@angular/core/testing';
import { Subject, of } from 'rxjs';
import { vi } from 'vitest';
import { StoreMerchandiseDiscoveryComponent } from './store-merchandise-discovery.component';
import { StoreService } from './store.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { PodCategory, PodDiscovery, PodProduct } from './store-pod-publishing';
import { categoryTree } from './store-pod-discovery';

vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {}, ButtonDirective: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));

const category = (id: string, parent = '', keywords: string[] = []): PodCategory => ({
  category_id: id, parent_id: parent, name: id, description: '', image_url: '', enabled: true,
  featured: true, display_order: 0, product_count: 2, search_keywords: keywords,
});
const categories = [category('Clothing'), category('T-Shirts', 'Clothing', ['tee', 'apparel']),
  category('Youth', 'T-Shirts'), category('Home'), category('Mugs', 'Home', ['drinkware'])];
const product = { template_id: 'p', name: 'Cotton Shirt' } as PodProduct;

describe('Complete merchandise discovery', () => {
  let component: StoreMerchandiseDiscoveryComponent;
  let calls: Record<string, string | number>[];
  let responses: Subject<PodDiscovery>[];
  beforeEach(() => {
    calls = []; responses = [];
    const session = { accountId: 'org', organizationId: 'org', accountType: 'organization' };
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session: () => session } },
      { provide: StoreService, useValue: { getPodDiscovery: (query: Record<string, string | number>) => {
        calls.push(query);
        if (query['view'] === 'categories') return of({ products: [], categories, stale: false });
        const response = new Subject<PodDiscovery>(); responses.push(response); return response;
      } } },
    ] });
    component = TestBed.runInInjectionContext(() => new StoreMerchandiseDiscoveryComponent());
    component.ngOnInit();
  });
  afterEach(() => { vi.useRealTimers(); TestBed.resetTestingModule(); });

  it('loads only metadata initially and keeps all hierarchy levels discoverable', () => {
    expect(calls).toEqual([{ view: 'categories', limit: 12 }]);
    expect(component.expanded()).toEqual(['Clothing']);
    expect(component.tree()[0].children[0].children[0].name).toBe('Youth');
    component.expandAll(); expect(component.expanded()).toHaveLength(5);
    component.collapseAll(); expect(component.expanded()).toEqual([]);
    component.categories.set([...categories, ...Array.from({ length: 8 }, (_, i) => category(`other${i}`))]);
    expect(component.featured()).toHaveLength(6);
  });

  it('matches synonyms immediately, expands ancestors, and restores expansion state', () => {
    component.collapseAll(); component.search('TEE');
    expect(component.tree()).toHaveLength(1);
    expect(component.tree()[0].children[0].name).toBe('T-Shirts');
    expect(component.isExpanded('Clothing')).toBe(true);
    component.search(''); expect(component.isExpanded('Clothing')).toBe(false);
    expect(categoryTree(categories, 't shirt')[0].name).toBe('Clothing');
    expect(categoryTree(categories, 'drinkware')[0].name).toBe('Home');
  });

  it('debounces server search and cancels obsolete responses while preserving category matches', () => {
    vi.useFakeTimers();
    component.search('tee'); expect(calls).toHaveLength(1);
    vi.advanceTimersByTime(300); expect(calls).toHaveLength(2);
    component.search('mug'); responses[0].next({ products: [product], categories, stale: false });
    expect(component.results()).toEqual([]);
    vi.advanceTimersByTime(300); responses[1].error(new Error('unavailable'));
    expect(component.tree()[0].name).toBe('Home'); expect(component.productError()).toBeTruthy();
    component.search(''); vi.advanceTimersByTime(300); expect(calls).toHaveLength(3);
  });

  it('preserves discovery context across category navigation and pages server results', () => {
    component.query.set('tee'); component.selectCategory('T-Shirts');
    expect(calls[1]['category_id']).toBe('T-Shirts'); expect(calls[1]['search']).toBe('');
    responses[0].next({ products: [product], categories, stale: false, total: 2, has_more: true });
    component.loadProducts(true); expect(calls[2]['offset']).toBe(1);
    responses[1].next({ products: [{ ...product, template_id: 'p2' }], categories, stale: false, total: 2, has_more: false });
    expect(component.results()).toHaveLength(2);
    component.backToCategories(); expect(component.query()).toBe('tee'); expect(calls[3]['search']).toBe('tee');
  });

  it('handles orphan and cyclic category metadata without infinite recursion or missing categories', () => {
    expect(categoryTree([category('A', 'B'), category('B', 'A'), category('C', 'missing')])).toHaveLength(3);
  });
});
