vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { StoreEditPage } from './store-edit.page';
import { StoreService } from './store.service';
import { CampaignService } from '../campaign/campaign.service';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Store campaign association #2799', () => {
  it('normalizes source campaign IDs, saves the selected association and restores it on edit', () => {
    const stores = {
      saveOrganizationStore: vi.fn(() => of({ storefront_id: 'store' })),
      getOrganizationStoreDetails: vi.fn(() =>
        of({ name: 'Store', description: 'Goods', campaign_id: ' campaign-source ' }),
      ),
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: StoreService, useValue: stores },
        { provide: AssetDownloadService, useValue: {} },
        {
          provide: HomePageConfigurationService,
          useValue: {
            getDashboardInfo: () =>
              of({
                open_campaigns: [{ qrcode_id: 'campaign-source', campaign: 'Source Campaign' }],
              }),
          },
        },
        {
          provide: CampaignService,
          useValue: {
            getCampaigns: () => of([{ id: 'campaign-source', name: 'Source Campaign' }]),
          },
        },
        {
          provide: AuthSessionService,
          useValue: {
            session: () => ({
              accountId: 'organization',
              organizationId: 'organization',
              accountType: 'organization',
            }),
          },
        },
      ],
    });
    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const page = TestBed.runInInjectionContext(() => new StoreEditPage());
    page.ngOnInit();
    expect(page.campaigns()[0].campaign_id).toBe('campaign-source');
    page.storeForm.patchValue({
      storeName: 'Store',
      description: 'Goods',
      campaign_id: page.campaigns()[0].campaign_id,
    });
    page.saveStore();
    expect(stores.saveOrganizationStore).toHaveBeenCalledWith(
      expect.objectContaining({ campaign_id: 'campaign-source' }),
    );
    page.storeId = 'store';
    (page as unknown as { loadStore(): void }).loadStore();
    expect(page.storeForm.controls.campaign_id.value).toBe('campaign-source');
  });
});
