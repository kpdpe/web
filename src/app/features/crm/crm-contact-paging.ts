import { EMPTY, Observable, expand, map, switchMap, timer } from 'rxjs';
import { assertApiSuccess, recordFromApi } from '../../core/api/api-response';
import { CONTACT_EXPORT_COLUMNS } from './crm-contact-csv';

export interface ContactPageQuery {
  page_size: number;
  cursor?: string;
  search?: string;
  group_ids?: string[];
  sort?: string;
  direction?: string;
}
export interface ContactPage {
  items: Record<string, unknown>[];
  page_complete: boolean;
  continue_cursor: string;
  next_cursor: string;
  examined: number;
}
export function contactPage(response: unknown): ContactPage {
  const value = recordFromApi<Record<string, unknown>>(assertApiSuccess(response));
  if (!Array.isArray(value['items']) || typeof value['page_complete'] !== 'boolean') {
    throw new Error('Contact paging is not available. Please retry after the backend update.');
  }
  const page = value as unknown as ContactPage;
  if (!page.page_complete && !page.continue_cursor) throw new Error('Contact search returned an invalid continuation.');
  return page;
}

/** Emit progress for bounded server work; cancellation unsubscribes the active HTTP call. */
export function completeContactPage(
  query: ContactPageQuery,
  read: (query: ContactPageQuery) => Observable<unknown>,
): Observable<ContactPage> {
  const scope = { ...query, group_ids: [...(query.group_ids || [])] };
  return read(scope).pipe(
    map(contactPage),
    expand(page => page.page_complete ? EMPTY : timer(100).pipe(
      switchMap(() => read({ ...scope, cursor: page.continue_cursor })), map(contactPage),
    ), 1),
  );
}

export function contactCsv(rows: readonly Record<string, unknown>[], sort = '', direction = 'ascending'): Blob {
  const ordered = [...rows];
  if (sort) ordered.sort((a, b) => {
    const result = String(a[sort] ?? '').toLowerCase().localeCompare(String(b[sort] ?? '').toLowerCase());
    return (direction === 'descending' ? -result : result) || String(a['contact_id']).localeCompare(String(b['contact_id']));
  });
  const cell = (value: unknown): string => {
    let text = String(value ?? '');
    if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  };
  const lines = [CONTACT_EXPORT_COLUMNS.map(column => cell(column.headerText)).join(',') + '\r\n'];
  for (const row of ordered) lines.push(CONTACT_EXPORT_COLUMNS.map(column => {
    let value = row[column.field!];
    if (column.field === 'dob') {
      const date = String(value ?? '').match(/^(\d{4})-(\d{2})-(\d{2})/);
      value = date && date[1] !== '0001' ? `${Number(date[2])}/${Number(date[3])}/${date[1]}` : '';
    }
    return cell(value);
  }).join(',') + '\r\n');
  return new Blob(['\ufeff', ...lines], { type: 'text/csv;charset=utf-8' });
}
