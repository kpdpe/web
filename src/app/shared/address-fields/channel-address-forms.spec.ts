vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { AuctionEditPage } from '../../features/auction/auction-edit.page';
import { AuctionService } from '../../features/auction/auction.service';
import { StoreOrderEditPage } from '../../features/store/store-order-edit.page';
import { StoreService } from '../../features/store/store.service';
import { ClassServiceProviderEditPage } from '../../features/class/class-service-provider-edit.page';
import { ClassService } from '../../features/class/class.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Channel address form contracts', () => {
  beforeEach(() => TestBed.configureTestingModule({providers:[
    {provide: ActivatedRoute, useValue:{snapshot:{paramMap:convertToParamMap({}),data:{}}}},
    {provide: Router,useValue:{navigate:vi.fn()}},
    {provide: AuthSessionService,useValue:{session:()=>({accountType:'organization',accountId:'org'})}},
    {provide: AuctionService,useValue:{}}, {provide:StoreService,useValue:{}}, {provide:ClassService,useValue:{}}
  ]}));
  it('validates auction ZIPs only when its location is enabled', () => {
    const page=TestBed.runInInjectionContext(()=>new AuctionEditPage());
    const form=page.auctionForm;
    form.patchValue({requires_location:true,postal_code:'123456'});
    expect(form.controls.postal_code.invalid).toBe(true);
    form.controls.postal_code.setValue('92677');
    expect(form.controls.postal_code.valid).toBe(true);
    form.patchValue({country_code:'CA',postal_code:'M5V 2T6'});
    expect(form.controls.postal_code.valid).toBe(true);
    form.patchValue({country_code:'US',postal_code:'bad',requires_location:false});
    expect(form.controls.postal_code.valid).toBe(true);
  });
  it('updates Store ZIP validation immediately and explains the optional extension', () => {
    const page=TestBed.runInInjectionContext(()=>new StoreOrderEditPage());
    page.orderForm.controls.postal_code.markAsTouched();
    page.onPostalInput({value:'123456'});
    expect(page.orderForm.controls.postal_code.invalid).toBe(true);
    expect(page.postalError).toContain('extension is optional');
    page.onPostalInput({value:'92677'});
    expect(page.orderForm.controls.postal_code.valid).toBe(true);
    page.onPostalInput({value:'92677-1234'});
    expect(page.orderForm.controls.postal_code.valid).toBe(true);
    expect(page.states.find(state=>state.code==='CA')?.name).toBe('California');
  });
  it('applies the same behavior to Class provider addresses without requiring an optional ZIP', () => {
    const page=TestBed.runInInjectionContext(()=>new ClassServiceProviderEditPage());
    expect(page.form.controls.postal_code.valid).toBe(true);
    page.onPostalInput({value:'123456'});
    expect(page.form.controls.postal_code.invalid).toBe(true);
    page.onPostalInput({value:'92677'});
    expect(page.form.controls.postal_code.valid).toBe(true);
    expect(page.states.find(state=>state.code==='CA')?.name).toBe('California');
  });
});
