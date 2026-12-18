import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

import { AuthSessionService } from '../../core/auth/auth-session.service';

import { IndividualService } from './individual.service';
import {
  admitIndividualRecord,
  openDirections,
  numberValue,
  stringValue,
} from './individual-page-support';

@Component({
  providers: [ScreenZones],
  selector: 'app-individual-ticket-status',
  imports: [ButtonModule, CurrencyPipe, NonprofitDatePipe],
  templateUrl: './individual-ticket-status.component.html',
  styleUrl: './individual-ticket-status.component.css',
})
export class IndividualTicketStatusComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  readonly ticketInfo = signal<Record<string, unknown> | null>(null);
  readonly session = this.sessions.session;
  readonly admitting = signal(false);
  readonly admissionFailed = signal(false);
  ticketId = '';

  ngOnInit(): void {
    this.ticketId = this.route.snapshot.queryParamMap.get('ticketid') ?? '';
    this.individual.getTicketStatus(this.ticketId).subscribe((info) => this.ticketInfo.set(info));
  }

  ticketTitle(): string {
    return stringValue(this.ticketInfo()?.['ticket_event']) || 'Ticket';
  }

  admit(): void {
    const id = this.ticketId;
    if (!id || !this.session() || this.admitting() || this.ticketInfo()?.['ticket_status'] === 'used') return;
    this.admitting.set(true);
    this.admissionFailed.set(false);
    admitIndividualRecord({
      sessions: this.sessions,
      update: (session) => this.individual.updateTicketStatus(session, id, 'used'),
      reload: () => this.individual.getTicketStatus(id),
      apply: (info) => {
        if (info?.['ticket_status'] === 'used') this.ticketInfo.set(info);
        else this.admissionFailed.set(true);
      },
      finished: () => this.admitting.set(false),
      current: () => id === this.ticketId,
    });
  }

  directions(): void {
    openDirections(
      stringValue(this.ticketInfo()?.['location_name']),
      this.ticketInfo()?.['location'],
    );
  }

  protected readonly stringValue = stringValue;
  protected readonly numberValue = numberValue;
}
