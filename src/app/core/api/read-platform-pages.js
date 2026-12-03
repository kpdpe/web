import { EMPTY, defer, expand, map, reduce, timeout } from 'rxjs';
/** No partial totals: fail the entire read if any page fails or changes environment. */
export function readPlatformPages(read, key) {
    return defer(() => {
        const cursors = new Set();
        let runway = '';
        const page = (cursor = '') => read(cursor).pipe(timeout(30_000), map((value) => {
            if (runway && runway !== value.runway)
                throw new Error('Platform environment changed. Refresh and retry.');
            runway = value.runway;
            return value;
        }));
        return page().pipe(expand((value) => {
            if (!value.next_cursor)
                return EMPTY;
            if (cursors.has(value.next_cursor) || cursors.size >= 500)
                throw new Error('Platform results are incomplete. Please retry.');
            cursors.add(value.next_cursor);
            return page(value.next_cursor);
        }, 1), reduce((rows, value) => [...rows, ...value.items], []), map((rows) => [...new Map(rows.map((row) => [key(row), row])).values()]));
    });
}
