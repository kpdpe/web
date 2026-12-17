export interface IncludedRaffleBundle {
  prize_id: string;
  bundle_id: string;
  bundle_quantity: number;
  prize_name?: string;
  bundle_name?: string;
  entries_per_bundle?: number;
  included_entries?: number;
}
export interface RaffleBenefitPrize { raffle_prize_id: string; name: string; available_quantity: number; status_state: string; }
export interface RaffleBenefitBundle { bundle_id: string; name: string; entries_per_bundle: number; available: boolean; }
export interface RaffleBenefitEvent {
  drawing_level?: string;
  raffle_bundles?: RaffleBenefitBundle[];
}
export interface EventSponsorshipPackage {
  sponsorship_package_id?: string;
  event_id: string;
  event_type: string;
  name: string;
  label: string;
  icon: string;
  description: string;
  price: number;
  quantity_available: number;
  available: boolean;
  included_admissions: number;
  included_raffle_bundles?: IncludedRaffleBundle[];
  benefits: string[];
  collect_organization_name: boolean;
  collect_contact_info: boolean;
  collect_logo: boolean;
  require_additional_info: boolean;
  display_order: number;
}
export interface SponsorshipIcon {
  ImageID: string;
  ImageTypeID: string;
  Url: string;
}
export interface SponsorshipPackageRequest {
  account_id: string;
  event_id?: string;
  sponsorship_package_id?: string;
  sponsorship_package: EventSponsorshipPackage;
}
export function packageRequest(
  organizationId: string,
  value: EventSponsorshipPackage,
  useRaffleRequestShape = false,
): SponsorshipPackageRequest {
  if (useRaffleRequestShape) {
    const { sponsorship_package_id, ...sponsorship_package } = value;
    return {
      account_id: organizationId,
      event_id: value.event_id,
      ...(sponsorship_package_id ? { sponsorship_package_id } : {}),
      sponsorship_package,
    };
  }
  return {
    account_id: organizationId,
    ...(value.sponsorship_package_id
      ? { sponsorship_package_id: value.sponsorship_package_id }
      : { event_id: value.event_id }),
    sponsorship_package: value,
  };
}
export function normalizePackage(
  value: Partial<EventSponsorshipPackage> & Record<string, unknown>,
): EventSponsorshipPackage {
  return {
    ...value,
    event_id: String(value.event_id || ''),
    event_type: String(value.event_type || 'event'),
    name: String(value.name || ''),
    label: String(value.label || value['display_name'] || ''),
    icon: String(value.icon || ''),
    description: String(value.description || ''),
    price: Number(value.price ?? 0),
    quantity_available: Number(value.quantity_available ?? 0),
    available: value.available ?? true,
    included_admissions: Number(value.included_admissions ?? 0),
    included_raffle_bundles: Array.isArray(value.included_raffle_bundles) ? value.included_raffle_bundles.map(line => ({ ...line })) : [],
    display_order: Number(value.display_order ?? 1),
    benefits: Array.isArray(value.benefits)
      ? value.benefits.map((b: unknown) =>
          typeof b === 'string'
            ? b
            : String(
                (b as Record<string, unknown>)?.['name'] ||
                  (b as Record<string, unknown>)?.['description'] ||
                  (b as Record<string, unknown>)?.['label'] ||
                  '',
              ),
        )
      : [],
    collect_organization_name: value.collect_organization_name ?? true,
    collect_contact_info: value.collect_contact_info ?? true,
    collect_logo: value.collect_logo ?? false,
    require_additional_info: value.require_additional_info ?? false,
  };
}
