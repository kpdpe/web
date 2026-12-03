import { Injectable, inject } from '@angular/core';
import { ApiClientService } from '../../core/api/api-client.service';
import { CrmSupportDetails } from '../../core/auth/crm-support-context';
import { map, timeout } from 'rxjs';
import { assertApiSuccess } from '../../core/api/api-response';
import { CrmInventory, CrmOverview, validateCrmInventory, validateCrmOverview } from './crm-platform.model';

@Injectable({ providedIn: 'root' })
export class CrmSupportService {
  private readonly api = inject(ApiClientService);
  overview(filters: Record<string, string>) {
    return this.api.get<CrmOverview>('/operations/campaigns?' + new URLSearchParams({ ...filters, operation: 'crm-overview' }))
      .pipe(timeout(30000), map(assertApiSuccess), map(validateCrmOverview));
  }
  inventory(filters: Record<string, string>) {
    return this.api.get<CrmInventory>('/operations/campaigns?' + new URLSearchParams({ ...filters, operation: 'crm-inventory' }))
      .pipe(timeout(30000), map(assertApiSuccess), map(value => validateCrmInventory(value, filters['organization_id'])));
  }
  contactRead(organization: string, contact: string, section: '' | 'notes' | 'groups' = '') {
    return this.api.post<unknown, object>('/operations/campaigns', {
      operation: 'crm-editor', organization_id: organization, mutation_id: crypto.randomUUID(), method: 'GET',
      path: `/organization/${organization}/crm/contacts/${contact}${section ? '/' + section : ''}`, body: null,
    }).pipe(timeout(30000), map(assertApiSuccess));
  }
  context(organization: string) {
    return this.api.get<CrmSupportDetails>('/operations/campaigns?operation=crm-context&organization_id=' + encodeURIComponent(organization));
  }
  activity(organization: string, cursor = '') {
    return this.api.get<{ items: Record<string, unknown>[]; next_cursor: string }>('/operations/campaigns?operation=crm-support-activity&organization_id=' + encodeURIComponent(organization) + '&cursor=' + encodeURIComponent(cursor));
  }
  note(organization: string, note: string, caseReference: string) {
    return this.api.post('/operations/campaigns', { operation: 'crm-support-note', organization_id: organization, note, case_reference: caseReference, mutation_id: crypto.randomUUID() });
  }
  authorizeExport(organization: string) {
    return this.api.post('/operations/campaigns', { operation: 'crm-export', organization_id: organization, mutation_id: crypto.randomUUID() });
  }
}
