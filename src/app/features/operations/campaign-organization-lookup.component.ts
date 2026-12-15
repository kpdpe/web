import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { ActivatedRoute as ModuleRoute } from '@angular/router';
import { ChangeEventArgs, ComboBoxComponent, ComboBoxModule, FilteringEventArgs } from '@syncfusion/ej2-angular-dropdowns';
import { Subscription } from 'rxjs';
import { Component, ViewChild, computed, effect, inject, input, output, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';

@Component({
  selector: 'app-campaign-organization-lookup',
  imports: [FormsModule, ButtonModule, TextBoxModule, ComboBoxModule],
  templateUrl: './campaign-organization-lookup.component.html',
  styleUrl: './campaign-organization-lookup.component.css',
})
export class CampaignOrganizationLookupComponent {
  private readonly moduleRoute = inject(ModuleRoute, { optional: true });
  @ViewChild(ComboBoxComponent) private combo?: ComboBoxComponent;
  openSelector(): void { this.combo?.focusIn(); this.combo?.showPopup(); }
  readonly compact = input(false);
  readonly singleOrganization = input(false);
  readonly allowAll = input(false);
  readonly organizationId = input('');
  readonly organizationName = input('');
  readonly organizationFields = { text: 'label', value: 'organization_id' };
  private filterEvent?: FilteringEventArgs;
  // Keep the bound selection stable while asynchronous matches update the popup.
  readonly allOption = { organization_id: '', label: 'All authorized organizations' };
  readonly allOptions = computed(() => this.singleOrganization() ? [] : [this.allOption]);
  readonly options = computed(() => [...this.allOptions(), ...(this.organizationId() ? [{
    organization_id: this.organizationId(), label: this.organizationName() || this.organizationId(),
  }] : [])]);
  filterOrganizations(event: FilteringEventArgs): void {
    event.preventDefaultAction = true;
    this.filterEvent = event;
    event.updateData?.(this.allOptions());
    this.query = event.text;
    this.find();
  }
  chooseOrganization(event: ChangeEventArgs): void {
    // Data-source and route updates must not clear the operator's scope.
    if (event.isInteracted) this.selected.emit(event.value?.toString() || '');
  }
  readonly selected = output<string>();
  private readonly service = inject(CampaignService);
  private readonly sessions = inject(AuthSessionService);
  private readonly access = inject(OperationsAccessService);
  readonly permitted = computed(() => { const access = this.access.access(); return routeAllowed(access, this.moduleRoute?.snapshot?.data?.['operationsModules']); });
  readonly results = signal<{ organization_id: string; name: string; status_state: string }[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly searched = signal(false);
  private readonly search = signal({ text: '', revision: 0 });
  query = '';
  constructor() {
    effect(onCleanup => {
      const search = this.search();
      const session = this.sessions.session();
      const permitted = this.permitted();
      untracked(() => {
        this.results.set([]); this.loading.set(false); this.error.set(''); this.searched.set(false);
        if (!session || !permitted || search.text.length < 2) return;
        this.loading.set(true);
        let request: Subscription | undefined;
        const timer = setTimeout(() => {
        request = this.service.findPlatformCampaignOrganizations(search.text).subscribe({
          next: result => {
            if (!Array.isArray(result?.items)) { this.error.set('Organization lookup returned an incomplete response. Please retry.'); }
            else {
              this.results.set(result.items);
              if (this.compact()) this.filterEvent?.updateData?.([...this.allOptions(), ...result.items.map(row => ({
                ...row, label: row.name + ' · ' + row.organization_id,
              }))]);
            }
            this.loading.set(false); this.searched.set(true);
          },
          error: () => { this.error.set('Unable to find organizations. Please retry.'); this.loading.set(false); },
        });
        }, this.compact() ? 300 : 0);
        onCleanup(() => { clearTimeout(timer); request?.unsubscribe(); });
      });
    });
  }
  find(): void { this.search.update(value => ({ text: this.query.trim(), revision: value.revision + 1 })); }
}
