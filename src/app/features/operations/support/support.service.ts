import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../../../core/api/api-client.service';
import { SupportActivity, SupportFilters, SupportIncident, SupportPage, SupportSummary } from './support.models';

@Injectable({ providedIn: 'root' })
export class SupportService {
  private readonly api = inject(ApiClientService);
  private readonly base = '/operations/support';
  list(filters: SupportFilters, cursor = ''): Promise<SupportPage<SupportIncident>> {
    return this.get(filters.case_type === 'listener' ? 'incidents' : 'cases', { ...filters, runway: filters.runway ?? '', cursor });
  }
  create(body: Record<string, string>): Promise<SupportIncident> {
    return firstValueFrom(this.api.post<SupportIncident, object>(this.base + '/create', body));
  }
  summary(unified = true): Promise<SupportSummary> { return this.get(unified ? 'case-summary' : 'summary'); }
  detail(incidentId: string, generation = ''): Promise<SupportIncident> { return this.get('incident', { incident_id: incidentId, generation }); }
  activity(incidentId: string, cursor = ''): Promise<SupportPage<SupportActivity>> {
    return this.get('activity', { incident_id: incidentId, cursor });
  }
  assignee(accountId = ''): Promise<{ account_id: string; name: string }> {
    return this.get('assignee', { account_id: accountId });
  }
  update(incident: SupportIncident, action: string, value: string): Promise<SupportIncident> {
    return firstValueFrom(this.api.post<SupportIncident, object>(`${this.base}/update`, {
      incident_id: incident.incident_id, generation: incident.generation,
      version: incident.version, action, value,
    }));
  }
  private get<T>(operation: string, parameters: Record<string, string> = {}): Promise<T> {
    return firstValueFrom(this.api.get<T>(`${this.base}/${operation}?${new URLSearchParams(parameters)}`));
  }
}
