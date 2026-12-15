import { Component, computed, effect, inject, output, signal } from '@angular/core';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { CampaignOrganizationLookupComponent } from './campaign-organization-lookup.component';
import { ReportingPage } from '../reporting/reporting.page';
@Component({
  selector: 'app-organization-reporting',
  imports: [CampaignOrganizationLookupComponent, ReportingPage],
  templateUrl: './organization-reporting.component.html',
  styleUrl: './organization-reporting.component.css',
})
export class OrganizationReportingComponent {
  private readonly access = inject(OperationsAccessService);
  readonly selectedOrganization = signal('');
  readonly permitted = computed(() => this.access.access().allowed);
  readonly canChooseOrganization = computed(() => { const access = this.access.access(); return access.allowed && (access.is_platform_operator || access.can_delegate); });
  readonly organizationId = computed(() => this.permitted() ? (this.canChooseOrganization() ? this.selectedOrganization() : this.access.access().organization_id) : '');
  readonly organizationChanged = output<string>();
  constructor() { effect(() => this.organizationChanged.emit(this.organizationId())); }
  selectOrganization(id: string): void { if (this.canChooseOrganization()) this.selectedOrganization.set(id); }
}
