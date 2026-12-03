import { Injectable, inject } from '@angular/core';
import { EMPTY, defer, expand, map, reduce, tap, timeout } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { assertApiSuccess } from '../../core/api/api-response';
import { PromoSnapshot, validatePromoPage } from './promo-dashboard.model';
@Injectable({ providedIn: 'root' })
export class PromoDashboardService {
  private readonly api = inject(ApiClientService);
  load(onPage?: (pages: number) => void, inventoryOnly = false, organizationId = '00000000-0000-0000-0000-000000000000') {
    return defer(() => {
      const visited = new Set<string>();
      let pages = 0;
      const read = (cursor = '') =>
        this.api
          .get<PromoSnapshot>(
            '/operations/promo-discounts' + (inventoryOnly ? '?view=codes&organization_id=' + encodeURIComponent(organizationId) : cursor ? '?cursor=' + encodeURIComponent(cursor) : ''),
          )
          .pipe(
            timeout(30000),
            map(assertApiSuccess),
            map(validatePromoPage),
            tap(() => onPage?.(++pages)),
          );
      return read().pipe(
        expand((page) => {
          if (!page.next_cursor) return EMPTY;
          if (visited.has(page.next_cursor) || visited.size >= 10000)
            throw new Error('Incomplete dashboard. Narrow the server report or retry.');
          visited.add(page.next_cursor);
          return read(page.next_cursor);
        }, 1),
        reduce((all: PromoSnapshot | null, page) => {
          if (!all) return page;
          if (all.as_of !== page.as_of || all.time_zone !== page.time_zone)
            throw new Error('Dashboard changed during loading. Retry.');
          return {
            ...all,
            transactions: [...all.transactions, ...page.transactions],
            benefits: [...all.benefits, ...page.benefits],
            next_cursor: page.next_cursor,
          };
        }, null),
        map((snapshot) => {
          if (!snapshot) throw new Error('Missing dashboard response.');
          return {
            ...snapshot,
            transactions: [
              ...new Map(
                snapshot.transactions.map((row) => [
                  [row.record_kind ?? 'platform_fee', row.id, row.promo_id].join(':'),
                  row,
                ]),
              ).values(),
            ],
            benefits: [
              ...new Map(
                snapshot.benefits.map((row) => [row.OrganizationID + ':' + row.PromoCodeID, row]),
              ).values(),
            ],
          };
        }),
      );
    });
  }
}
