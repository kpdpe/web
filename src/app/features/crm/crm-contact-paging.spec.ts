import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of, Subject, toArray } from 'rxjs';
import { completeContactPage, contactCsv, contactPage } from './crm-contact-paging';

describe('bounded contact pages', () => {
  it('continues a search past empty batches and preserves all filters', async () => {
    const read = vi.fn()
      .mockReturnValueOnce(of({ items: [], page_complete: false, continue_cursor: 'scan-2', examined: 100 }))
      .mockReturnValueOnce(of({ items: [{ contact_id: 'late-match' }], page_complete: true, next_cursor: '', examined: 150 }));
    const query = { page_size: 20, search: 'Ada', group_ids: ['group-a', 'group-b'], sort: 'email', direction: 'descending' };
    const pages = await firstValueFrom(completeContactPage(query, read).pipe(toArray()));
    expect(pages[0].page_complete).toBe(false);
    expect(pages[1].items[0]['contact_id']).toBe('late-match');
    expect(read.mock.calls[1][0]).toEqual({ ...query, cursor: 'scan-2' });
  });
  it('stops fetching when the caller cancels or changes scope', () => {
    const pending = new Subject<unknown>();
    const read = vi.fn(() => pending);
    const subscription = completeContactPage({ page_size: 20 }, read).subscribe();
    subscription.unsubscribe();
    expect(pending.observed).toBe(false);
    pending.next({ items: [], page_complete: false, continue_cursor: 'next', examined: 100 });
    expect(read).toHaveBeenCalledTimes(1);
  });
  it('rejects a legacy whole-list response and malformed continuation', () => {
    expect(() => contactPage([{ contact_id: 'one' }])).toThrow('paging');
    expect(() => contactPage({ items: [], page_complete: false })).toThrow('continuation');
  });
  it('does not fetch the next visible page automatically', async () => {
    const read = vi.fn(() => of({ items: [{ contact_id: 'one' }], page_complete: true, next_cursor: 'page-2', examined: 20 }));
    const pages = await firstValueFrom(completeContactPage({ page_size: 20 }, read).pipe(toArray()));
    expect(pages).toHaveLength(1);
    expect(read).toHaveBeenCalledTimes(1);
    expect(pages[0].next_cursor).toBe('page-2');
  });
  it('exports all supplied rows with quoting, date formatting and formula protection', async () => {
    const blob = contactCsv([
      { contact_id: 'b', first_name: '=HYPERLINK("bad")', last_name: 'Two', email: 'b@example.org', dob: '2000-01-02T00:00:00Z' },
      { contact_id: 'a', first_name: 'Ada, "A"', last_name: 'One', email: 'a@example.org', dob: '0001-01-01' },
    ], 'email');
    const text = await blob.text();
    expect(text).toContain('"FirstName","LastName"');
    expect(text).toContain('"Ada, ""A"""');
    expect(text).toContain("\"'=HYPERLINK");
    expect(text).toContain('"1/2/2000"');
    expect(text.indexOf('a@example.org')).toBeLessThan(text.indexOf('b@example.org'));
    expect(text).not.toContain('0001-01-01');
  });
});
