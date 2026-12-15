import { PromoDashboardComponent } from './promo-dashboard.component';
import { Component, computed, inject, signal } from '@angular/core';
import { SpotlightListComponent } from '../operations/spotlight-list.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarketingEmailsPage } from '../operations/marketing-emails.page';
import { ResourceEditorPage } from '../resources/resource-editor.page';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import type { ModuleId } from '../../core/auth/operations-modules';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { GuideDialogComponent, GuideTopic } from '../../shared/ui/guide-dialog.component';

@Component({
  selector: 'app-platform-marketing',
  imports: [
    RouterLink,
    ButtonModule,
    AccountWorkspaceHeaderComponent,
    GuideDialogComponent,
    MarketingEmailsPage,
    ResourceEditorPage,
    SpotlightListComponent,
    PromoDashboardComponent,
  ],
  templateUrl: './marketing.page.html',
  styleUrl: './marketing.page.css',
})
export class PlatformMarketingPage {
  readonly operations = inject(OperationsAccessService);
  readonly allowed = computed(() => {
    const access = this.operations.access();
    return this.operations.hasModuleAccess('MarketingEmails','ResourceCenter','Promotions','Spotlight');
  });
  readonly selectedSection = signal<
    'marketing-emails' | 'resource-center' | 'spotlight' | 'promo-discounts' | 'promo-codes'
  >(
    inject(ActivatedRoute).snapshot.queryParamMap.get('section') === 'spotlight' && this.operations.hasModuleAccess('Spotlight') ? 'spotlight' : this.operations.hasModuleAccess('MarketingEmails') ? 'marketing-emails' : this.operations.hasModuleAccess('ResourceCenter') ? 'resource-center' : this.operations.hasModuleAccess('Promotions') ? 'promo-codes' : this.operations.hasModuleAccess('Promotions') ? 'promo-discounts' : this.operations.hasModuleAccess('Spotlight') ? 'spotlight' : 'marketing-emails',
  );
  readonly sectionTitle = computed(() =>
    this.selectedSection() === 'marketing-emails'
      ? 'Marketing Emails'
      : this.selectedSection() === 'resource-center'
        ? 'Resource Center'
        : this.selectedSection() === 'spotlight'
          ? 'Spotlight'
          : 'Promo Code Dashboard',
  );
  readonly spotlightIcon = PLATFORM_ICONS.spotlight;
  readonly guideVisible = signal(false);
  private readonly guides: readonly (GuideTopic & { module: ModuleId; section: string })[] = [
    {
      module: 'MarketingEmails', section: 'marketing-emails', title: 'Marketing Email',
      steps: [
        'Select Marketing Emails in the Content menu.',
        'Choose a published newsletter, sender, and audience, then preview eligible recipients.',
        'Follow the existing test and confirmation steps before sending or scheduling an email.',
      ],
    },
    {
      module: 'ResourceCenter', section: 'resource-center', title: 'Resource Center',
      steps: [
        'Select Resource Center in the Content menu.',
        'Create a resource or select an existing item to edit its content and attachments.',
        'Use the existing save, preview, and publishing controls when the resource is ready.',
      ],
    },
    {
      module: 'Promotions', section: 'promo-codes', title: 'Promo Codes',
      steps: ['Select Promo Codes under Promotion to review your codes.',
        'Open Promo Code Dashboard to review how the codes are used.'],
    },
    {
      module: 'Spotlight', section: 'spotlight', title: 'Spotlight',
      steps: ['Select Spotlight in the Marketing menu.', 'Choose an item to review its details.'],
    },
  ];
  readonly guideTopics = computed(() =>
    this.guides.filter(topic => this.operations.hasModuleAccess(topic.module)));
  readonly guideStart = computed(() => {
    const section = this.selectedSection() === 'promo-discounts' ? 'promo-codes' : this.selectedSection();
    return this.guideTopics().find(topic => topic.section === section)?.title ?? '';
  });
}
