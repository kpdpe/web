import { of, switchMap } from 'rxjs';
export function runSqlQuery(api, sql) {
    return api
        .post('data/sql/trigger', {
        sql_statement: sql,
        data_source: 'postgres',
    })
        .pipe(switchMap((executionKey) => pollSqlResult(api, executionKey)));
}
function pollSqlResult(api, executionKey) {
    return api
        .get(`data/sql/${executionKey}/result`)
        .pipe(switchMap((response) => response?.execution_status === 'running'
        ? pollSqlResult(api, executionKey)
        : of(response)));
}
