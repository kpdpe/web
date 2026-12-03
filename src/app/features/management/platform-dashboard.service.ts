import { inject, Injectable } from '@angular/core';
import { ApiClientService } from '../../core/api/api-client.service';

export interface PlatformMetric {
  value: number | null;
  change: number | null;
  note: string;
}
export interface PlatformDashboard {
  environment: string;
  start: string;
  end: string;
  metrics: Record<string, PlatformMetric>;
  volume: { date: string; oneTime: number; recurring: number; pledges: number; unknown: number }[];
  revenue: { date: string; amount: number }[] | null;
  channels: { name: string; amount: number; percentage: number; color: string }[];
}

@Injectable({ providedIn: 'root' })
export class PlatformDashboardService {
  private readonly api = inject(ApiClientService);

  getDashboard(days: number) {
    // Deliberately accepts no organization ID or client-authored SQL.
    return this.api.get<PlatformDashboard>(`/operations/dashboard?days=${days}`);
  }
}
