import { IncludedRaffleBundle } from './sponsorship-package.model';
export interface SponsorshipOrder {
  order_id: string;
  order_number?: string | null;
  package_description?: string;
  benefits?: string[] | null;
  event_id: string;
  module_name?: string;
  package_name: string;
  email: string;
  quantity: number;
  base_amount: number;
  create_date: string;
  payment_state: string;
  fulfillment_state: string;
  included_admissions: number;
  included_raffle_bundles?: IncludedRaffleBundle[];
  admissions_claimed: number;
  claimable: boolean;
  ticket_ids: string[];
}
export interface SponsorshipOrderPage {
  orders: SponsorshipOrder[];
  next_cursor: string | null;
}
export interface SponsorshipClaimRequest {
  event_id: string;
  event_type: "event" | "raffle" | "auction";
  claim_id: string;
  quantity: number;
}
export interface SponsorshipClaimResult {
  claim_id: string;
  ticket_order_id: string;
  ticket_ids: string[];
  admissions_claimed: number;
}
