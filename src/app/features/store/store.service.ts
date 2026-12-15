import { PodProduct, PodArtwork, PodPublication, PodPublishRequest, PodDiscovery, PodPreview, PodQuote, podProduct, podPublication } from './store-pod-publishing';
import { PrintOnDemandProduct, PrintOnDemandFulfillment, PrintOnDemandOptions } from './store-print-on-demand';
import { registrationFieldsFromResponse } from '../../shared/registration-additional-info/registration-field-request';
import {
  registrationFieldChange,
  registrationFieldRequest,
} from '../../shared/registration-additional-info/registration-field-request';
import * as promoCodeApi from '../../shared/promo-codes/promo-code-api';
export { arrayFromApi } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface Storefront {
  readonly require_additional_info?: boolean;
  readonly data_fields?: readonly unknown[];
  readonly storefront_id?: string;
  readonly store_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly storeName?: string;
  readonly description?: string;
  readonly campaign?: string;
  readonly campaign_id?: string;
  readonly image?: string;
  readonly image_url?: string;
  readonly image_uri?: string;
  readonly qrcode_id?: string;
  readonly qrcode_url?: string;
  readonly open?: boolean;
  readonly status?: string;
}

export interface StoreDraftSummary {
  draft_id: string;
  item_id: string;
  name: string;
  price: number | null;
  pod: boolean;
  saved_at: string;
}

export interface StoreEditorDraft {
  fulfillmentListings?: { inventory?: StoreListingDraft; pod?: StoreListingDraft };
  version: number;
  itemId: string;
  form: { name: string; description: string; price: number; image_url: string; has_attributes: boolean; manage_inventory: boolean; required_shipping_address: boolean };
  attributes: readonly StoreAttribute[];
  inventory: Record<string, number>;
  podEnabled: boolean;
  localFulfillmentSettings?: { has_attributes: boolean; manage_inventory: boolean; required_shipping_address: boolean };
  pod: { templateId: string; variantId: string; variantIds?: string[]; artwork: string; state?: string; postalCode?: string } | null;
  uploadedImage: string;
  uploadedImageType?: string;
  deletedImage: boolean;
  generatedImageUri: string;
}

export interface StoreListingDraft {
  name: string;
  description: string;
  price: number;
  image_url: string;
  previewUrl: string;
  uploadedImage: string;
  uploadedImageType: string;
  deletedImage: boolean;
  generatedImageUri: string;
  manualImage: boolean;
  dirtyFields: string[];
}

export interface StoreItem {
  readonly print_on_demand?: PrintOnDemandProduct | null;
  readonly inventory_field_items?: readonly { number_on_hand?: number }[];
  readonly storefront_item_id?: string;
  readonly store_item_id?: string;
  readonly id?: string;
  readonly storefront_id?: string;
  readonly store_id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly price?: number;
  readonly amount?: number;
  readonly image?: string;
  readonly image_url?: string;
  readonly image_uri?: string;
  readonly has_attributes?: boolean;
  readonly manage_inventory?: boolean;
  readonly required_shipping_address?: boolean;
  readonly require_shipping_address?: boolean;
  readonly attributes?: unknown;
  readonly storefront_item_attributes?: unknown;
  readonly totalInHand?: number;
  readonly total_in_hand?: number;
  readonly status?: string;
}

export function isSystemStoreAttribute(attribute: StoreAttribute): boolean {
  return attribute.default === true ||
    attribute.account_id?.trim() === '00000000-0000-0000-0000-000000000000';
}

export interface StoreAttribute {
  readonly account_id?: string;
  readonly default?: boolean;
  readonly storefront_item_attribute_id?: string;
  readonly attribute_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly attribute_fields?: readonly StoreAttributeField[];
  readonly fields?: readonly StoreAttributeField[];
}

export interface StoreAttributeField {
  readonly storefront_item_attribute_field_id?: string;
  readonly id?: string;
  readonly label?: string;
  readonly name?: string;
  readonly description?: string;
  readonly available?: boolean;
  readonly number_on_hand?: number;
  readonly amount?: number;
}

export interface StoreOrder {
  readonly print_on_demand_fulfillments?: readonly PrintOnDemandFulfillment[];
  readonly storefront_order_number?: string;
  readonly tracking_number?: string;
  readonly name_address?: {
    name?: string;
    phone?: string;
    address?: { street_1?: string; street_2?: string; city?: string; state?: string; province?: string; locality?: string; country_code?: string; country_name?: string; postal_code?: string };
  };
  readonly order_items?: readonly {
    print_on_demand?: PrintOnDemandProduct | null;
    name: string;
    quantity: number;
    price: number;
    amount: number;
    attribute_fields?: readonly { key: string; value: string }[];
  }[];
  readonly applied_promo_codes?: readonly {
    promo_code: string;
    discount_amount: number;
  }[];
  readonly storefront_order_id?: string;
  readonly order_id?: string;
  readonly id?: string;
  readonly order_date?: string;
  readonly order_date_str?: string;
  readonly status_state?: string;
  readonly status?: string;
  readonly email?: string;
  readonly payer_name?: string;
  readonly name?: string;
  readonly notes?: string;
  readonly amount?: number;
  readonly total_amount?: number;
}

export interface StorePromoCode {
  readonly create_date?: string;
  readonly category?: string | null;
  readonly category_items?: readonly {
    category_id: string;
    category_name: string;
  }[];
  readonly code_attributes?: {
    percent_discount?: number;
    amount_discount?: number;
  } | null;
  readonly category_groups?: readonly {
    category: string;
    category_items: readonly { category_id: string; category_name: string }[];
    code_attributes?: { percent_discount?: number; amount_discount?: number };
  }[];
  readonly promo_code_id?: string;
  readonly id?: string;
  readonly code?: string;
  readonly promocode?: string;
  readonly promo_type?: string;
  readonly type?: string;
  readonly type_value?: number;
  readonly description?: string;
  readonly events?: string;
  readonly applicableItems?: unknown;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly status_state?: string;
  readonly activate_code?: boolean;
}

@Injectable({ providedIn: 'root' })
export class StoreService {
  constructor(private readonly api: ApiClientService) {}

  // These channels expose data requests through their existing detail/update APIs.
  getRegistrationFields(organizationId: string, moduleId: string): Observable<unknown> {
    return this.getOrganizationStoreDetails(organizationId, moduleId).pipe(
      map((response) => registrationFieldsFromResponse(response, 'store', 'event', 'storefront')),
    );
  }

  saveRegistrationField(
    organizationId: string,
    moduleId: string,
    body: Record<string, unknown>,
  ): Observable<unknown> {
    return this.changeRegistrationFields(
      organizationId,
      moduleId,
      registrationFieldChange('create', body['datafield']),
    );
  }

  updateRegistrationFields(
    organizationId: string,
    moduleId: string,
    body: Record<string, unknown>,
  ): Observable<unknown> {
    return this.changeRegistrationFields(
      organizationId,
      moduleId,
      registrationFieldChange('update', body['datafields']),
    );
  }

  deleteRegistrationField(
    organizationId: string,
    moduleId: string,
    fieldId: string,
  ): Observable<unknown> {
    return this.changeRegistrationFields(
      organizationId,
      moduleId,
      registrationFieldChange('delete', fieldId),
    );
  }

  private changeRegistrationFields(
    organizationId: string,
    moduleId: string,
    change: object,
  ): Observable<unknown> {
    const request = registrationFieldRequest(organizationId, moduleId, 'storefront_id', change);
    return this.updateOrganizationStore(moduleId, request);
  }

  getOrganizationStores(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/stores`)
      .pipe(map(assertStoreResponse));
  }

  saveOrganizationStore(request: object): Observable<unknown> {
    return this.api.post<unknown, object>('/store', request).pipe(map(assertStoreResponse));
  }

  updateOrganizationStore(storeId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/store/${storeId}`, request)
      .pipe(map(assertStoreResponse));
  }

  getOrganizationStoreDetails(organizationId: string, storeId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/stores/${storeId}`)
      .pipe(map(assertStoreResponse));
  }

  deleteOrganizationStore(storeId: string): Observable<unknown> {
    return this.api.delete<unknown>(`/store/${storeId}`).pipe(map(assertStoreResponse));
  }

  getOrganizationStoreItems(organizationId: string, storeId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/storeitems/store/${storeId}`)
      .pipe(map(assertStoreResponse));
  }

  getAllOrganizationStoreItems(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/storeitems`)
      .pipe(map(assertStoreResponse));
  }

  getOrganizationStoreItemDetails(
    organizationId: string,
    storeItemId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/storeitems/${storeItemId}`)
      .pipe(map(assertStoreResponse));
  }

  getPrintOnDemandOptions(organizationId: string, itemId: string, countryCode: string): Observable<PrintOnDemandOptions> {
    const country = countryCode.trim().toUpperCase();
    const route = '/organization/' + encodeURIComponent(organizationId) + '/storeitems/' + encodeURIComponent(itemId) +
      '/print-on-demand-options?country_code=' + encodeURIComponent(country);
    return this.api.get<unknown>(route).pipe(
      map(assertStoreResponse),
      map(response => {
        const result = objectFromApi<PrintOnDemandOptions>(response);
        if (result.storefront_item_id !== itemId || result.country_code !== country || !Array.isArray(result.options) ||
            typeof result.print_on_demand !== 'boolean' ||
            (result.selected_provider !== null && typeof result.selected_provider !== 'string') ||
            result.options.some(option => !option || typeof option.provider !== 'string' || option.country_code !== country)) {
          throw new Error('The service returned an invalid availability response. Please retry.');
        }
        return result as PrintOnDemandOptions;
      }),
    );
  }

  getPodCatalog(): Observable<PodProduct[]> {
    return this.getPodDiscovery().pipe(map(response => response.products));
  }

  getPodDiscovery(query: Record<string, string | number> = {}): Observable<PodDiscovery> {
    const parameters = new URLSearchParams(Object.entries(query).map(([key, value]) => [key, String(value)]));
    return this.api.get<PodDiscovery>(`/store/print-on-demand/catalog${parameters.size ? '?' + parameters.toString() : ''}`).pipe(map(response => {
      if (!Array.isArray(response?.products)) throw new Error('The merchandise catalog is unavailable.');
      return { products: response.products.map(podProduct), categories: response.categories ?? [], stale: response.stale === true,
        total: response.total, has_more: response.has_more };
    }));
  }

  createPodPreview(body: object): Observable<PodPreview> {
    return this.api.post<PodPreview, object>('/store/print-on-demand/previews', body);
  }

  getPodPreview(id: string): Observable<PodPreview> {
    return this.api.get<PodPreview>(`/store/print-on-demand/previews/${encodeURIComponent(id)}`);
  }

  getPodQuote(body: object): Observable<PodQuote> {
    return this.api.post<PodQuote, object>('/store/print-on-demand/pricing', body);
  }

  getPodProduct(templateId: string): Observable<PodProduct> {
    return this.api.get<unknown>(`/store/print-on-demand/catalog/${encodeURIComponent(templateId)}`).pipe(map(response => {
      const product = podProduct(response);
      if (product.template_id !== templateId) throw new Error('The selected product changed. Please retry.');
      return product;
    }));
  }

  uploadPodArtwork(content: string): Observable<PodArtwork> {
    return this.api.post<PodArtwork, object>('/store/print-on-demand/artwork', { content_base64: content }).pipe(map(artwork => {
      if (!artwork || !/^[a-f0-9]{64}$/.test(artwork.artwork_id) || artwork.width <= 0 || artwork.height <= 0) {
        throw new Error('Artwork upload could not be confirmed.');
      }
      return artwork;
    }));
  }

  listItemEditorDrafts(storeId: string, cursor?: string) {
    return this.api.post<{drafts: StoreDraftSummary[]; cursor?: string}, object>(
      `/store/${encodeURIComponent(storeId)}/print-on-demand-drafts`, { action: 'list_editor_drafts', cursor });
  }

  deleteItemEditorDraft(storeId: string, draftId: string) {
    return this.api.post<{status: string}, object>(
      `/store/${encodeURIComponent(storeId)}/print-on-demand-drafts`, { action: 'delete_editor_draft', draft_id: draftId });
  }

  saveItemEditorDraft(storeId: string, draftId: string, state: unknown) {
    return this.api.post(`/store/${encodeURIComponent(storeId)}/print-on-demand-drafts`, { action: 'save_editor_draft', draft_id: draftId, state });
  }

  getItemEditorDraft(storeId: string, draftId: string) {
    return this.api.post<{ state: StoreEditorDraft }, object>(`/store/${encodeURIComponent(storeId)}/print-on-demand-drafts`, { action: 'read_editor_draft', draft_id: draftId });
  }

  createPodDraft(storeId: string, request: object): Observable<PodPublication> {
    return this.api.post<unknown, object>(`/store/${encodeURIComponent(storeId)}/print-on-demand-drafts`, request)
      .pipe(map(response => podPublication(response)));
  }

  publishPodItem(itemId: string, request: PodPublishRequest | Record<string, never>): Observable<PodPublication> {
    return this.api.post<unknown, object>(`/store/items/${encodeURIComponent(itemId)}/print-on-demand-publication`, request)
      .pipe(map(response => podPublication(response, itemId)));
  }

  getPodPublication(itemId: string): Observable<PodPublication> {
    return this.api.get<unknown>(`/store/items/${encodeURIComponent(itemId)}/print-on-demand-publication`)
      .pipe(map(response => podPublication(response, itemId)));
  }

  saveOrganizationStoreItem(storeId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/store/${storeId}/items`, request)
      .pipe(map(assertStoreResponse));
  }

  updateOrganizationStoreItem(storeId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/store/${storeId}/items`, request)
      .pipe(map(assertStoreResponse));
  }

  deleteOrganizationStoreItem(storeId: string, storeItemId: string): Observable<unknown> {
    return this.api
      .delete<unknown>(`/store/${storeId}/items/${storeItemId}`)
      .pipe(map(assertStoreResponse));
  }

  importOrganizationStoreItems(storeId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/store/${storeId}/items/import`, request)
      .pipe(map(assertStoreResponse));
  }

  getOrganizationStoreAttributes(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/storeitemattributes`)
      .pipe(map(assertStoreResponse));
  }

  getOrganizationStoreAttributeDetails(
    organizationId: string,
    attributeId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/storeitemattributes/${attributeId}`)
      .pipe(map(assertStoreResponse));
  }

  saveOrganizationStoreAttribute(organizationId: string, request: object): Observable<unknown> {
    return this.api
      .post<unknown, object>(`/organization/${organizationId}/storeitemattributes`, request)
      .pipe(map(assertStoreResponse));
  }

  updateOrganizationStoreAttribute(
    organizationId: string,
    attributeId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/storeitemattributes/${attributeId}`,
        request,
      )
      .pipe(map(assertStoreResponse));
  }

  deleteOrganizationStoreAttribute(
    organizationId: string,
    attributeId: string,
  ): Observable<unknown> {
    return this.api
      .delete<unknown>(`/organization/${organizationId}/storeitemattributes/${attributeId}`)
      .pipe(map(assertStoreResponse));
  }

  getOrganizationStoreOrders(organizationId: string): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/storeorders`)
      .pipe(map(assertStoreResponse));
  }

  getStoreOrderDetails(orderId: string): Observable<unknown> {
    return this.api.get<unknown>(`/store/order/${orderId}`).pipe(map(assertStoreResponse));
  }

  updateStoreOrderDetails(orderId: string, request: object): Observable<unknown> {
    return this.api
      .put<unknown, object>(`/store/order/${orderId}`, request)
      .pipe(map(assertStoreResponse));
  }

  getOrganizationStoresItemInventoryData(
    organizationId: string,
    storeItemId: string,
  ): Observable<unknown> {
    return this.api
      .get<unknown>(`/organization/${organizationId}/storeitems/${storeItemId}/inventory`)
      .pipe(map(assertStoreResponse));
  }

  updateOrganizationStoresItemInventoryData(
    organizationId: string,
    storeItemId: string,
    request: object,
  ): Observable<unknown> {
    return this.api
      .put<unknown, object>(
        `/organization/${organizationId}/storeitems/${storeItemId}/inventory`,
        request,
      )
      .pipe(map(assertStoreResponse));
  }

  getOrganizationPromoCodes(organizationId: string): Observable<unknown> {
    return promoCodeApi.getOrganizationPromoCodes(this.api, organizationId, assertStoreResponse);
  }

  getOrganizationPromoCodeDetails(
    organizationId: string,
    promoCodeId: string,
  ): Observable<unknown> {
    return promoCodeApi.getOrganizationPromoCodeDetails(
      this.api,
      organizationId,
      promoCodeId,
      assertStoreResponse,
    );
  }

  saveOrganizationPromoCode(organizationId: string, request: object): Observable<unknown> {
    return promoCodeApi.saveOrganizationPromoCode(
      this.api,
      organizationId,
      request,
      assertStoreResponse,
    );
  }

  updateOrganizationPromoCode(
    organizationId: string,
    promoCodeId: string,
    request: object,
  ): Observable<unknown> {
    return promoCodeApi.updateOrganizationPromoCode(
      this.api,
      organizationId,
      promoCodeId,
      request,
      assertStoreResponse,
    );
  }

  deleteOrganizationPromoCode(organizationId: string, promoCodeId: string): Observable<unknown> {
    return promoCodeApi.deleteOrganizationPromoCode(
      this.api,
      organizationId,
      promoCodeId,
      assertStoreResponse,
    );
  }
}

export function objectFromApi<T extends object>(response: unknown, ...keys: string[]): Partial<T> {
  if (typeof response !== 'object' || response === null || Array.isArray(response)) {
    return {};
  }
  const record = response as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      return value as Partial<T>;
    }
  }
  const data = record['data'];
  if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
    return objectFromApi<T>(data, ...keys);
  }
  return record as Partial<T>;
}

/** Web returns business failures in successful HTTP responses. */
export function assertStoreResponse(response: unknown): unknown {
  if (!response || typeof response !== 'object') return response;
  const result = response as Record<string, unknown>;
  const message = String(
    result['message'] ?? result['Message'] ?? 'Unable to complete the Store operation.',
  );
  if (result['errorType'] === 'Exception') {
    let details = String(result['errorMessage'] ?? message);
    try {
      details = JSON.parse(details).Message || details;
    } catch {
      /* Plain-text backend error. */
    }
    throw new Error(details);
  }
  if (
    result['status'] === false ||
    result['success'] === false ||
    Number(result['Status']) >= 400 ||
    /duplicate/i.test(message)
  ) {
    throw new Error(message);
  }
  return response;
}
