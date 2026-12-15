import { getCampaignIntakeSettings } from '../../shared/teams/campaign-admin-api';
export { arrayFromApi } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { EMPTY, Observable, catchError, expand, of, reduce, switchMap, throwError, timer } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { appEnvironment } from '../../core/config/app-environment';

export interface SqlReportResponse {
  readonly execution_status?: string;
  readonly data_set?: readonly Record<string, unknown>[];
}

export interface ReportCampaign {
  readonly has_intake_version?: boolean;
  readonly has_additional_information?: boolean;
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

  campaignIntake(id: string) {
    return getCampaignIntakeSettings(this.api, encodeURIComponent(id));
  }

  getCampaignAdditionalInformation(campaignId: string, cursor = ''): Observable<unknown> {
    return this.api.get<unknown>(
      'campaign/' + encodeURIComponent(campaignId) + '/additional-information/responses?cursor=' + encodeURIComponent(cursor),
    );
  }

  getOrganizationProfile(organizationId: string): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(`organization/${encodeURIComponent(organizationId)}/profile`);
  }

  getCampaigns(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${encodeURIComponent(organizationId)}/campaigns/all`);
  }

  runSql(sql: string, isSampleData = false): Observable<SqlReportResponse> {
    const sampleBaseUrl = appEnvironment.sampleReporting?.apiBaseUrl ? appEnvironment.apiBaseUrl.replace(/\/$/, '') : undefined;
    if (isSampleData && !sampleBaseUrl)
      return throwError(() => new Error('Sample reporting is not configured.'));
    const body = { sql_statement: sql, data_source: 'postgres' };
    // Use the authenticated application origin. The dedicated route selects only the sample dataset.
    const request = isSampleData
      ? this.http.post<string>(`${sampleBaseUrl}/data/sample/trigger`, body)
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

  runSqlPaged(sql: string, isSampleData = false, requireRows = false): Observable<SqlReportResponse> {
    const pageSize = 50;
    const statement = sql.trim().replace(/;+$/, '');
    const loadPage = (page: number) => this.runSql(
      `SELECT * FROM (${statement}) AS report_page ORDER BY to_jsonb(report_page)::text LIMIT ${pageSize} OFFSET ${page * pageSize}`,
      isSampleData,
    );
    // Keep each cached execution below the backend item-size limit without truncating exports.
    return loadPage(0).pipe(
      expand((response, index) =>
        (response.data_set?.length ?? 0) === pageSize ? loadPage(index + 1) : EMPTY,
        1,
      ),
      reduce((combined: SqlReportResponse, response) => {
        if(requireRows && !Array.isArray(response.data_set)) throw new Error('Missing transaction page');
        return {
        execution_status: 'completed',
        data_set: [...(combined.data_set ?? []), ...(response.data_set ?? [])],
        };
      }, { execution_status: 'completed', data_set: [] }),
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
    if (!appEnvironment.sampleReporting?.organizationId) return throwError(() => new Error('Sample reporting is not configured.'));
    return this.api.post<Record<string, unknown>, typeof body>('data/sample/channel/activity', body);
  }

  private pollSqlResult(
    executionKey: string,
    sampleBaseUrl?: string,
    attempt = 0,
  ): Observable<SqlReportResponse> {
    const path = `data/${sampleBaseUrl ? 'sample' : 'sql'}/${encodeURIComponent(executionKey)}/result`;
    const request = sampleBaseUrl
      ? this.http.get<SqlReportResponse>(`${sampleBaseUrl}/${path}`)
      : this.api.get<SqlReportResponse>(path);
    return request.pipe(
      // The asynchronous worker may not have created its result cache entry yet.
      // Only retry this exact pending-result response; other HTTP errors must surface.
      catchError((error: unknown) => {
        const resultPending = error instanceof HttpErrorResponse
          && (error.status === 400 || error.status === 404)
          && error.error?.Message === 'Command result was not found.';
        return resultPending
          ? of<SqlReportResponse>({ execution_status: 'running' })
          : throwError(() => error);
      }),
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
