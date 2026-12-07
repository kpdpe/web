import { Component, DestroyRef, EventEmitter, Input, OnInit, Output, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { Subject, Subscription, debounceTime, timeout } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthSessionService, sessionMatches } from '../../core/auth/auth-session.service';
import { StoreService } from './store.service';
import { PodCategory, PodProduct } from './store-pod-publishing';
import { categoryTree } from './store-pod-discovery';

@Component({
  selector: 'app-store-merchandise-discovery',
  imports: [NgTemplateOutlet, ButtonModule, TextBoxModule, DropDownListModule],
  templateUrl: './store-merchandise-discovery.component.html',
  styleUrl: './store-merchandise-discovery.component.css',
})
export class StoreMerchandiseDiscoveryComponent implements OnInit {
  @Input() disabled = false;
  @Output() readonly productSelected = new EventEmitter<PodProduct>();
  @Output() readonly inventoryRequested = new EventEmitter<void>();
  private readonly service = inject(StoreService);
  private readonly sessions = inject(AuthSessionService);
  private readonly initialSession = this.sessions.session();
  private readonly destroyRef = inject(DestroyRef);
  private readonly searches = new Subject<void>();
  private request?: Subscription;
  private revision = 0;
  private readonly categoryStates = new Map<string, { query: string; sort: string; products: PodProduct[]; total: number; hasMore: boolean }>();
  readonly categories = signal<PodCategory[]>([]);
  readonly query = signal('');
  readonly categoryQuery = signal('');
  readonly selectedCategoryId = signal('');
  readonly selectedCategoryIds = signal<string[]>([]);
  readonly expanded = signal<string[]>([]);
  readonly results = signal<PodProduct[]>([]);
  readonly total = signal(0);
  readonly hasMore = signal(false);
  readonly loading = signal(false);
  readonly productsLoading = signal(false);
  readonly error = signal('');
  readonly productError = signal('');
  readonly stale = signal(false);
  readonly sort = signal('recommended');
  readonly sortOptions = [
    { text: 'Recommended', value: 'recommended' },
    { text: 'Product name: A–Z', value: 'name' },
    { text: 'Product name: Z–A', value: 'name_desc' },
  ];
  readonly tree = computed(() => categoryTree(this.categories(), this.query()));
  readonly featured = computed(() => {
    const groups = new Map<string, PodCategory & { categoryIds: string[] }>();
    for (const category of this.categories().filter(value => value.enabled && value.featured && value.product_count > 0)
      .sort((a, b) => a.display_order - b.display_order || a.name.localeCompare(b.name))) {
      const key = category.name.toLocaleLowerCase();
      const existing = groups.get(key);
      if (existing) existing.categoryIds.push(category.category_id);
      else groups.set(key, { ...category, categoryIds: [category.category_id] });
    }
    return [...groups.values()].slice(0, 6);
  });
  readonly selectedCategory = computed(() => this.categories().find(category => category.category_id === this.selectedCategoryId()));
  readonly categoryPath = computed(() => {
    if (this.selectedCategoryIds().length > 1) return `Popular Categories / ${this.selectedCategory()?.name ?? ''}`;
    const names: string[] = [];
    const seen = new Set<string>();
    let category = this.selectedCategory();
    while (category && !seen.has(category.category_id)) {
      seen.add(category.category_id);
      names.unshift(category.name);
      category = this.categories().find(parent => parent.category_id === category!.parent_id);
    }
    return names.join(' / ');
  });

  constructor() {
    this.searches.pipe(debounceTime(300), takeUntilDestroyed(this.destroyRef)).subscribe(() => this.loadProducts());
    this.destroyRef.onDestroy(() => { ++this.revision; this.request?.unsubscribe(); });
  }

  ngOnInit(): void { this.loadCategories(); }

  private current(): boolean {
    return this.initialSession !== null && sessionMatches(this.initialSession, this.sessions.session());
  }

  loadCategories(): void {
    if (!this.current() || this.loading()) return;
    this.loading.set(true);
    this.error.set('');
    this.service.getPodDiscovery({ view: 'categories', limit: 12 }).pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: response => {
        if (!this.current()) return;
        this.categories.set(response.categories);
        this.stale.set(response.stale);
        const roots = categoryTree(response.categories);
        const apparel = roots.find(category => /clothing|apparel|wear/i.test(category.name)) ?? roots[0];
        if (!this.expanded().length && apparel) this.expanded.set([apparel.category_id]);
        this.loading.set(false);
        if (!roots.length) this.error.set('Print on Demand products are temporarily unavailable. Please try again shortly.');
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Print on Demand products are temporarily unavailable. Please try again shortly.');
      },
    });
  }

  isExpanded(id: string): boolean { return !!this.query().trim() || this.expanded().includes(id); }
  toggle(id: string): void {
    this.expanded.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
  }
  expandAll(): void { this.expanded.set(this.categories().map(category => category.category_id)); }
  collapseAll(): void { this.expanded.set([]); }

  search(value: string): void {
    if (this.selectedCategoryId()) this.categoryQuery.set(value); else this.query.set(value);
    this.cancelProducts();
    this.results.set([]);
    this.total.set(0);
    this.hasMore.set(false);
    this.productError.set('');
    if (this.selectedCategoryId() || value.trim().length >= 2) {
      this.productsLoading.set(true);
      this.searches.next();
    }
  }

  selectCategory(id: string, ids = [id]): void {
    if (this.disabled) return;
    this.cancelProducts();
    this.selectedCategoryId.set(id);
    this.selectedCategoryIds.set(ids);
    const saved = this.categoryStates.get(ids.join(','));
    if (saved) {
      this.categoryQuery.set(saved.query);
      this.sort.set(saved.sort);
      this.results.set(saved.products);
      this.total.set(saved.total);
      this.hasMore.set(saved.hasMore);
      this.productError.set('');
      return;
    }
    this.categoryQuery.set('');
    this.loadProducts();
  }

  backToCategories(): void {
    if (!this.productsLoading() && !this.productError()) {
      this.categoryStates.set(this.selectedCategoryIds().join(','), {
        query: this.categoryQuery(), sort: this.sort(), products: this.results(), total: this.total(), hasMore: this.hasMore(),
      });
    }
    this.selectedCategoryId.set('');
    this.selectedCategoryIds.set([]);
    this.categoryQuery.set('');
    this.loadProducts();
  }

  setSort(value: string): void {
    this.sort.set(value);
    this.loadProducts();
  }

  private cancelProducts(): void {
    ++this.revision;
    this.request?.unsubscribe();
    this.productsLoading.set(false);
  }

  loadProducts(more = false): void {
    this.cancelProducts();
    if (!this.current()) return;
    const query = (this.selectedCategoryId() ? this.categoryQuery() : this.query()).trim();
    if (!this.selectedCategoryId() && query.length < 2) { this.results.set([]); return; }
    const revision = this.revision;
    const offset = more ? this.results().length : 0;
    if (!more) this.results.set([]);
    this.productsLoading.set(true);
    this.productError.set('');
    this.request = this.service.getPodDiscovery({ search: query, category_id: this.selectedCategoryId(),
      category_ids: this.selectedCategoryIds().join(','), offset, limit: 12, sort: this.sort() })
      .pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)).subscribe({
        next: response => {
          if (!this.current() || revision !== this.revision) return;
          this.results.update(items => more ? [...items, ...response.products] : response.products);
          this.total.set(response.total ?? response.products.length);
          this.hasMore.set(response.has_more ?? this.results().length < this.total());
          this.stale.set(response.stale);
          this.productsLoading.set(false);
        },
        error: () => {
          if (!this.current() || revision !== this.revision) return;
          this.productsLoading.set(false);
          this.productError.set('We could not load matching products. Your category results are still available.');
        },
      });
  }
}
