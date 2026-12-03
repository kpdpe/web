import { PromoDashboardComponent } from './promo-dashboard.component';
import { Component, computed, inject, signal } from '@angular/core';
import { SpotlightListComponent } from '../operations/spotlight-list.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarketingEmailsPage } from '../operations/marketing-emails.page';
import { ResourceEditorPage } from '../resources/resource-editor.page';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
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
  private readonly operations = inject(OperationsAccessService);
  readonly allowed = computed(() => {
    const access = this.operations.access();
    return access.allowed && (access.can_delegate || access.is_platform_operator);
  });
  readonly selectedSection = signal<
    'marketing-emails' | 'resource-center' | 'spotlight' | 'promo-discounts' | 'promo-codes'
  >(
    inject(ActivatedRoute).snapshot.queryParamMap.get('section') === 'spotlight'
      ? 'spotlight'
      : 'marketing-emails',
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
  readonly guideTopics: readonly GuideTopic[] = [
    {
      title: 'Marketing Email',
      steps: [
        'Select Marketing Emails in the Content menu.',
        'Choose a published newsletter, sender, and audience, then preview eligible recipients.',
        'Follow the existing test and confirmation steps before sending or scheduling an email.',
      ],
    },
    {
      title: 'Resource Center',
      steps: [
        'Select Resource Center in the Content menu.',
        'Create a resource or select an existing item to edit its content and attachments.',
        'Use the existing save, preview, and publishing controls when the resource is ready.',
      ],
    },
  ];
}
