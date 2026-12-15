export { arrayFromApi } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, switchMap, throwError, timer } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { appEnvironment } from '../../core/config/app-environment';

export interface SqlReportResponse {
  readonly execution_status?: string;
  readonly data_set?: readonly Record<string, unknown>[];
}

export interface ReportCampaign {
  readonly qrcode_id?: string;
  readonly campaign_id?: string;
  readonly id?: string;
  readonly campaign?: string;
  readonly name?: string;
}

@Injectable({ providedIn: 'root' })
export class ReportingService {
  constructor(
    private readonly api: ApiClientService,
    private readonly http: HttpClient,
  ) {}

  getCampaignAdditionalInformation(campaignId: string, cursor = ''): Observable<unknown> {
    return this.api.get<unknown>(
      'campaign/' + encodeURIComponent(campaignId) + '/additional-information/responses?cursor=' + encodeURIComponent(cursor),
    );
  }

  getCampaigns(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${encodeURIComponent(organizationId)}/campaigns/all`);
  }

  runSql(sql: string, isSampleData = false): Observable<SqlReportResponse> {
    const sampleBaseUrl = appEnvironment.sampleReporting?.apiBaseUrl.replace(/\/$/, '');
    if (isSampleData && !sampleBaseUrl)
      return throwError(() => new Error('Sample reporting is not configured.'));
    const body = { sql_statement: sql, data_source: 'postgres' };
    // Web selects a separate endpoint for sample reports, not a sample body flag.
    const request = isSampleData
      ? this.http.post<string>(`${sampleBaseUrl}/data/sql/trigger`, body)
      : this.api.post<string, typeof body>('data/sql/trigger', body);
    return request.pipe(
      switchMap((executionKey) => {
        if (typeof executionKey !== 'string' || !executionKey.trim()) {
          return throwError(() => new Error('Report execution was not started.'));
        }
        return this.pollSqlResult(executionKey, isSampleData ? sampleBaseUrl : undefined);
      }),
    );
  }

  getChannelActivities(
    organizationId: string,
    startDate: string,
    endDate: string,
    isSampleData = false,
  ): Observable<Record<string, unknown>> {
    const path = `organization/${encodeURIComponent(organizationId)}/subscription/summary/channel/activity`;
    const body = { start_date_time: startDate, end_date_time: endDate };
    if (!isSampleData) return this.api.post<Record<string, unknown>, typeof body>(path, body);
    const baseUrl = appEnvironment.sampleReporting?.apiBaseUrl.replace(/\/$/, '');
    if (!baseUrl) return throwError(() => new Error('Sample reporting is not configured.'));
    return this.http.post<Record<string, unknown>>(`${baseUrl}/${path}`, body);
  }

  private pollSqlResult(
    executionKey: string,
    sampleBaseUrl?: string,
    attempt = 0,
  ): Observable<SqlReportResponse> {
    const path = `data/sql/${encodeURIComponent(executionKey)}/result`;
    const request = sampleBaseUrl
      ? this.http.get<SqlReportResponse>(`${sampleBaseUrl}/${path}`)
      : this.api.get<SqlReportResponse>(path);
    return request.pipe(
      switchMap((response) => {
        if (response?.execution_status === 'running') {
          if (attempt >= 59) return throwError(() => new Error('Report execution timed out.'));
          return timer(1000).pipe(
            switchMap(() => this.pollSqlResult(executionKey, sampleBaseUrl, attempt + 1)),
          );
        }
        if (!response || response.execution_status === 'failed') {
          return throwError(() => new Error('Report execution failed.'));
        }
        return of(response);
      }),
    );
  }
}
