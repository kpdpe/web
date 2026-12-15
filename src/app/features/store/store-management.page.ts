import { StoreItemListComponent } from './store-item-list.component';
import { isSystemStoreAttribute } from './store.service';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { promoCodeRows } from '../../shared/promo-codes/promo-code-list';
import { loadRecords } from '../../shared/ui/load-records';
import { deleteRecord } from '../../shared/ui/delete-record';
import { searchGrid } from '../../shared/search/grid-search';
import { stringValue } from '../../shared/forms/value-conversion';
import { PromoCodeGridComponent } from '../../shared/promo-code-grid/promo-code-grid.component';
import { StoreNavigationComponent } from './store-navigation.component';
import { StoreGuideComponent } from './store-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';

import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

import { Location, NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import {
  arrayFromApi,
  StoreAttribute,
  Storefront,
  StoreItem,
  StoreOrder,
  StorePromoCode,
  StoreService,
} from './store.service';

type StoreTab = 'stores' | 'items' | 'inventory' | 'attributes' | 'promocodes' | 'orders';

interface StoreMenuItem {
  readonly id: StoreTab;
  readonly label: string;
  readonly icon: string;
  readonly route: readonly unknown[];
  readonly section: 'store' | 'merchandising' | 'activity';
}

@Component({
  selector: 'app-store-management-page',
  imports: [StoreItemListComponent, CampaignSupportBannerComponent,
    PromoCodeGridComponent,
    StoreNavigationComponent,
    StoreGuideComponent,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    ButtonModule,
    GridModule,
    NgClass,
    NumericTextBoxModule,
    RouterLink,
    TabSectionHeadingComponent,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './store-management.page.html',
  styleUrl: './store-management.page.css',
})
export class StoreManagementPage implements OnInit {
  readonly isSystemAttribute = isSystemStoreAttribute;
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly compareGridDates = compareGridDates;
  @ViewChild(StoreItemListComponent) private readonly itemList?: StoreItemListComponent;
  @ViewChild('grid') private readonly grid?: GridComponent;
  @ViewChild(PromoCodeGridComponent) private promoGrid?: PromoCodeGridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly storeService = inject(StoreService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly activeTab = signal<StoreTab>('stores');
  private readonly savedAction = this.router.getCurrentNavigation?.()?.extras.state?.['attributeSaved']
    ?? (inject(Location).getState() as { attributeSaved?: unknown } | null)?.attributeSaved;
  readonly saveSuccess = signal(
    this.savedAction === 'updated'
      ? 'Attribute updated successfully.'
      : this.savedAction === 'created'
        ? 'Attribute saved successfully.'
        : '',
  );
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly stores = signal<readonly Storefront[]>([]);
  readonly items = signal<readonly (StoreItem & { attributesText?: string })[]>([]);
  readonly attributes = signal<readonly StoreAttribute[]>([]);
  readonly orders = signal<readonly StoreOrder[]>([]);
  readonly promoCodes = signal<readonly StorePromoCode[]>([]);
  readonly selectedInventoryItem = signal<(StoreItem & { attributesText?: string }) | null>(null);
  readonly inventoryRows = signal<readonly Record<string, unknown>[]>([]);
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly inventoryLoading = signal(false);
  readonly inventoryLoaded = signal(false);
  readonly inventorySaving = signal(false);
  readonly scopedStoreId = this.route.snapshot.paramMap.get('storeid') || '';

  readonly storeMenuSections = [
    { id: 'store', label: 'Store' },
    { id: 'merchandising', label: 'Merchandising' },
    { id: 'activity', label: 'Activity' },
  ] as const;
  readonly storeMenu: readonly StoreMenuItem[] = [
    {
      id: 'stores',
      label: 'Stores',
      icon: PLATFORM_ICONS.stores,
      route: ['/store'],
      section: 'store',
    },
    {
      id: 'attributes',
      label: 'Item Attributes',
      icon: PLATFORM_ICONS.itemAttributes,
      route: ['/store/attributes'],
      section: 'merchandising',
    },
    {
      id: 'promocodes',
      label: 'Promo Codes',
      icon: PLATFORM_ICONS.promoCodes,
      route: ['/store/promocodes'],
      section: 'merchandising',
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: PLATFORM_ICONS.orders,
      route: ['/store/orders'],
      section: 'activity',
    },
  ];

  storeItemsForSection(section: StoreMenuItem['section']): readonly StoreMenuItem[] {
    return this.storeMenu.filter((item) => item.section === section);
  }

  ngOnInit(): void {
    this.activeTab.set(this.tabFromRoute());
    this.loadStores();
    if (this.activeTab() !== 'stores') {
      this.loadActiveTab();
    }
  }

  search(event: Event): void {
    if (this.activeTab() === 'items' && this.itemList) {
      this.itemList.query.set(event.target instanceof HTMLInputElement ? event.target.value : '');
      return;
    }
    searchGrid(event, this.activeTab() === 'promocodes' ? this.promoGrid : this.grid);
  }

  goToTab(item: StoreMenuItem): void {
    void this.router.navigate(this.supportRoute(item.route as unknown[]));
  }

  activeLabel(): string {
    if (this.activeTab() === 'inventory') return 'Inventory';
    if (this.activeTab() === 'items') return 'Store Items';
    return this.storeMenu.find((item) => item.id === this.activeTab())?.label ?? 'Store';
  }

  addStoreItem(): void {
    const storeId = this.route.snapshot.paramMap.get('storeid') || '';
    if (!storeId) {
      this.setStatus('error', 'Open a store before adding store items.');
      return;
    }
    void this.router.navigate(this.supportRoute(['/store', storeId, 'item', 'add']));
  }

  async deleteStore(store: Storefront): Promise<void> {
    const id = this.storeId(store);
    if (!id) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this store?',
      request: () => this.storeService.deleteOrganizationStore(id),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadStores(),
      success: 'Store deleted successfully.',
      failure: 'Unable to delete store.',
      current: () => session === this.sessions.session(),
    });
  }

  async deleteStoreItem(item: StoreItem): Promise<void> {
    const storeId = this.itemStoreId(item);
    const itemId = this.itemId(item);
    if (!storeId || !itemId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this store item?',
      request: () => this.storeService.deleteOrganizationStoreItem(storeId, itemId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadItems(),
      success: 'Store item deleted successfully.',
      failure: 'Unable to delete store item.',
      current: () => session === this.sessions.session(),
    });
  }

  async deleteAttribute(attribute: StoreAttribute): Promise<void> {
    if (isSystemStoreAttribute(attribute)) return;
    const organizationId = this.organizationId();
    const attributeId = this.attributeId(attribute);
    if (!organizationId || !attributeId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this store attribute?',
      request: () =>
        this.storeService.deleteOrganizationStoreAttribute(organizationId, attributeId),
      status: (type, message) => {
        if (type === 'success') this.saveSuccess.set('');
        this.setStatus(type, message);
      },
      reload: () => this.loadAttributes(true),
      success: 'Store attribute deleted successfully.',
      failure: 'Unable to delete store attribute.',
      current: () => session === this.sessions.session(),
    });
  }

  async deletePromoCode(promoCode: StorePromoCode): Promise<void> {
    const organizationId = this.organizationId();
    const promoCodeId = this.promoCodeId(promoCode);
    if (!organizationId || !promoCodeId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this promo code?',
      request: () => this.storeService.deleteOrganizationPromoCode(organizationId, promoCodeId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadPromoCodes(true),
      success: 'Promo code deleted successfully.',
      failure: 'Unable to delete promo code.',
      current: () => session === this.sessions.session(),
    });
  }

  openInventory(item: StoreItem & { attributesText?: string }): void {
    const organizationId = this.organizationId();
    const itemId = this.itemId(item);
    if (!organizationId || !itemId) {
      this.setStatus('error', 'Store item id is missing.');
      return;
    }
    this.selectedInventoryItem.set(item);
    this.inventoryRows.set([]);
    this.inventoryLoaded.set(false);
    this.inventoryLoading.set(true);
    this.setStatus('info', 'Loading inventory...');
    this.storeService
      .getOrganizationStoresItemInventoryData(organizationId, itemId)
      .pipe(finalize(() => this.inventoryLoading.set(false)))
      .subscribe({
        next: (response) => {
          this.inventoryRows.set(
            arrayFromApi<Record<string, unknown>>(
              response,
              'inventory_field_items',
              'storeItemInventoryDataList',
              'inventory',
              'items',
            ),
          );
          this.inventoryLoaded.set(true);
          this.setStatus('info', this.inventoryRows().length ? '' : 'No inventory rows to display.');
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to load inventory.')),
      });
  }

  closeInventory(): void {
    this.selectedInventoryItem.set(null);
    this.inventoryRows.set([]);
    this.inventoryLoaded.set(false);
  }

  setInventoryNumber(
    row: Record<string, unknown>,
    field: 'threshold' | 'number_on_hand',
    event: { value?: number | string },
  ): void {
    const value = Number(event.value ?? 0);
    if (!Number.isFinite(value)) return;

    const rows = this.inventoryRows();
    const rowIndex = rows.indexOf(row);
    const rowKeyValues = row['key_values'];
    const matchingRowIndex =
      rowIndex >= 0
        ? rowIndex
        : Array.isArray(rowKeyValues)
          ? rows.findIndex(
              (inventoryRow) =>
                JSON.stringify(inventoryRow['key_values']) === JSON.stringify(rowKeyValues),
            )
          : rows.length === 1
            ? 0
            : -1;
    if (matchingRowIndex < 0) {
      this.setStatus('error', 'Unable to identify the inventory row. Reopen the item and try again.');
      return;
    }

    this.inventoryRows.set(
      rows.map((inventoryRow, index) =>
        index === matchingRowIndex ? { ...inventoryRow, [field]: value } : inventoryRow,
      ),
    );
  }

  saveInventory(): void {
    if (this.inventorySaving()) return;
    if (this.inventoryLoading() || !this.inventoryLoaded()) {
      this.setStatus('error', 'Wait for inventory to finish loading before saving.');
      return;
    }
    if (
      this.inventoryRows().some((row) =>
        ['threshold', 'number_on_hand'].some(
          (key) => !Number.isInteger(Number(row[key])) || Number(row[key]) < 0,
        ),
      )
    ) {
      this.setStatus('error', 'Inventory quantities and thresholds must be nonnegative whole numbers.');
      return;
    }
    const organizationId = this.organizationId();
    const item = this.selectedInventoryItem();
    const itemId = item ? this.itemId(item) : '';
    if (!organizationId || !itemId) {
      this.setStatus('error', 'Store item id is missing.');
      return;
    }
    this.inventorySaving.set(true);
    const session = this.sessions.session();
    this.storeService
      .updateOrganizationStoresItemInventoryData(organizationId, itemId, {
        account_id: organizationId,
        ...(session?.accountType.toLowerCase() === 'staff'
          ? { owner_account_id: organizationId }
          : {}),
        storefront_item_id: itemId,
        inventory_field_items: this.inventoryRows().map((row) => ({
          ...row,
          threshold: Number(row['threshold']),
          number_on_hand: Number(row['number_on_hand']),
        })),
      })
      .pipe(finalize(() => this.inventorySaving.set(false)))
      .subscribe({
        next: () => {
          this.closeInventory();
          this.loadItems();
          this.setStatus('success', 'Inventory updated successfully.');
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to update inventory.')),
      });
  }

  showStorePageLink(): boolean {
    return this.stores().some((store) => store.open === true);
  }

  organizationStoreUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/shop?organizationid=${encodeURIComponent(this.organizationId())}`;
  }

  storeId(store: Storefront | StoreItem): string {
    return stringValue(store.storefront_id ?? store.store_id ?? store.id);
  }

  itemStoreId(item: StoreItem): string {
    return stringValue(
      this.route.snapshot.paramMap.get('storeid') ?? item.storefront_id ?? item.store_id ?? '',
    );
  }

  itemId(item: StoreItem): string {
    return stringValue(item.storefront_item_id ?? item.store_item_id ?? item.id);
  }

  attributeId(attribute: StoreAttribute): string {
    return stringValue(
      attribute.storefront_item_attribute_id ?? attribute.attribute_id ?? attribute.id,
    );
  }

  orderId(order: StoreOrder): string {
    return stringValue(order.storefront_order_id ?? order.order_id ?? order.id);
  }

  promoCodeId(promoCode: StorePromoCode): string {
    return stringValue(promoCode.promo_code_id ?? promoCode.id);
  }

  isPromoActive(promoCode: StorePromoCode): boolean {
    return (
      promoCode.activate_code === true ||
      stringValue(promoCode.status_state).toLowerCase() === 'active'
    );
  }

  inventoryAttributes(row: Record<string, unknown>): string {
    const keyValues = row['key_values'];
    if (Array.isArray(keyValues)) {
      return keyValues
        .map((entry) => {
          if (typeof entry === 'object' && entry !== null) {
            const record = entry as Record<string, unknown>;
            return stringValue(record['value'] ?? record['name'] ?? record['label']);
          }
          return stringValue(entry);
        })
        .filter(Boolean)
        .join(', ');
    }
    return stringValue(row['attributes'] ?? row['attribute'] ?? row['name']);
  }

  private tabFromRoute(): StoreTab {
    const configured = this.route.snapshot.data['storeTab'];
    if (
      configured === 'items' ||
      configured === 'inventory' ||
      configured === 'attributes' ||
      configured === 'promocodes' ||
      configured === 'orders'
    ) {
      return configured;
    }
    return 'stores';
  }

  private loadActiveTab(): void {
    if (this.activeTab() === 'items' || this.activeTab() === 'inventory') {
      this.loadItems();
      return;
    }
    if (this.activeTab() === 'attributes') {
      this.loadAttributes();
      return;
    }
    if (this.activeTab() === 'orders') {
      this.loadOrders();
    }
    if (this.activeTab() === 'promocodes') {
      this.loadPromoCodes();
    }
  }

  private loadStores(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    if (this.activeTab() === 'stores') this.setStatus('info', 'Loading stores...');
    loadRecords({
      request: () => this.storeService.getOrganizationStores(organizationId),
      rows: this.stores,
      map: (response) => arrayFromApi<Storefront>(response, 'stores', 'storeList', 'storefronts'),
      status: (type, message) => {
        if (this.activeTab() === 'stores') this.setStatus(type, message);
      },
      message: () =>
        this.stores().length || this.activeTab() !== 'stores' ? '' : 'No records to display',
      failure: 'Unable to load stores.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadItems(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    this.setStatus('info', 'Loading store items...');
    loadRecords({
      request: () =>
        this.route.snapshot.paramMap.get('storeid')
          ? this.storeService.getOrganizationStoreItems(
              organizationId,
              this.route.snapshot.paramMap.get('storeid')!,
            )
          : this.storeService.getAllOrganizationStoreItems(organizationId),
      rows: this.items,
      map: (response) =>
        arrayFromApi<StoreItem>(response, 'storeItemList', 'storeitems', 'items')
          .filter((item) => this.activeTab() !== 'inventory' || item.manage_inventory)
          .map((item) => ({
            ...item,
            attributesText: attributesText(item),
            totalInHand: Number(
              item.inventory_field_items?.reduce(
                (total, row) => total + Number(row.number_on_hand || 0),
                0,
              ) ??
                item.totalInHand ??
                item.total_in_hand ??
                0,
            ),
          })),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.activeTab() === 'items' || this.items().length ? '' : 'No records to display'),
      failure: 'Unable to load store items.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadAttributes(preserveStatus = false): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    if (!preserveStatus) this.setStatus('info', 'Loading attributes...');
    loadRecords({
      request: () => this.storeService.getOrganizationStoreAttributes(organizationId),
      rows: this.attributes,
      map: (response) =>
        arrayFromApi<StoreAttribute>(
          response,
          'storeItemAttributesList',
          'attributes',
          'storeitemattributes',
        ),
      status: (type, message) => this.setStatus(type, message),
      message: preserveStatus ? undefined : () => (this.attributes().length ? '' : 'No records to display'),
      failure: 'Unable to load store attributes.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadOrders(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    this.setStatus('info', 'Loading store orders...');
    loadRecords({
      request: () => this.storeService.getOrganizationStoreOrders(organizationId),
      rows: this.orders,
      map: (response) =>
        arrayFromApi<StoreOrder>(response, 'storeOrderList', 'orders', 'storeorders'),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.orders().length ? '' : 'No records to display'),
      failure: 'Unable to load store orders.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadPromoCodes(preserveStatus = false): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    if (!preserveStatus) this.setStatus('info', 'Loading promo codes...');
    loadRecords({
      request: () => this.storeService.getOrganizationPromoCodes(organizationId),
      rows: this.promoCodes,
      map: (response) => promoCodeRows<StorePromoCode>(response, 'store'),
      status: (type, message) => this.setStatus(type, message),
      message: preserveStatus ? undefined : () => (this.promoCodes().length ? '' : 'No records to display'),
      failure: 'Unable to load promo codes.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

function attributesText(item: StoreItem): string {
  const attributes = item.attributes ?? item.storefront_item_attributes;
  if (Array.isArray(attributes)) {
    return attributes
      .map((attribute) => {
        if (typeof attribute === 'object' && attribute !== null) {
          const record = attribute as Record<string, unknown>;
          return stringValue(record['name'] ?? record['label']);
        }
        return stringValue(attribute);
      })
      .filter(Boolean)
      .join(', ');
  }
  return stringValue(attributes);
}

function errorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null) {
    const record = error as Record<string, unknown>;
    const nested = record['error'];
    if (typeof nested === 'object' && nested !== null) {
      const nestedRecord = nested as Record<string, unknown>;
      const message = nestedRecord['message'] ?? nestedRecord['error'];
      if (message) {
        return stringValue(message);
      }
    }
    if (record['message']) {
      return stringValue(record['message']);
    }
  }
  return fallback;
}
