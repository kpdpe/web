import { categoryPromoRequest } from '../../shared/promo-codes/category-promo-request';
import { SaveNoticeService } from '../../shared/ui/save-notice.service';
import { EventSupportNavigationComponent } from './event-support-navigation.component';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';
import { loadRecords } from '../../shared/ui/load-records';
import {
  PromoCodeWorkflow,
  savePromoCode,
  loadPromoCode,
} from '../../shared/promo-codes/promo-code-workflow';
import { stringValue } from '../../shared/forms/value-conversion';

import { PromoCodeEditorComponent } from '../../shared/promo-codes/promo-code-editor.component';
import { createPromoCodeForm } from '../../shared/promo-codes/promo-code-form';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { arrayFromApi, EventRecord, EventService } from './event.service';

@Component({
  styleUrl: './event-promo-code-edit.page.css',
  selector: 'app-event-promo-code-edit-page',
  imports: [EventSupportNavigationComponent,CampaignSupportBannerComponent,
    PromoCodeEditorComponent,
    ModuleGuideComponent,
    EventOrderNavigationComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    NgClass,
    RouterLink,
  ],
  templateUrl: './event-promo-code-edit.page.html',
})
export class EventPromoCodeEditPage implements OnInit {
  readonly eventRoute = eventSupportNavigation();
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly eventService = inject(EventService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly saveNotice = inject(SaveNoticeService);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly events = signal<readonly EventRecord[]>([]);
  readonly eventFields = { text: 'name', value: 'event_id' };
  promoCodeId = '';

  readonly promoCodeForm = createPromoCodeForm(this.fb, true);

  ngOnInit(): void {
    this.promoCodeId = stringValue(this.route.snapshot.paramMap.get('promo_code_id'));
    this.loadEvents();
    if (this.promoCodeId) {
      this.loadPromoCode();
    }
  }

  private readonly promoWorkflow: PromoCodeWorkflow = {
    category: 'event',
    form: this.promoCodeForm,
    saving: this.saving,
    ready: () => true,
    organizationId: () => this.organizationId(),
    promoCodeId: () => this.promoCodeId,
    service: this.eventService,
    buildRequest: () => categoryPromoRequest(
      this.promoCodeForm.getRawValue(), this.sessions.session()?.accountId ?? '',
      this.organizationId(), this.promoCodeId, 'event',
      this.events().map(event => ({id: event.event_id ?? '', name: event.name ?? ''})),
    ),
    status: (type, message) => this.setStatus(type, message),
    navigate: () => {
      void this.router.navigate(this.eventRoute(['/event/promocodes']));
    },
  };
  savePromoCode(): void {
    if (this.saving()) return;
    if (this.promoCodeForm.invalid) {
      this.promoCodeForm.markAllAsTouched();
      this.setStatus('error', 'Complete the required promo code fields before saving.');
      return;
    }
    if (this.organizationId()) this.saveNotice.begin('Saving promo code…');
    savePromoCode(this.promoWorkflow);
  }

  private loadEvents(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    loadRecords({
      request: () => this.eventService.getOrganizationEvents(organizationId),
      rows: this.events,
      map: (response) => arrayFromApi<EventRecord>(response, 'eventList', 'events', 'tickets'),
      status: (type, message) => this.setStatus(type, message),
      failure: 'Unable to load events.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadPromoCode(): void {
    loadPromoCode(this.promoWorkflow);
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return this.supportContext?.value.organization.organization_id ?? stringValue(organizationIdFor(session));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
    this.saveNotice.show(type, message);
  }
}
