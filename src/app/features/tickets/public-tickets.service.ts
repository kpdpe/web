import { inject, Injectable } from '@angular/core';
import { ApiClientService } from '../../core/api/api-client.service';

export interface PublicTicket {
  ticket_id: string;
  holder: string;
  email: string;
  ticket_type: string;
  event_name: string;
  status: string;
  can_resend: boolean;
}
export interface AdmissionPackage {
  order_id: string;
  package_name: string;
  amount_paid: number;
  benefits: string[];
  included_admissions: number;
  claimed_admissions: number;
  remaining_admissions: number;
  claimable: boolean;
}
export interface PublicTicketOrder {
  order_id: string;
  order_number: string;
  email: string;
  event: { name: string; location: string; event_type: string } | null;
  tickets: PublicTicket[];
  sponsorships: AdmissionPackage[];
}
export interface TicketPage { orders: PublicTicketOrder[]; next_cursor: string | null; }
export interface TicketRecipient { name: string; email: string; quantity: number; }
export interface TicketClaim {
  action: 'claim';
  orderid: string;
  claim_id: string;
  mode: 'self' | 'guests';
  quantity: number;
  recipients: TicketRecipient[];
  remainingSelf?: number;
}

@Injectable({ providedIn: 'root' })
export class PublicTicketsService {
  private readonly api = inject(ApiClientService);
  view(token: string, cursor: string | null = null) {
    return this.api.post<TicketPage, object>('/tickets', { action: 'view', token, cursor });
  }
  access(orderid: string, eventtype: string, email: string) {
    return this.api.post<{ message: string }, object>('/tickets', { action: 'request_access', orderid, eventtype, email });
  }
  claim(token: string, claim: TicketClaim) {
    return this.api.post<unknown, object>('/tickets', { ...claim, token });
  }
  resend(token: string, ticketId: string) {
    return this.api.post<{ message: string }, object>('/tickets', { action: 'resend', token, ticket_id: ticketId });
  }
}
