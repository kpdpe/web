import { rafflePromoRequest } from './raffle-promo-request';
import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { loadRecords } from '../../shared/ui/load-records';
import {
  PromoCodeWorkflow,
  savePromoCode,
  loadPromoCode,
} from '../../shared/promo-codes/promo-code-workflow';
import { stringValue } from '../../shared/forms/value-conversion';

import { PromoCodeEditorComponent } from '../../shared/promo-codes/promo-code-editor.component';
import { createPromoCodeForm } from '../../shared/promo-codes/promo-code-form';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { arrayFromApi, RaffleRecord, RaffleService } from './raffle.service';

@Component({
  selector: 'app-raffle-promo-code-edit-page',
  imports: [ChannelSupportNavigationComponent,CampaignSupportBannerComponent,
    PromoCodeEditorComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    NgClass,
    RouterLink,
  ],
  templateUrl: './raffle-promo-code-edit.page.html',
  styleUrl: './raffle-promo-code-edit.page.css',
})
export class RafflePromoCodeEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly raffleService = inject(RaffleService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly raffles = signal<readonly RaffleRecord[]>([]);
  readonly raffleFields = { text: 'name', value: 'event_id' };
  promoCodeId = '';

  readonly promoCodeForm = createPromoCodeForm(this.fb, true);

  ngOnInit(): void {
    this.promoCodeId = stringValue(this.route.snapshot.paramMap.get('promo_code_id'));
    this.loadRaffles();
    if (this.promoCodeId) {
      this.loadPromoCode();
    }
  }

  private readonly promoWorkflow: PromoCodeWorkflow = {
    category: 'raffle',
    buildRequest: () => rafflePromoRequest(this.promoCodeForm.getRawValue(), this.sessions.session()?.accountId ?? '', this.organizationId(), this.promoCodeId, this.raffles()),
    form: this.promoCodeForm,
    saving: this.saving,
    ready: () => true,
    organizationId: () => this.organizationId(),
    promoCodeId: () => this.promoCodeId,
    service: this.raffleService,
    status: (type, message) => this.setStatus(type, message),
    navigate: () => {
      void this.router.navigate(this.supportRoute(['/raffle/promocodes']));
    },
  };
  savePromoCode(): void {
    savePromoCode(this.promoWorkflow);
  }

  private loadRaffles(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    loadRecords({
      request: () => this.raffleService.getOrganizationRaffles(organizationId),
      rows: this.raffles,
      map: (response) => arrayFromApi<RaffleRecord>(response, 'raffleList', 'raffles', 'events'),
      status: (type, message) => this.setStatus(type, message),
      failure: 'Unable to load raffles.',
      current: () => organizationId === this.organizationId(),
    });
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
