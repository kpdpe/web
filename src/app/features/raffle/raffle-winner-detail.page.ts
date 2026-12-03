import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { stringValue } from '../../shared/forms/value-conversion';
import { errorMessage } from '../../core/api/api-error';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { objectFromApi, RaffleWinner, RaffleService } from './raffle.service';

@Component({
  selector: 'app-raffle-winner-detail-page',
  imports: [ChannelSupportNavigationComponent,CampaignSupportBannerComponent,
    ReactiveFormsModule,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    CurrencyPipe,
    DropDownListModule,
    RouterLink,
    TextBoxModule,
  ],
  templateUrl: './raffle-winner-detail.page.html',
  styleUrl: './raffle-winner-detail.page.css',
})
export class RaffleWinnerDetailPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  private readonly sessions = inject(AuthSessionService);
  private readonly raffleService = inject(RaffleService);
  private readonly route = inject(ActivatedRoute);

  private readonly fb = inject(FormBuilder);
  readonly saving = signal(false);
  readonly winnerStatuses = [
    { text: 'Claimed', value: 'claimed' },
    { text: 'Unclaim', value: 'unclaim' },
  ];
  readonly winnerStatusFields = { text: 'text', value: 'value' };
  readonly winnerForm = this.fb.nonNullable.group({
    first_name: [''],
    last_name: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.minLength(10)],
    status: ['', Validators.required],
  });
  readonly winner = signal<Partial<RaffleWinner>>({});
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  raffleId = '';
  drawingId = '';

  ngOnInit(): void {
    this.raffleId = stringValue(this.route.snapshot.paramMap.get('raffleid'));
    this.drawingId = stringValue(this.route.snapshot.paramMap.get('drawingid'));
    this.loadWinner();
  }

  winnerName(): string {
    const contact = this.winner().winner_contact_info;
    return [contact?.first_name, contact?.last_name].filter(Boolean).join(' ');
  }

  saveWinner(): void {
    const requestSession = this.sessions.session();
    if (this.saving()) return;
    if (this.winnerForm.invalid) {
      this.winnerForm.markAllAsTouched();
      this.setStatus('error', 'Enter a valid email, phone number and winner status.');
      return;
    }
    const winner = this.winner();
    const organization = this.organizationId();
    if (
      !organization ||
      !winner.event_id ||
      !winner.raffle_prize_id ||
      !winner.raffle_drawing_id ||
      !winner.raffle_ticket_id
    ) {
      this.setStatus('error', 'Complete winner details have not loaded. Reload this page.');
      return;
    }
    const eventId = winner.event_id;
    const prizeId = winner.raffle_prize_id;
    const drawingId = winner.raffle_drawing_id;
    const value = this.winnerForm.getRawValue();
    const contact = {
      first_name: value.first_name.trim(),
      last_name: value.last_name.trim(),
      email: value.email.trim(),
      phone: value.phone.trim(),
    };
    saveChannelRequest({
      saving: this.saving,
      request: () =>
        this.raffleService.updateOrganizationRaffleWinner(
          organization,
          eventId,
          prizeId,
          drawingId,
          {
            raffle_drawing: {
              raffle_drawing_id: winner.raffle_drawing_id,
              event_id: winner.event_id,
              raffle_ticket_id: winner.raffle_ticket_id,
              raffle_prize_id: winner.raffle_prize_id,
              status_state: value.status,
              winner_contact_info: contact,
            },
          },
        ),
      next: () => {
        this.winner.set({
          ...winner,
          status_state: value.status,
          winner_contact_info: contact,
        });
        this.setStatus('success', 'Winner details updated successfully.');
      },
      error: () => this.setStatus('error', 'Unable to update winner details.'),
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  private loadWinner(): void {
    const organizationId = this.organizationId();
    if (!organizationId || !this.raffleId || !this.drawingId) {
      this.setStatus('error', 'No raffle winner context is available.');
      return;
    }
    this.raffleService
      .getOrganizationRaffleWinnerDetails(organizationId, this.raffleId, this.drawingId)
      .subscribe({
        next: (response) => {
          this.winner.set(objectFromApi<RaffleWinner>(response, 'winnerData', 'winner', 'drawing'));
          const winner = this.winner();
          this.winnerForm.patchValue({
            first_name: winner.winner_contact_info?.first_name ?? '',
            last_name: winner.winner_contact_info?.last_name ?? '',
            email: winner.winner_contact_info?.email ?? '',
            phone: winner.winner_contact_info?.phone ?? '',
            status: winner.status_state ?? '',
          });
          this.setStatus('info', '');
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to load winner details.')),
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
