import { Observable, of, switchMap } from 'rxjs';
import { ApiClientService } from './api-client.service';

export function runSqlQuery<T extends { readonly execution_status?: string }>(
  api: ApiClientService,
  sql: string,
): Observable<T> {
  return api
    .post<string, { sql_statement: string; data_source: string }>('data/sql/trigger', {
      sql_statement: sql,
      data_source: 'postgres',
    })
    .pipe(switchMap((executionKey) => pollSqlResult<T>(api, executionKey)));
}

function pollSqlResult<T extends { readonly execution_status?: string }>(
  api: ApiClientService,
  executionKey: string,
): Observable<T> {
  return api
    .get<T>(`data/sql/${executionKey}/result`)
    .pipe(
      switchMap((response) =>
        response?.execution_status === 'running'
          ? pollSqlResult<T>(api, executionKey)
          : of(response),
      ),
    );
}
