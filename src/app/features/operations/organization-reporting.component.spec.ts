import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { afterEach, expect, it, vi } from 'vitest';
import { OrganizationReportingComponent } from './organization-reporting.component';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
afterEach(()=>TestBed.resetTestingModule());
it('scopes restricted operators to their authorized organization and clears access on revocation',()=>{
 const access=signal({allowed:true,can_delegate:false,is_platform_operator:false,organization_id:'authorized-org'});
 TestBed.configureTestingModule({providers:[{provide:OperationsAccessService,useValue:{access}}]});
 const page=TestBed.runInInjectionContext(()=>new OrganizationReportingComponent());
 page.selectOrganization('other-org');expect(page.organizationId()).toBe('authorized-org');
 access.update(value=>({...value,allowed:false}));expect(page.organizationId()).toBe('');
});
it('requires platform operators to select a specific organization',()=>{
 const access=signal({allowed:true,can_delegate:true,is_platform_operator:true,organization_id:'operator-account'});
 TestBed.configureTestingModule({providers:[{provide:OperationsAccessService,useValue:{access}}]});
 const page=TestBed.runInInjectionContext(()=>new OrganizationReportingComponent());
 expect(page.organizationId()).toBe('');page.selectOrganization('org-a');expect(page.organizationId()).toBe('org-a');
 page.selectOrganization('org-b');expect(page.organizationId()).toBe('org-b');
});


vi.mock(
  "@syncfusion/ej2-angular-popups",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);

vi.mock(
  "@syncfusion/ej2-angular-charts",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);

vi.mock(
  "@syncfusion/ej2-angular-buttons",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-inputs",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-grids",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-dropdowns",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-calendars",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-navigations",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);

