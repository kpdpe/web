import { inject as injectVisibility } from '@angular/core';
import { OperationsAccessService as VisibilityService } from '../../core/auth/operations-access.service';
import {
  Component,
  computed,
  input,
  output,
  signal,
  effect,
  inject,
  TemplateRef,
} from '@angular/core';
import { CurrencyPipe, NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Opportunity } from './business-development.model';
import { opportunityOverview, activityTime } from './opportunity-overview.model';
import { organizationDate } from '../../shared/ui/organization-date';
import { OperationsService } from './operations.service';

@Component({
  selector: 'app-opportunity-overview',
  imports: [CurrencyPipe, NgTemplateOutlet, RouterLink, ButtonModule],
  templateUrl: './opportunity-overview.component.html',
  styleUrl: './opportunity-overview.component.css',
})
export class OpportunityOverviewComponent {
  readonly moduleVisibility = injectVisibility(VisibilityService);
  readonly row = input.required<Opportunity>();
  readonly self = input.required<string>();
  readonly now = input.required<number>();
  readonly history = input.required<TemplateRef<unknown>>();
  readonly edit = output<string>();
  readonly back = output<void>();
  readonly data = computed(() => opportunityOverview(this.row(), this.now(), this.self()));
  readonly date = organizationDate;
  readonly time = activityTime;
  readonly tabs = ['All Activity', 'Internal Notes', 'Change History'];
  readonly tab = signal(0);
  readonly limit = signal(10);
  readonly events = computed(() =>
    this.data().events.filter((item) => this.tab() !== 1 || item.event.note?.trim()),
  );
  readonly account = signal('');
  readonly copied = signal('');
  private readonly api = inject(OperationsService);
  constructor() {
    effect((onCleanup) => {
      const id = this.row().linked_account_id;
      this.account.set(id ? 'Loading organization…' : 'No linked account');
      if (!id) return;
      const sub = this.api.getPlatformAccount(id).subscribe({
        next: (account) =>
          this.account.set(account.name || account.legal_name || 'Linked organization'),
        error: () => this.account.set('Linked account · Name unavailable'),
      });
      onCleanup(() => sub.unsubscribe());
    });
  }
  async copy() {
    try {
      await navigator.clipboard.writeText(this.row().record_id);
      this.copied.set('Copied');
    } catch {
      this.copied.set('Select the opportunity ID to copy it manually.');
    }
  }
}
