vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, {
  has: () => true,
  get: (_target, name) => name === 'then' ? undefined : class {},
}));
// These tests exercise inventory state; the browser verifies Syncfusion rendering.
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, {
  has: () => true,
  get: (_target, name) => name === 'then' ? undefined : class {},
}));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, {
  has: () => true,
  get: (_target, name) => name === 'then' ? undefined : class {},
}));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, {
  has: () => true,
  get: (_target, name) => name === 'then' ? undefined : class {},
}));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, {
  has: () => true,
  get: (_target, name) => name === 'then' ? undefined : class {},
}));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, {
  has: () => true,
  get: (_target, name) => name === 'then' ? undefined : class {},
}));
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Subject } from 'rxjs';
import { CampaignInventoryComponent } from './campaign-inventory.component';
import { CampaignInventoryPage, CREATION_PATHS, inventoryDefaults, validateInventory } from './campaign-inventory.model';
import { CampaignService } from '../campaign/campaign.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

const empty: CampaignInventoryPage = { items: [], total: 0, page: 1, page_size: 20, statuses: [], runway: 'dev', read_at: '2026-10-14T00:00:00Z' };
describe('Server campaign inventory', () => {
  it('defaults creation paths and missing created-date zones while preserving explicit values', () => {
    const format = CampaignInventoryComponent.prototype.formatDate;
    expect(format('2026-10-14T00:30:00Z', null)).toBe('Oct 13, 2026');
    expect(format('2026-10-14T00:30:00Z', 'UTC')).toBe('Oct 14, 2026 (UTC)');
    expect(format('2026-10-14T00:30:00Z', 'America/Los_Angeles')).toBe('Oct 13, 2026');
    expect(format('', null)).toBe('—');
    const source = CampaignInventoryComponent.prototype.source;
    const context = { sources: CREATION_PATHS } as CampaignInventoryComponent;
    expect(source.call(context, 'legacy_unknown')).toBe('Expert');
    expect(source.call(context, '')).toBe('Expert');
    expect(source.call(context, 'ai_guided')).toBe('AI Guided');
  });
  it('rejects partial and wrong-page responses', () => {
    expect(() => validateInventory({ ...empty, items: undefined! }, inventoryDefaults())).toThrow();
    expect(() => validateInventory({ ...empty, page: 2 }, inventoryDefaults())).toThrow();
    expect(validateInventory(empty, inventoryDefaults())).toBe(empty);
  });
  it('rejects records from a different selected organization', () => {
    const record = { record_id: 'id', record_type: 'campaign', organization_id: 'foreign' };
    expect(() => validateInventory({ ...empty, items: [record] } as CampaignInventoryPage, { ...inventoryDefaults(), organization_id: 'selected' })).toThrow();
  });
  it('cancels prior requests and clears results on permission revocation', () => {
    const pending = new Subject<CampaignInventoryPage>();
    const next = new Subject<CampaignInventoryPage>();
    const access = signal({ allowed: true, can_delegate: false, is_platform_operator: true });
    const service = { getPlatformCampaignInventory: vi.fn().mockReturnValue(pending) };
    TestBed.configureTestingModule({ providers: [
      { provide: CampaignService, useValue: service },
      { provide: OperationsAccessService, useValue: { access } },
      { provide: AuthSessionService, useValue: { session: signal({ accountId: 'real-operator' }) } },
    ] });
    const grid = TestBed.runInInjectionContext(() => new CampaignInventoryComponent());
    TestBed.tick();
    expect(pending.observed).toBe(true);
    service.getPlatformCampaignInventory.mockReturnValue(next);
    grid.filters.search = 'new search'; grid.apply(); TestBed.tick();
    expect(pending.observed).toBe(false);
    expect(service.getPlatformCampaignInventory).toHaveBeenLastCalledWith(expect.objectContaining({ search: 'new search', page: 1 }), 'campaign');
    pending.next({ ...empty, total: 500 }); expect(grid.result()).toBeNull();
    next.next(empty); expect(grid.result()).toEqual(empty);
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false }); TestBed.tick();
    expect(grid.result()).toBeNull(); expect(next.observed).toBe(false);
  });
});
