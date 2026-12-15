import { EMPTY, Observable, defer, expand, filter, map, switchMap, take, timeout, timer } from 'rxjs';

interface PendingCheck {
  pending?: boolean;
  record_id?: string;
  organization_id?: string;
  record_type?: string;
}

/** Only explicit pending responses continue. Errors never retry an uncertain deletion. */
export function completeChannelRemoval<T>(
  request: () => Observable<T & PendingCheck>,
  target: { record_id: string; organization_id: string; record_type: string },
): Observable<T> {
  const read = () => defer(request).pipe(timeout(30_000), map(value => {
    if (value.pending === true && (
      value.record_id !== target.record_id || value.organization_id !== target.organization_id ||
      value.record_type !== target.record_type
    )) throw new Error('The deletion check context changed. Close this dialog and retry.');
    return value;
  }));
  return read().pipe(
    expand(value => value.pending === true ? timer(1000).pipe(switchMap(read)) : EMPTY, 1),
    filter(value => value.pending !== true),
    take(1),
  );
}
