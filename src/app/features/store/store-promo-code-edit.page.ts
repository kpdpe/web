import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import {
  PromoCodeWorkflow,
  savePromoCode,
  loadPromoCode,
} from '../../shared/promo-codes/promo-code-workflow';
import { stringValue } from '../../shared/forms/value-conversion';
import { errorMessage } from '../../core/api/api-error';
import { PromoCodeEditorComponent } from '../../shared/promo-codes/promo-code-editor.component';
import { createPromoCodeForm } from '../../shared/promo-codes/promo-code-form';
import { StoreNavigationComponent } from './store-navigation.component';
import { forkJoin } from 'rxjs';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { organizationTimeZone } from '../event/event-time-zone';
import { storeDateFromUtc, storeDateToUtc } from './store-date';
import { StoreGuideComponent } from './store-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import {
  arrayFromApi,
  objectFromApi,
  StoreItem,
  Storefront,
  StorePromoCode,
  StoreService,
} from './store.service';

@Component({
  selector: 'app-store-promo-code-edit-page',
  imports: [CampaignSupportBannerComponent,
    PromoCodeEditorComponent,
    StoreNavigationComponent,
    StoreGuideComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    NgClass,
    RouterLink,
  ],
  templateUrl: './store-promo-code-edit.page.html',
  styleUrl: './store-promo-code-edit.page.css',
})
export class StorePromoCodeEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly storeService = inject(StoreService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly storeItems = signal<
    readonly { storefront_item_id: string; name: string; category: string }[]
  >([]);
  private readonly profiles = inject(HomePageConfigurationService);
  private zone = '';
  private created = '';
  readonly ready = signal(false);
  readonly storeItemFields = { text: 'name', value: 'storefront_item_id' };
  promoCodeId = '';

  readonly promoCodeForm = createPromoCodeForm(this.fb, true, false, '', null);

  ngOnInit(): void {
    this.promoCodeId = stringValue(this.route.snapshot.paramMap.get('promo_code_id'));
    this.loadStoreItems();
  }

  private buildPromoRequest(): object | null {
    const organizationId = this.organizationId();
    const value = this.promoCodeForm.getRawValue();
    if (!this.zone) {
      this.setStatus(
        'error',
        'Configure the organization time zone before scheduling a promo code.',
      );
      return null;
    }
    if (value.end_date && value.start_date && value.end_date < value.start_date) {
      this.setStatus('error', 'End date must be on or after start date.');
      return null;
    }
    if (value.type_value == null || value.type_value <= 0 || (value.type === '% Discount' && value.type_value > 100)) {
      this.setStatus('error', 'Enter a positive discount, up to 100 for a percentage.');
      return null;
    }
    const options = value.applicableItems.map((id) =>
      this.storeItems().find((item) => item.storefront_item_id === id),
    );
    if (options.some((item) => !item)) {
      this.setStatus('error', 'A selected store or item is unavailable. Review the selection.');
      return null;
    }
    const groups = ['store', 'store_item']
      .map((category) => ({
        category,
        category_items: options
          .filter((item) => item?.category === category)
          .map((item) => ({
            category_id: item!.storefront_item_id,
            category_name: item!.name,
          })),
        code_attributes: {
          promo_code_category: category,
          percent_discount: value.type === '% Discount' ? value.type_value : 0,
          amount_discount: value.type === '$ Off' ? value.type_value : 0,
          count: 0,
          free_count: 0,
          count_limit: 0,
        },
      }))
      .filter((group) => group.category_items.length);
    let start: string | null;
    let end: string | null;
    try {
      start = storeDateToUtc(value.start_date, this.zone);
      end = storeDateToUtc(value.end_date, this.zone);
    } catch (error) {
      this.setStatus('error', errorMessage(error, 'Invalid promo dates.'));
      return null;
    }
    const request = {
      account_id: this.sessions.session()!.accountId,
      owner_account_id: organizationId,
      code_id: this.promoCodeId || undefined,
      promo_code: {
        promo_code_id: this.promoCodeId || '',
        organization_id: organizationId,
        code: value.promocode,
        description: value.description,
        promo_type: value.type,
        create_date: this.created || new Date().toISOString(),
        lastupdate: this.promoCodeId ? new Date().toISOString() : undefined,
        start_date: start,
        end_date: end,
        status_state: value.activate_code ? 'active' : 'inactive',
        category: groups.length === 1 ? groups[0].category : null,
        category_items: groups.length === 1 ? groups[0].category_items : [],
        code_attributes: groups.length === 1 ? groups[0].code_attributes : null,
        category_groups: groups.length > 1 ? groups : [],
      },
    };
    return request;
  }

  private readonly promoWorkflow: PromoCodeWorkflow = {
    category: 'store',
    form: this.promoCodeForm,
    saving: this.saving,
    ready: () => this.ready(),
    organizationId: () => this.organizationId(),
    promoCodeId: () => this.promoCodeId,
    service: this.storeService,
    status: (type, message) => this.setStatus(type, message),
    navigate: () => {
      void this.router.navigate(this.supportRoute(['/store/promocodes']));
    },
    buildRequest: () => this.buildPromoRequest(),
    applyStoreResponse: (response) => this.applyPromoResponse(response),
  };
  savePromoCode(): void {
    savePromoCode(this.promoWorkflow);
  }

  private loadStoreItems(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      return;
    }
    forkJoin({
      stores: this.storeService.getOrganizationStores(organizationId),
      items: this.storeService.getAllOrganizationStoreItems(organizationId),
      profile: this.profiles.getProfile(organizationId),
    }).subscribe({
      next: ({ stores, items, profile }) => {
        this.zone = organizationTimeZone(profile as Record<string, unknown>) || '';
        const storeOptions = arrayFromApi<Storefront>(stores, 'storefronts')
          .filter((store) => store.open)
          .map((store) => ({
            storefront_item_id: store.storefront_id!,
            name: store.name || '',
            category: 'store',
          }));
        const itemOptions = arrayFromApi<StoreItem>(items, 'storeitems', 'items').map((item) => ({
          storefront_item_id: item.storefront_item_id!,
          name: item.name || '',
          category: 'store_item',
        }));
        this.storeItems.set([...storeOptions, ...itemOptions]);
        if (!this.zone)
          this.setStatus(
            'error',
            'Configure the organization time zone before scheduling a promo code.',
          );
        if (this.promoCodeId) this.loadPromoCode();
        else this.ready.set(true);
      },
      error: (error) =>
        this.setStatus(
          'error',
          errorMessage(error, 'Unable to load stores, items or organization time zone.'),
        ),
    });
  }

  private applyPromoResponse(response: unknown): void {
    const promoCode = objectFromApi<StorePromoCode>(response, 'promoCode', 'promocode');
    if (!promoCode.promocode && !promoCode.code) {
      this.setStatus('error', 'Promo code details were not returned. Please return to the list.');
      return;
    }
    this.created = promoCode.create_date || '';
    this.ready.set(true);
    const groups = promoCode.category_groups || [];
    const categories = groups.length
      ? groups.flatMap((group) => group.category_items)
      : promoCode.category_items || [];
    const savedGroups = groups.length
      ? groups
      : [
          {
            category: promoCode.category || 'store_item',
            category_items: categories,
          },
        ];
    const options = [...this.storeItems()];
    for (const group of savedGroups) {
      for (const item of group.category_items) {
        if (!options.some((option) => option.storefront_item_id === item.category_id)) {
          options.push({
            storefront_item_id: item.category_id,
            name: item.category_name,
            category: group.category,
          });
        }
      }
    }
    this.storeItems.set(options);
    const attributes = groups.length ? groups[0].code_attributes : promoCode.code_attributes;
    this.promoCodeForm.patchValue({
      applicableItems: categories.map((item) => item.category_id),
      description: stringValue(promoCode.description),
      start_date: this.zone ? storeDateFromUtc(promoCode.start_date, this.zone) : null,
      end_date: this.zone ? storeDateFromUtc(promoCode.end_date, this.zone) : null,
      activate_code:
        promoCode.activate_code === true ||
        stringValue(promoCode.status_state).toLowerCase() === 'active',
      promocode: stringValue(promoCode.promocode ?? promoCode.code),
      type: stringValue(promoCode.type ?? promoCode.promo_type) || '% Discount',
      type_value: Number(
        promoCode.promo_type === '% Discount'
          ? attributes?.percent_discount
          : attributes?.amount_discount,
      ),
    });
    this.setStatus('info', '');
  }

  private loadPromoCode(): void {
    loadPromoCode(this.promoWorkflow);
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
