export interface PodProductionCost {
  amount: number;
  currency: string;
  retrieved_at: string;
  estimated: boolean;
}

export interface PodVariant {
  available?: boolean;
  availability?: string;
  production_cost?: PodProductionCost | null;
  variant_id: string;
  name: string;
  size: string;
  color: string;
}

export interface PodProduct {
  category_id?: string;
  description?: string;
  template_id: string;
  name: string;
  image_url: string;
  availability: 'available' | 'requires_details' | 'unsupported';
  unavailable_reason: string;
  placement: string;
  minimum_width: number;
  minimum_height: number;
  variants: PodVariant[];
}

export interface PodItemDetails {
  name: string;
  description: string;
  price: number;
  image_url: string;
}

export interface PodPublication {
  item?: PodItemDetails;
  storefront_item_id: string;
  status: 'draft' | 'not_started' | 'pending' | 'processing' | 'published' | 'needs_reconciliation';
}

export interface PodArtwork {
  artwork_id: string;
  width: number;
  height: number;
}

export interface PodPublishRequest {
  template_id: string;
  variant_id: string;
  artwork_id: string;
  variant_ids?: string[];
  preview_id?: string;
  image_index?: number;
  quote_id?: string;
  country_code?: string;
  state_code?: string;
  postal_code?: string;
}

export interface PodCategory {
  category_id: string; parent_id: string; name: string; description: string; image_url: string;
  featured: boolean; enabled: boolean; display_order: number; product_count: number;
  direct_product_count?: number;
  search_keywords?: string[];
}
export interface PodDiscovery { products: PodProduct[]; categories: PodCategory[]; stale: boolean; total?: number; has_more?: boolean; }
export interface PodPreview { preview_id: string; status: string; images: string[]; poll_after_seconds: number; }
export interface PodQuote {
  quote_id: string; currency: string; selling_price: number; platform_fee: number; processing_fee: number;
  payer_cover_available: boolean; expires_at: string;
  variants: { variant_id: string; fulfillment_cost: number; shipping_cost: number; estimated_proceeds: number }[];
}

export function podProduct(value: unknown): PodProduct {
  const product = value as PodProduct;
  if (!product || typeof product.template_id !== 'string' || !product.template_id ||
      typeof product.name !== 'string' || !product.name ||
      !['available', 'requires_details', 'unsupported'].includes(product.availability) ||
      !Array.isArray(product.variants) || product.variants.some(variant =>
        !variant || typeof variant.variant_id !== 'string' || !variant.variant_id || typeof variant.name !== 'string')) {
    throw new Error('The product catalog returned incomplete information. Please retry.');
  }
  return product;
}

export function podPublication(value: unknown, itemId?: string): PodPublication {
  const publication = value as PodPublication;
  if (!publication || typeof publication.storefront_item_id !== 'string' || !publication.storefront_item_id ||
      (itemId && publication.storefront_item_id !== itemId) ||
      !['draft', 'not_started', 'pending', 'processing', 'published', 'needs_reconciliation'].includes(publication.status)) {
    throw new Error('The publishing service returned an invalid status. Please check again.');
  }
  return publication;
}

export function artworkSizeError(width: number, height: number, product: PodProduct): string {
  if (!Number.isInteger(product.minimum_width) || product.minimum_width <= 0 ||
      !Number.isInteger(product.minimum_height) || product.minimum_height <= 0) {
    return 'Print dimensions are unavailable for this product.';
  }
  if (width < product.minimum_width || height < product.minimum_height) {
    return `Use artwork at least ${product.minimum_width} × ${product.minimum_height} pixels. Selected: ${width} × ${height}.`;
  }
  return '';
}


/** Gross proceeds only: unknown shipping, taxes and transaction fees are never treated as zero. */
export function podPricing(variant: PodVariant | undefined, sellingPrice: number | null) {
  const quote = variant?.production_cost;
  if (!quote || quote.currency !== 'USD' || typeof quote.amount !== 'number' ||
      !Number.isFinite(quote.amount) || quote.amount <= 0 || quote.amount > 2_000_000) return null;
  const costCents = Math.round(quote.amount * 100);
  const priceCents = typeof sellingPrice === 'number' && Number.isFinite(sellingPrice) && sellingPrice > 0
    ? Math.round(sellingPrice * 100) : null;
  const proceedsCents = priceCents !== null ? priceCents - costCents : null;
  return {
    cost: costCents / 100,
    price: priceCents !== null ? priceCents / 100 : null,
    proceeds: proceedsCents !== null ? proceedsCents / 100 : null,
    margin: proceedsCents !== null && priceCents ? proceedsCents / priceCents * 100 : null,
  };
}
