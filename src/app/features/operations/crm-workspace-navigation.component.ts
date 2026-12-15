import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Component, effect, inject, input, output, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { CampaignOrganizationLookupComponent } from './campaign-organization-lookup.component';
import { CrmSupportService } from './crm-support.service';

@Component({
  selector: 'app-crm-workspace-navigation',
  imports: [ButtonModule, TabModule, CampaignOrganizationLookupComponent],
  templateUrl: './crm-workspace-navigation.component.html',
  styleUrl: './crm-workspace-navigation.component.css',
})
export class CrmWorkspaceNavigationComponent {
  readonly organizationId = input('');
  readonly active = input('overview');
  readonly organizationSelected = output<string>();
  readonly name = signal('');
  private readonly router = inject(Router);
  private readonly service = inject(CrmSupportService);
  readonly tabs = [
    { key: 'overview', text: 'Overview', iconCss: 'bi bi-bar-chart', path: '' },
    { key: 'outreach', text: 'Outreach', iconCss: 'bi bi-envelope', path: 'email-marketing' },
    { key: 'activity', text: 'Support Activity', iconCss: 'bi bi-clock-history', path: 'activity' },
  ];
  constructor() {
    effect(onCleanup => {
      const id = this.organizationId();
      this.name.set('');
      if (!id) return;
      const request = this.service.context(id).subscribe({
        next: context => { if (context.organization.organization_id === id) this.name.set(context.organization.name); },
        error: () => {},
      });
      onCleanup(() => request.unsubscribe());
    });
  }
  private readonly outreachRoutes: Record<string, string> = {
    outreach: 'email-marketing',
    social: 'socialplatforms',
    contacts: 'contacts',
    groups: 'contact-groups',
    communications: 'email-marketing',
  };

  get index(): number {
    const key = this.outreachRoutes[this.active()] ? 'outreach' : this.active();
    return Math.max(0, this.tabs.findIndex(tab => tab.key === key));
  }
  navigate(organization: string, key = this.active()): void {
    const outreachPath = this.outreachRoutes[key];
    const tab = this.tabs.find(item => item.key === key) ?? this.tabs[1];
    if (!organization || key === 'overview') {
      void this.router.navigate(['/operations/crm'], { queryParams: { view: outreachPath ? key : tab.key, organization: organization || null } });
    } else {
      void this.router.navigate(['/operations/crm', organization, outreachPath ?? tab.path]);
    }
  }
  selectTab(index: number): void {
    const tab = this.tabs[index];
    if (tab && index !== this.index) this.navigate(this.organizationId(), tab.key);
  }
}
