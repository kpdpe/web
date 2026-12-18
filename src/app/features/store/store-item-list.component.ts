import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { Component, DestroyRef, computed, effect, inject, input, output, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { EMPTY, catchError, expand, firstValueFrom, from, map, mergeMap, of, toArray } from 'rxjs';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { confirmAction } from '../../shared/ui/confirm-action';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { StoreItem, StoreService, Storefront } from './store.service';
import { draftRow, publishedRow } from './store-item-list';

type Draft = ReturnType<typeof draftRow>;

@Component({
  selector: 'app-store-item-list',
  standalone: true,
  imports: [ButtonModule, DropDownListModule, GridModule, RouterLink, TabModule, CurrencyPipe, NonprofitDatePipe],
  providers: [ScreenZones, PageService, SortService],
  templateUrl: './store-item-list.component.html',
  styleUrl: './store-item-list.component.css'
})
export class StoreItemListComponent {
  private readonly service = inject(StoreService);
  private readonly destroy = inject(DestroyRef);
  readonly route = channelSupportNavigation();
  readonly storeId = input.required<string>();
  readonly stores = input<readonly Storefront[]>([]);
  readonly items = input.required<readonly StoreItem[]>();
  readonly removeItem = output<StoreItem>();
  readonly drafts = signal<Draft[]>([]);
  readonly showDrafts = signal(inject(ActivatedRoute).snapshot.queryParamMap?.get('view') === 'drafts');
  readonly query = signal('');
  readonly filter = signal('All types');
  readonly fields = { text: 'name', value: 'name' };
  readonly options = ['All types', 'Inventory on Hand', 'Print on Demand'].map(name => ({ name }));
  readonly loading = signal(false);
  readonly failed = signal(false);
  readonly deleting = signal(false);
  readonly message = signal(inject(ActivatedRoute).snapshot.queryParamMap?.get('draftCleanup') === 'failed'
    ? 'Item published. Delete the remaining private draft from Drafts.' : '');
  readonly pages = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly compareDates = compareGridDates;
  private readonly reload = signal(0);
  private readonly sources = computed(() => this.storeId() ? [this.storeId()] :
    [...new Set(this.stores().map(s => s.storefront_id || s.store_id || s.id || '').filter(Boolean))]);
  readonly published = computed(() => this.items().map(item => publishedRow(item, this.storeId())));
  readonly headers = computed(() => [
    { text: 'Published (' + this.items().length + ')', iconCss: 'bi bi-shop' },
    { text: 'Drafts' + (this.loading() || this.failed() ? '' : ' (' + this.drafts().length + ')'), iconCss: 'bi bi-file-earmark-text' }
  ]);
  readonly rows = computed(() => {
    const term = this.query().trim().toLowerCase();
    return [...(this.showDrafts() ? this.drafts() : this.published())].filter(row =>
      (this.filter() === 'All types' || this.filter() === row.fulfillment) &&
      [row.name, row.description, row.price, row.fulfillment, row.item?.status].join(' ').toLowerCase().includes(term));
  });

  constructor() {
    effect(onCleanup => {
      const ids = this.sources();
      this.reload();
      this.failed.set(false);
      this.loading.set(true);
      this.drafts.set([]);
      const request = untracked(() => from(ids).pipe(
        mergeMap(id => this.service.listItemEditorDrafts(id).pipe(
          expand(page => page.cursor ? this.service.listItemEditorDrafts(id, page.cursor) : EMPTY),
          map(page => page.drafts.map(draft => draftRow(draft, id))),
          catchError(() => { this.failed.set(true); return of([] as Draft[]); })
        ), 3),
        toArray()
      ).subscribe(pages => {
        this.drafts.set(pages.flat().sort((a, b) => b.saved.getTime() - a.saved.getTime()));
        this.loading.set(false);
      }));
      onCleanup(() => request.unsubscribe());
    });
  }

  selectTab(drafts: boolean, userAction = false): void {
    // Syncfusion also selects the active tab when its count changes.
    if (userAction && drafts !== this.showDrafts()) this.message.set('');
    this.showDrafts.set(drafts);
  }

  retry(): void { this.reload.update(value => value + 1); }

  async removeDraft(row: Draft): Promise<void> {
    if (this.deleting() || !await confirmAction('Delete this private draft? Published items and stock will stay unchanged.')) return;
    if (this.destroy.destroyed || !this.sources().includes(row.store)) return;
    this.deleting.set(true);
    try {
      const result = await firstValueFrom(this.service.deleteItemEditorDraft(row.store, row.draftId)
        .pipe(takeUntilDestroyed(this.destroy)));
      if (result.status !== 'deleted') throw new Error();
      this.drafts.update(rows => rows.filter(x => x.store !== row.store || x.draftId !== row.draftId));
      this.message.set('Draft deleted.');
    } catch { this.message.set('Could not delete the draft. Please try again.'); }
    finally { this.deleting.set(false); }
  }
}
