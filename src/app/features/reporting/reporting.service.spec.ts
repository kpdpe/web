import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ReportingService } from './reporting.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { appEnvironment } from '../../core/config/app-environment';

describe('Reporting execution contract', () => {
  let service: ReportingService;
  let http: HttpTestingController;
  const api = { post: vi.fn(), get: vi.fn() };
  beforeEach(() => {
    api.post.mockReset();
    api.get.mockReset();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ApiClientService, useValue: api },
      ],
    });
    service = TestBed.inject(ReportingService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => {
    http.verify();
    vi.useRealTimers();
  });

  it('uses the authenticated organization path and only submits dates', () => {
    api.post.mockReturnValue(of({}));
    service.getChannelActivities('north/a','2026-01-01','2026-02-28').subscribe();
    expect(api.post).toHaveBeenCalledExactlyOnceWith('organization/north%2Fa/subscription/summary/channel/activity',
      {start_date_time:'2026-01-01', end_date_time:'2026-02-28'});
  });
  it('uses the dedicated authenticated sample route without a client tenant', () => {
    api.post.mockReturnValue(of({}));
    service.getChannelActivities('ignored','2026-01-01','2026-02-28',true).subscribe();
    expect(api.post).toHaveBeenCalledExactlyOnceWith('data/sample/channel/activity',
      {start_date_time:'2026-01-01',end_date_time:'2026-02-28'});
  });
  it('loads the complete organization campaign list used by Web reporting', () => {
    const campaigns = [
      { qrcode_id: 'open-campaign', campaign: 'Current campaign' },
      { qrcode_id: 'closed-campaign', campaign: 'Past campaign' },
    ];
    api.get.mockReturnValue(of(campaigns));
    const received = vi.fn();

    service.getCampaigns('organization-one').subscribe(received);

    expect(api.get).toHaveBeenCalledExactlyOnceWith('organization/organization-one/campaigns/all');
    expect(received).toHaveBeenCalledWith(campaigns);
  });
  it('preserves the live SQL body and does not send an unsupported sample flag', () => {
    api.post.mockReturnValue(of('execution-key'));
    api.get.mockReturnValue(of({ execution_status: 'completed', data_set: [] }));
    service.runSql('SELECT 1').subscribe();
    expect(api.post).toHaveBeenCalledWith('data/sql/trigger', {
      sql_statement: 'SELECT 1',
      data_source: 'postgres',
    });
    expect(api.get).toHaveBeenCalledWith('data/sql/execution-key/result');
  });

  it('sends both sample requests to the configured sample endpoint, never the live client', () => {
    service.runSql('SELECT 1', true).subscribe();
    const baseUrl = appEnvironment.apiBaseUrl.replace(/\/$/, '');
    const trigger = http.expectOne(`${baseUrl}/data/sample/trigger`);
    expect(trigger.request.body).toEqual({ sql_statement: 'SELECT 1', data_source: 'postgres' });
    trigger.flush('sample-key');
    http
      .expectOne(`${baseUrl}/data/sample/sample-key/result`)
      .flush({ execution_status: 'completed', data_set: [] });
    expect(api.post).not.toHaveBeenCalled();
    expect(api.get).not.toHaveBeenCalled();
  });


  it.each([400, 404])('waits for a sample result cache entry after HTTP %s', (status) => {
    vi.useFakeTimers();
    const received = vi.fn();
    const failed = vi.fn();
    service.runSql('SELECT 1', true).subscribe({ next: received, error: failed });
    const baseUrl = appEnvironment.apiBaseUrl.replace(/\/$/, '');
    http.expectOne(baseUrl + '/data/sample/trigger').flush('sample-key');
    const resultUrl = baseUrl + '/data/sample/sample-key/result';
    http.expectOne(resultUrl).flush(
      { Status: status, Message: 'Command result was not found.' },
      { status, statusText: 'Result pending' },
    );
    expect(failed).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    http.expectOne(resultUrl).flush({ execution_status: 'completed', data_set: [{ total: 42 }] });
    expect(received).toHaveBeenCalledWith({ execution_status: 'completed', data_set: [{ total: 42 }] });
    expect(failed).not.toHaveBeenCalled();
  });

  it('does not retry an unrelated bad request', () => {
    const failed = vi.fn();
    service.runSql('SELECT 1', true).subscribe({ error: failed });
    const baseUrl = appEnvironment.apiBaseUrl.replace(/\/$/, '');
    http.expectOne(baseUrl + '/data/sample/trigger').flush('sample-key');
    http.expectOne(baseUrl + '/data/sample/sample-key/result').flush(
      { Message: 'Invalid query.' }, { status: 400, statusText: 'Bad Request' },
    );
    expect(failed).toHaveBeenCalledOnce();
  });


  it('does not export partial donations when a later page lacks results', () => {
    api.post.mockReturnValue(of('key'));
    api.get.mockReturnValueOnce(of({execution_status:'completed',data_set:Array.from({length:50},(_,id)=>({id}))}))
      .mockReturnValueOnce(of({execution_status:'completed'}));
    const next=vi.fn(), error=vi.fn();
    service.runSqlPaged('SELECT * FROM transactionreport',false,true).subscribe({next,error});
    expect(next).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledOnce();
  });

  it('combines every sample batch without truncating report rows', () => {
    const received = vi.fn();
    service.runSqlPaged('SELECT * FROM transactionreport;', true).subscribe(received);
    const baseUrl = appEnvironment.apiBaseUrl.replace(/\/$/, '');
    const first = http.expectOne(baseUrl + '/data/sample/trigger');
    expect(first.request.body.sql_statement).toContain('LIMIT 50 OFFSET 0');
    first.flush('page-one');
    const rows = Array.from({ length: 50 }, (_, id) => ({ id }));
    http.expectOne(baseUrl + '/data/sample/page-one/result').flush({ execution_status: 'completed', data_set: rows });
    const second = http.expectOne(baseUrl + '/data/sample/trigger');
    expect(second.request.body.sql_statement).toContain('LIMIT 50 OFFSET 50');
    second.flush('page-two');
    http.expectOne(baseUrl + '/data/sample/page-two/result').flush({ execution_status: 'completed', data_set: [{ id: 50 }] });
    expect(received).toHaveBeenCalledExactlyOnceWith({ execution_status: 'completed', data_set: [...rows, { id: 50 }] });
  });

  it('delays polling and cancels the next poll when unsubscribed', () => {
    vi.useFakeTimers();
    api.post.mockReturnValue(of('key'));
    api.get.mockReturnValue(of({ execution_status: 'running' }));
    const subscription = service.runSql('SELECT 1').subscribe();
    expect(api.get).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(999);
    expect(api.get).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(api.get).toHaveBeenCalledTimes(2);
    subscription.unsubscribe();
    vi.advanceTimersByTime(10000);
    expect(api.get).toHaveBeenCalledTimes(2);
  });

  it('bounds a running report instead of polling forever', () => {
    vi.useFakeTimers();
    api.post.mockReturnValue(of('key'));
    api.get.mockReturnValue(of({ execution_status: 'running' }));
    const error = vi.fn();
    service.runSql('SELECT 1').subscribe({ error });
    vi.advanceTimersByTime(60000);
    expect(api.get).toHaveBeenCalledTimes(60);
    expect(error).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'Report execution timed out.' }),
    );
  });

  it('surfaces a failed execution as an error rather than an empty successful report', () => {
    api.post.mockReturnValue(of('key'));
    api.get.mockReturnValue(of({ execution_status: 'failed' }));
    const next = vi.fn();
    const error = vi.fn();
    service.runSql('SELECT 1').subscribe({ next, error });
    expect(next).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledOnce();
  });
});
