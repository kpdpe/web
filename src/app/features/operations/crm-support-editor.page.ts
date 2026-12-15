import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { CrmWorkspaceNavigationComponent } from './crm-workspace-navigation.component';
import { Component, Injector, Type, ViewChild, computed, effect, inject, signal, untracked } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { CRM_SUPPORT_CONTEXT, CrmSupportContext } from '../../core/auth/crm-support-context';
import { ApiClientService } from '../../core/api/api-client.service';
import { CrmService } from '../crm/crm.service';
import { CrmOutreachService } from '../crm/crm-outreach.service';
import { CampaignService } from '../campaign/campaign.service';
import { EventService } from '../event/event.service';
import { StoreService } from '../store/store.service';
import { AuctionService } from '../auction/auction.service';
import { RaffleService } from '../raffle/raffle.service';
import { CrmSupportApiClient } from './crm-support-api-client';
import { ClassService } from '../class/class.service';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { EmailResourceCatalogService } from '../../shared/email-builder/email-resource-catalog.service';
import { EmailAiProposalService } from '../../shared/email-builder/email-ai-proposal.service';
import { CrmSupportService } from './crm-support.service';

@Component({
  selector: 'app-crm-support-editor',
  imports: [AccountWorkspaceHeaderComponent, ManagementBannerComponent, CrmWorkspaceNavigationComponent, NgComponentOutlet, RouterLink],
  templateUrl: './crm-support-editor.page.html',
  styleUrl: './crm-support-editor.page.css',
})
export class CrmSupportEditorPage {
  private readonly route = inject(ActivatedRoute);
  private readonly parent = inject(Injector);
  private readonly http = inject(HttpClient);
  private readonly service = inject(CrmSupportService);
  private readonly sessions = inject(AuthSessionService);
  private readonly access = inject(OperationsAccessService);
  private readonly accessKey = computed(() => {
    const access = this.access.access();
    return [access.allowed, access.is_platform_operator, access.can_delegate].join(':');
  });
  readonly operatorName = computed(() => this.sessions.session()?.username ?? 'Operator');
  readonly workspaceTab = this.route.snapshot.data['channel'] === 'social' ? 'social' : this.route.snapshot.routeConfig?.path?.includes('activity') ? 'activity' : this.route.snapshot.routeConfig?.path?.includes('contact-group') ? 'groups' : this.route.snapshot.routeConfig?.path?.includes('contacts') ? 'contacts' : 'outreach';
  private readonly target = signal('');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly editor = signal<{ scope: CrmSupportContext; injector: Injector; component: Type<unknown> } | null>(null);
  @ViewChild(NgComponentOutlet) outlet?: NgComponentOutlet;

  canLeave(): boolean | Promise<boolean> {
    const child = this.outlet?.componentInstance as { canLeave?: () => boolean | Promise<boolean>; saving?: () => boolean } | null;
    if (child?.saving?.()) return false;
    return child?.canLeave?.() ?? true;
  }

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe(params => this.target.set(params.get('organizationId') ?? ''));
    effect(onCleanup => {
      const organization = this.target();
      const session = this.sessions.session();
      this.accessKey();
      untracked(() => {
        const access = this.access.access();
        this.editor.set(null); this.error.set(''); this.loading.set(false);
        if (!organization || !session || !permits(access, 'CRM')) {
          this.error.set('An authorized platform operator and organization are required.');
          return;
        }
        this.loading.set(true);
        let active = true;
        let scope: CrmSupportContext | undefined;
        let release: (() => void) | undefined;
        const request = this.service.context(organization).subscribe({
          next: async context => {
            try {
              if (context.operator_id !== session.accountId || context.organization.organization_id !== organization) throw new Error('Support context does not match this session.');
              const component = await this.route.snapshot.data['supportComponent']() as Type<unknown>;
              if (!active) return;
              scope = new CrmSupportContext(context);
              const injector = Injector.create({ parent: this.parent, providers: [
                { provide: CRM_SUPPORT_CONTEXT, useValue: scope },
                { provide: ApiClientService, useValue: new CrmSupportApiClient(this.http, scope) },
                CrmService, CrmOutreachService, CampaignService, EventService, StoreService, AuctionService, RaffleService, ClassService, HomePageConfigurationService, EmailResourceCatalogService, EmailAiProposalService,
              ] });
              release = () => injector.destroy();
              this.editor.set({ scope, injector, component });
              this.loading.set(false);
            } catch { if (active) { this.loading.set(false); this.error.set('Unable to open the verified CRM workspace. Please retry.'); } }
          },
          error: () => { this.loading.set(false); this.error.set('Unable to verify CRM access. Return to organization search and retry.'); },
        });
        onCleanup(() => { active = false; request.unsubscribe(); scope?.close(); this.editor.set(null); release?.(); });
      });
    });
  }
}
