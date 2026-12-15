import { categoryPromoRequest } from '../../shared/promo-codes/category-promo-request';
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
import { ClassNavigationComponent } from '../../shared/class-navigation/class-navigation.component';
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
import { arrayFromApi, ClassRecord, ClassService } from './class.service';

@Component({
  selector: 'app-class-promo-code-edit-page',
  imports: [CampaignSupportBannerComponent,
    ClassNavigationComponent,
    PromoCodeEditorComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    NgClass,
    RouterLink,
  ],
  templateUrl: './class-promo-code-edit.page.html',
  styleUrl: './class-promo-code-edit.page.css',
})
export class ClassPromoCodeEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly classes = signal<readonly ClassRecord[]>([]);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly classFields = { text: 'name', value: 'class_id' };
  promoCodeId = '';
  readonly form = createPromoCodeForm(this.fb, false, false);

  ngOnInit(): void {
    this.promoCodeId = stringValue(this.route.snapshot.paramMap.get('promo_code_id'));
    this.loadClasses();
    if (this.promoCodeId) this.load();
  }

  private readonly promoWorkflow: PromoCodeWorkflow = {
    category: 'class',
    buildRequest: () => categoryPromoRequest(this.form.getRawValue(),
      this.sessions.session()?.accountId ?? '', this.organizationId(), this.promoCodeId,
      'class', this.classes().map(item => ({id: item.class_id ?? '', name: item.name ?? ''}))),
    form: this.form,
    saving: this.saving,
    ready: () => true,
    organizationId: () => this.organizationId(),
    promoCodeId: () => this.promoCodeId,
    service: this.classService,
    status: (type, message) => this.setStatus(message, type),
    navigate: () => {
      void this.router.navigate(this.supportRoute(['/class/promocodes']));
    },
  };
  save(): void {
    savePromoCode(this.promoWorkflow);
  }

  private loadClasses(): void {
    const organizationId = this.organizationId();
    loadRecords({
      request: () => this.classService.getOrganizationClasses(organizationId),
      rows: this.classes,
      map: (response) => arrayFromApi<ClassRecord>(response, 'classes', 'classList'),
      failure: 'Unable to load classes.',
      status: (type, message) => this.setStatus(message, type),
      current: () => organizationId === this.organizationId(),
    });
  }

  private load(): void {
    loadPromoCode(this.promoWorkflow);
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  private setStatus(message: string, type: 'info' | 'error' | 'success'): void {
    this.statusMessage.set(message);
    this.statusType.set(type);
  }
}
