import { CurrencyPipe } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { combineLatest } from 'rxjs';
import { AdmissionPackage, PublicTicketOrder, PublicTicketsService, TicketClaim, TicketRecipient } from './public-tickets.service';

@Component({
  selector: 'app-public-tickets',
  imports: [FormsModule, CurrencyPipe, ButtonModule, RadioButtonModule, TextBoxModule, NumericTextBoxModule],
  templateUrl: './public-tickets.component.html',
  styleUrl: './public-tickets.component.css',
})
export class PublicTicketsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(PublicTicketsService);
  private readonly destroyRef = inject(DestroyRef);
  private token = '';
  private generation = 0;
  readonly orders = signal<PublicTicketOrder[]>([]);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly message = signal('');
  readonly hasAccess = signal(false);
  readonly nextCursor = signal<string | null>(null);
  orderId = '';
  eventType = 'event';
  email = '';
  mode: 'self' | 'guests' = 'self';
  selected: AdmissionPackage | null = null;
  recipients: TicketRecipient[] = [{ name: '', email: '', quantity: 1 }];
  selfQuantity = 1;
  pending: TicketClaim | null = null;

  ngOnInit(): void {
    combineLatest([this.route.queryParamMap, this.route.fragment]).pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([params, fragment]) => {
        this.generation++;
        this.orderId = params.get('orderid') ?? '';
        this.eventType = params.get('eventtype') ?? 'event';
        this.email = params.get('email') ?? '';
        this.token = fragment ?? '';
        this.hasAccess.set(!!this.token);
        this.orders.set([]);
        this.selected = null;
        this.pending = null;
        this.message.set('');
        this.error.set('');
        this.busy.set(false);
        if (this.token) this.load();
      });
  }

  load(cursor: string | null = null): void {
    const generation = this.generation;
    this.busy.set(true);
    this.error.set('');
    this.service.view(this.token, cursor).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: page => {
        if (generation !== this.generation) return;
        this.orders.set(cursor ? [...this.orders(), ...page.orders] : page.orders);
        this.nextCursor.set(page.next_cursor);
        this.busy.set(false);
        this.restorePending();
      },
      error: () => {
        if (generation !== this.generation) return;
        this.error.set('Unable to load tickets. Retry, or request a fresh email link if this one has expired.');
        this.busy.set(false);
      },
    });
  }

  requestAccess(): void {
    if (this.busy()) return;
    if (!this.orderId && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())) {
      this.error.set('Enter a valid email address.');
      return;
    }
    const generation = this.generation;
    this.busy.set(true);
    this.error.set('');
    this.service.access(this.orderId, this.eventType, this.email).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: result => {
        if (generation !== this.generation) return;
        this.message.set(result.message);
        this.busy.set(false);
      },
      error: () => {
        if (generation !== this.generation) return;
        this.error.set('Unable to send an access link. Please try again.');
        this.busy.set(false);
      },
    });
  }

  selectPackage(value: AdmissionPackage): void {
    if (this.busy() || this.pending || !value.claimable) return;
    this.selected = value;
    this.mode = 'self';
    this.selfQuantity = value.remaining_admissions;
    this.recipients = [{ name: '', email: '', quantity: 1 }];
    this.error.set('');
  }

  total(): number {
    return this.mode === 'self' ? this.selfQuantity : this.recipients.reduce((total, row) => total + (row.quantity || 0), 0);
  }

  send(): void {
    if (this.busy() || !this.selected) return;
    if (!this.pending) {
      const total = this.total();
      if (!Number.isInteger(total) || total < 1 || total > this.selected.remaining_admissions ||
          (this.mode === 'guests' && total > 50) ||
          (this.mode === 'guests' && this.recipients.some(row => !row.name.trim() ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email.trim()) || !Number.isInteger(row.quantity) || row.quantity < 1))) {
        this.error.set('Enter recipient details and a whole ticket quantity within the remaining balance (up to 50 per send).');
        return;
      }
      this.pending = { action: 'claim', orderid: this.selected.order_id, claim_id: crypto.randomUUID(),
        mode: this.mode, quantity: this.mode === 'self' ? Math.min(50, total) : total,
        remainingSelf: this.mode === 'self' ? Math.max(0, total - 50) : 0,
        recipients: this.mode === 'guests' ? this.recipients.map(row => ({ ...row })) : [] };
      try { sessionStorage.setItem(this.storageKey(this.pending.orderid), JSON.stringify(this.pending)); }
      catch {
        this.pending = null;
        this.error.set('Allow session storage before claiming so an interrupted request can be safely retried.');
        return;
      }
    }
    const request = this.pending;
    const generation = this.generation;
    this.busy.set(true);
    this.error.set('');
    this.service.claim(this.token, request).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        if (generation !== this.generation) return;
        if ((request.remainingSelf ?? 0) > 0) {
          const remaining = request.remainingSelf!;
          this.pending = { ...request, claim_id: crypto.randomUUID(), quantity: Math.min(50, remaining),
            remainingSelf: Math.max(0, remaining - 50) };
          try { sessionStorage.setItem(this.storageKey(request.orderid), JSON.stringify(this.pending)); }
          catch {
            this.pending = null;
            this.selected = null;
            this.message.set('Some admissions were sent. Refresh to claim the remaining balance.');
            this.load();
            return;
          }
          this.busy.set(false);
          this.send();
          return;
        }
        sessionStorage.removeItem(this.storageKey(request.orderid));
        this.pending = null;
        this.selected = null;
        this.message.set('Your admissions have been claimed and tickets emailed to their recipients.');
        this.load();
      },
      error: failure => {
        if (generation !== this.generation) return;
        this.busy.set(false);
        if (failure.status === 400 || failure.status === 409) {
          sessionStorage.removeItem(this.storageKey(request.orderid));
          this.pending = null;
          this.selected = null;
          this.message.set('The claim was not accepted. Refresh the balance before trying again.');
          this.load();
        } else this.error.set('Delivery could not be confirmed. Retry this same claim to finish without creating duplicate tickets.');
      },
    });
  }

  resend(ticketId: string): void {
    if (this.busy()) return;
    const generation = this.generation;
    this.busy.set(true);
    this.error.set('');
    this.service.resend(this.token, ticketId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: result => {
        if (generation !== this.generation) return;
        this.message.set(result.message);
        this.busy.set(false);
      },
      error: () => {
        if (generation !== this.generation) return;
        this.error.set('Unable to resend. Wait one minute and retry; cancelled or checked-in tickets cannot be resent.');
        this.busy.set(false);
      },
    });
  }

  status(value: string): string {
    return ({ created: 'Claimed', sent: 'Sent', claimed: 'Claimed', paid: 'Upcoming', used: 'Used / Checked In',
      cancelled: 'Cancelled', canceled: 'Cancelled' } as Record<string, string>)[value] ?? value;
  }

  private storageKey(order: string): string { return 'public-ticket-claim:' + order; }
  private restorePending(): void {
    for (const order of this.orders()) {
      for (const packageItem of order.sponsorships) {
      try {
        const saved = sessionStorage.getItem(this.storageKey(packageItem.order_id));
        if (!saved) continue;
        const value = JSON.parse(saved) as TicketClaim;
        if (value.orderid !== packageItem.order_id || value.action !== 'claim' || !value.claim_id) continue;
        this.pending = value;
        this.selected = packageItem;
        this.mode = value.mode;
        this.selfQuantity = value.quantity;
        this.recipients = value.recipients;
        this.message.set('An earlier claim needs confirmation. Retry it to finish sending the same tickets.');
        return;
      } catch { this.error.set('Unable to restore the previous claim. Keep this page open while sending.'); }
      }
    }
  }
}
