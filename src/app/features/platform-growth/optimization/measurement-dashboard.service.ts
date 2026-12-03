import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { ApiClientService } from '../../../core/api/api-client.service';
import { appEnvironment } from '../../../core/config/app-environment';
import { MeasurementCriteria, MeasurementDashboard, validateDashboard } from './measurement-dashboard.model';

@Injectable({ providedIn: 'root' })
export class MeasurementDashboardService {
  private readonly api = inject(ApiClientService);
  readonly runway = appEnvironment.apiBaseUrl.replace(/\/$/, '').split('/').pop() ?? '';

  read(criteria: MeasurementCriteria) {
    const query = new URLSearchParams({ start: String(criteria.start), end: String(criteria.end) });
    if (criteria.organization) query.set('organization_id', criteria.organization);
    if (criteria.campaign) query.set('campaign_id', criteria.campaign);
    return this.api.get<MeasurementDashboard>('operations/measurement-dashboard?' + query).pipe(
      map(response => validateDashboard(response, criteria, this.runway)),
    );
  }
}
