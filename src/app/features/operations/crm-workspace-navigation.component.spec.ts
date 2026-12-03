// Exercise navigation without loading Syncfusion rendering modules.
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CrmSupportService } from './crm-support.service';
import { CrmWorkspaceNavigationComponent } from './crm-workspace-navigation.component';

describe('CRM workspace scope navigation', () => {
  const calls: unknown[][] = [];
  beforeEach(() => {
    calls.length = 0;
    TestBed.configureTestingModule({ providers: [
      { provide: Router, useValue: { navigate: (...args: unknown[]) => { calls.push(args); return Promise.resolve(true); } } },
      { provide: CrmSupportService, useValue: {} },
    ] });
  });
  it('keeps organization-only workspaces behind an organization route', () => {
    const component = TestBed.runInInjectionContext(() => new CrmWorkspaceNavigationComponent());
    component.navigate('org-a', 'groups');
    component.navigate('org-b', 'communications');
    component.navigate('org-c', 'activity');
    expect(calls).toEqual([
      [['/operations/crm', 'org-a', 'contact-groups']],
      [['/operations/crm', 'org-b', 'email-marketing']],
      [['/operations/crm', 'org-c', 'activity']],
    ]);
  });
  it('keeps the active tab when All is selected without opening an unscoped editor', () => {
    const component = TestBed.runInInjectionContext(() => new CrmWorkspaceNavigationComponent());
    component.navigate('', 'groups');
    expect(calls[0]).toEqual([['/operations/crm'], { queryParams: { view: 'groups', organization: null } }]);
  });
  it('restores Overview without losing organization scope', () => {
    const component = TestBed.runInInjectionContext(() => new CrmWorkspaceNavigationComponent());
    expect(component.tabs[0].key).toBe('overview');
    component.navigate('org-a', 'overview');
    expect(calls[0]).toEqual([['/operations/crm'], { queryParams: { view: 'overview', organization: 'org-a' } }]);
  });
  it('keeps the platform contacts directory when no organization is selected', () => {
    const component = TestBed.runInInjectionContext(() => new CrmWorkspaceNavigationComponent());
    component.navigate('', 'contacts');
    expect(calls[0]).toEqual([['/operations/crm'], { queryParams: { view: 'contacts', organization: null } }]);
  });
  it('opens the selected organization contacts workspace', () => {
    const component = TestBed.runInInjectionContext(() => new CrmWorkspaceNavigationComponent());
    component.navigate('org-a', 'contacts');
    expect(calls[0]).toEqual([['/operations/crm', 'org-a', 'contacts']]);
  });
});
