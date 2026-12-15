import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { ActivatedRoute as ModuleRoute } from '@angular/router';
import { StaffMemberService } from '../staff-member/staff-member.service';
import { StoreEditPage } from '../store/store-edit.page';
import { StoreManagementPage } from '../store/store-management.page';
import { StoreItemEditPage } from '../store/store-item-edit.page';
import { StoreAttributeEditPage } from '../store/store-attribute-edit.page';
import { StorePromoCodeEditPage } from '../store/store-promo-code-edit.page';
import { StoreOrderEditPage } from '../store/store-order-edit.page';
import { StoreService } from '../store/store.service';
import { ClassEditPage } from '../class/class-edit.page';
import { ClassManagementPage } from '../class/class-management.page';
import { ClassAttendeesPage } from '../class/class-attendees.page';
import { ClassOrderEditPage } from '../class/class-order-edit.page';
import { ClassPromoCodeEditPage } from '../class/class-promo-code-edit.page';
import { ClassServiceProviderEditPage } from '../class/class-service-provider-edit.page';
import { ClassPickupDetailPage } from '../class/class-pickup-detail.page';
import { ClassService } from '../class/class.service';
import { RaffleEditPage } from '../raffle/raffle-edit.page';
import { RaffleManagementPage } from '../raffle/raffle-management.page';
import { RafflePrizeEditPage } from '../raffle/raffle-prize-edit.page';
import { RafflePromoCodeEditPage } from '../raffle/raffle-promo-code-edit.page';
import { RaffleWinnerDetailPage } from '../raffle/raffle-winner-detail.page';
import { RaffleService } from '../raffle/raffle.service';
import { AuctionEditPage } from '../auction/auction-edit.page';
import { AuctionManagementPage } from '../auction/auction-management.page';
import { AuctionItemEditPage } from '../auction/auction-item-edit.page';
import { AuctionService } from '../auction/auction.service';
import { EventManagementPage } from '../event/event-management.page';
import { EventTicketTypeEditPage } from '../event/event-ticket-type-edit.page';
import { EventAuxiliaryEditPage } from '../event/event-auxiliary-edit.page';
import { EventPromoCodeEditPage } from '../event/event-promo-code-edit.page';
import { SponsorshipService } from '../../shared/sponsorship/sponsorship.service';
import { Component, DestroyRef, Injector, Type, ViewChild, effect, inject, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgComponentOutlet } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CampaignService } from '../campaign/campaign.service';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { ReportingService } from '../reporting/reporting.service';
import { EventEditPage } from '../event/event-edit.page';
import { EventService } from '../event/event.service';
import { CampaignEditPage } from '../campaign/campaign-edit.page';
import { HomePageConfigurationPage } from '../home-page-configuration/home-page-configuration.page';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { CampaignEditorContext, CAMPAIGN_EDITOR_CONTEXT, supportManagementPath } from '../../core/auth/campaign-editor-context';
import { CampaignSupportApiClient } from './campaign-support-api-client';
import { CampaignRecordType } from './campaign-support.model';

@Component({
  selector: 'app-campaign-support-editor-page',
  imports: [NgComponentOutlet, RouterLink, FormsModule, ButtonModule, TextBoxModule],
  templateUrl: './campaign-support-editor.page.html',
  styleUrl: './campaign-support-editor.page.css',
})
export class CampaignSupportEditorPage {
  private readonly moduleRoute = inject(ModuleRoute, { optional: true });
  private readonly route = inject(ActivatedRoute);
  private readonly campaigns = inject(CampaignService);
  private readonly sessions = inject(AuthSessionService);
  private readonly operations = inject(OperationsAccessService);
  private readonly parent = inject(Injector);
  private readonly http = inject(HttpClient);
  private readonly target = signal<{ organization: string; record: string; type: CampaignRecordType } | null>(null);
  readonly creating = this.route.snapshot.data['channelCreate'] === true;
  readonly creationReason = signal('');
  reasonInput = '';
  startCreation(): void { if (this.reasonInput.trim().length >= 5 && this.reasonInput.trim().length <= 1000) this.creationReason.set(this.reasonInput.trim()); }
  readonly channelSupport: 'raffle' | 'auction' | 'store' | 'class' | undefined = this.route.snapshot.data['channelSupport'];
  readonly returnPath = this.channelSupport ? supportManagementPath(this.channelSupport) + '/support' : this.route.snapshot.data['eventSupport'] ? '/operations/events/support' : '/operations/campaigns/support';
  readonly loading = signal(true);
  readonly error = signal('');
  readonly editor = signal<{ scope: CampaignEditorContext; injector: Injector; component: Type<unknown> } | null>(null);
  @ViewChild(NgComponentOutlet) private outlet?: NgComponentOutlet;
  canLeave(): boolean | Promise<boolean> {
    if (!routeAllowed(this.operations.access(), this.route.snapshot.data['operationsModules'])) return true;
    const instance = this.outlet?.componentInstance as { canLeave?: () => boolean | Promise<boolean> } | null;
    return instance?.canLeave?.() ?? true;
  }
  private channelComponent(): Type<unknown> {
    const pages: Record<string, Type<unknown>> = {'store-edit': StoreEditPage, 'store-management': StoreManagementPage, 'store-item-edit': StoreItemEditPage, 'store-attribute-edit': StoreAttributeEditPage, 'store-promo-code-edit': StorePromoCodeEditPage, 'store-order-edit': StoreOrderEditPage, 'class-edit': ClassEditPage, 'class-management': ClassManagementPage, 'class-attendees': ClassAttendeesPage, 'class-order-edit': ClassOrderEditPage, 'class-promo-code-edit': ClassPromoCodeEditPage, 'class-service-provider-edit': ClassServiceProviderEditPage, 'class-pickup-detail': ClassPickupDetailPage, 'raffle-edit': RaffleEditPage, 'raffle-management': RaffleManagementPage, 'raffle-prize-edit': RafflePrizeEditPage, 'raffle-promo-code-edit': RafflePromoCodeEditPage, 'raffle-winner-detail': RaffleWinnerDetailPage, 'auction-edit': AuctionEditPage, 'auction-management': AuctionManagementPage, 'auction-item-edit': AuctionItemEditPage};
    return pages[this.route.snapshot.data["channelComponent"]];
  }
  private eventComponent(): Type<unknown> {
    const pages: Record<string, Type<unknown>> = { management: EventManagementPage, ticket: EventTicketTypeEditPage, auxiliary: EventAuxiliaryEditPage, promo: EventPromoCodeEditPage };
    return pages[this.route.snapshot.data['eventComponent']] ?? EventEditPage;
  }
  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe(params => {
      const type = this.route.snapshot.data['creationChannel'] ?? this.channelSupport ?? (this.route.snapshot.data['eventSupport'] ? 'event' : params.get('recordType'));
      this.target.set(type === 'campaign' || type === 'general_fund' || type === 'event' || type === 'raffle' || type === 'auction' || type === 'store' || type === 'class' ? {
        organization: params.get('organizationId') ?? '', record: params.get('campaignId') ?? params.get('eventid') ?? params.get('raffleid') ?? params.get('auctionid') ?? params.get('storeid') ?? params.get('classid') ?? '', type,
      } : null);
    });
    effect(onCleanup => {
      const target = this.target(); const session = this.sessions.session(); const access = this.operations.access();
      const reason = this.creationReason();
      untracked(() => {
        this.editor.set(null); this.error.set(''); this.loading.set(false);
        if (!target || !session || !routeAllowed(access, this.moduleRoute?.snapshot?.data?.['operationsModules']) || (this.creating && (!access.is_platform_operator || reason.length < 5))) {
          if (!this.creating || reason) this.error.set('This editor requires an authorized Platform Account and a valid record.'); return;
        }
        this.loading.set(true);
        let scope: CampaignEditorContext | null = null;
        let releaseInjector: (() => void) | undefined;
        const request = this.campaigns.getPlatformSupportContext(target.organization, this.creating ? undefined : target.record, this.creating ? undefined : target.type).subscribe({
          next: context => {
            this.loading.set(false);
            if (context.operator_id !== session.accountId) { this.error.set('Operator identity changed. Sign in again.'); return; }
            scope = new CampaignEditorContext(context, this.creating && target.type !== 'general_fund' ? target.type : undefined, reason);
            const injector = Injector.create({ parent: this.parent, providers: [
              { provide: CAMPAIGN_EDITOR_CONTEXT, useValue: scope },
              { provide: ApiClientService, useValue: new CampaignSupportApiClient(this.http, scope) },
              ...(this.creating ? [StaffMemberService] : []),
              CampaignService, StoreService, ClassService, RaffleService, AuctionService, EventService, SponsorshipService, HomePageConfigurationService, ReportingService,
            ] });
            releaseInjector = () => injector.destroy();
            this.editor.set({ scope, injector, component: this.channelSupport ? this.channelComponent() : target.type === 'event' ? this.eventComponent() : target.type === 'campaign' ? CampaignEditPage : HomePageConfigurationPage });
          },
          error: () => { this.loading.set(false); this.error.set('Unable to verify the organization and record. Return to Campaign Management and select it again.'); },
        });
        onCleanup(() => { request.unsubscribe(); scope?.close(); this.editor.set(null); releaseInjector?.(); });
      });
    });
  }
}

