export interface PrintOnDemandProduct {
  readonly variants: Readonly<Record<string, string>>;
  readonly options?: Readonly<Record<string, Readonly<Record<string, string>>>>;
}

export interface PrintOnDemandMapping {
  readonly provider: string;
  readonly variantId: string;
}

export interface PrintOnDemandOption {
  readonly provider: string;
  readonly country_code: string;
  readonly priority: number;
}

export interface PrintOnDemandOptions {
  readonly storefront_item_id: string;
  readonly country_code: string;
  readonly print_on_demand: boolean;
  readonly selected_provider: string | null;
  readonly options: readonly PrintOnDemandOption[];
}

export interface PrintOnDemandFulfillment {
  readonly provider: string;
  readonly order_id: string;
  readonly status: string;
  readonly provider_status: string;
  readonly tracking_urls?: readonly string[];
}

export function fulfillmentMappings(product?: PrintOnDemandProduct | null): PrintOnDemandMapping[] {
  return Object.entries(product?.variants ?? {}).map(([provider, variantId]) => ({ provider, variantId }));
}

export function printOnDemandProduct(mappings: readonly PrintOnDemandMapping[]): PrintOnDemandProduct {
  if (!mappings.length) throw new Error('Add at least one print-on-demand service.');
  const variants: Record<string, string> = Object.create(null);
  for (const mapping of mappings) {
    const provider = mapping.provider.trim();
    const variant = mapping.variantId.trim();
    if (!/^[a-z][a-z0-9_-]*$/.test(provider)) {
      throw new Error('Enter a lowercase service ID, such as printful.');
    }
    if (Object.hasOwn(variants, provider)) throw new Error('Each service can appear only once.');
    if (!variant) throw new Error('Enter a variant ID or SKU for each service.');
    if (provider === 'printful' && (!/^[1-9][0-9]*$/.test(variant) || BigInt(variant) > 9223372036854775807n)) {
      throw new Error('Printful requires a positive sync variant ID.');
    }
    variants[provider] = variant;
  }
  return { variants };
}

export function providerName(provider: string): string {
  return provider === 'printful' ? 'Printful' : provider;
}

export function safeTrackingUrls(urls?: readonly string[]): string[] {
  return [...new Set((urls ?? []).filter(value => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password;
    } catch {
      return false;
    }
  }))];
}
