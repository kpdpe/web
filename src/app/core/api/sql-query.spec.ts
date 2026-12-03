import { firstValueFrom, of, Subject, throwError } from 'rxjs';
import { ApiClientService } from './api-client.service';
import { runSqlQuery } from './sql-query';

describe('shared SQL transport', () => {
  it('polls the returned execution key and preserves the caller query', async () => {
    const post = vi.fn(() => of('execution-key'));
    const result = { execution_status: 'complete', data_set: [{ id: 'row' }] };
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ execution_status: 'running' }))
      .mockReturnValueOnce(of(result));
    const api = { post, get } as unknown as ApiClientService;
    expect(await firstValueFrom(runSqlQuery(api, 'select authorized_rows'))).toBe(result);
    expect(post).toHaveBeenCalledWith('data/sql/trigger', {
      sql_statement: 'select authorized_rows',
      data_source: 'postgres',
    });
    expect(get).toHaveBeenCalledTimes(2);
    expect(get).toHaveBeenLastCalledWith('data/sql/execution-key/result');
  });
  it('propagates transport errors without losing the original error', async () => {
    const error = new Error('failed');
    const api = { post: () => throwError(() => error) } as unknown as ApiClientService;
    await expect(firstValueFrom(runSqlQuery(api, 'query'))).rejects.toBe(error);
  });
  it('cancels the in-flight poll when the caller unsubscribes', () => {
    const pending = new Subject<{ execution_status: string }>();
    const api = { post: () => of('key'), get: () => pending } as unknown as ApiClientService;
    const subscription = runSqlQuery(api, 'query').subscribe();
    expect(pending.observed).toBe(true);
    subscription.unsubscribe();
    expect(pending.observed).toBe(false);
  });
});
