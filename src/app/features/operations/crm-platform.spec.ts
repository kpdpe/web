// Syncfusion rendering is covered by the application build; these tests exercise state and authorization.
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
import { describe, expect, it } from 'vitest';
import { CrmInventory, CrmOverview, validateCrmInventory, validateCrmOverview } from './crm-platform.model';
const organization = '11111111-1111-1111-1111-111111111111';
const other = '22222222-2222-2222-2222-222222222222';
const contact = '33333333-3333-3333-3333-333333333333';
const row = { contact_id: contact, organization_id: organization, organization_name: 'Org A', name: 'Alex', email: 'alex@example.test', contact_type: 'Donor', status_state: 'created', create_date: null, delivery_status: '', email_matches: 1 };
const page = (): CrmInventory => ({ version: 1, items: [{ ...row }], total: 1, page: 1, page_size: 20, read_at: '2026-10-25T00:00:00Z' });
const overview = (): CrmOverview => ({ version: 1, total_contacts: 2, organizations: 1, types: [{label: 'Donor', value: 2}], top_organizations: [{organization_id: organization, label: 'Org A', value: 2}], read_at: '2026-10-25T00:00:00Z' });
describe('platform CRM response boundaries', () => {
  it('preserves separate same-email contacts across organizations', () => {
    const result = page(); result.items.push({ ...row, organization_id: other }); result.total = 2;
    expect(validateCrmInventory(result).items).toHaveLength(2);
  });
  it('rejects a different organization in a scoped response', () => {
    expect(() => validateCrmInventory(page(), other)).toThrow();
  });
  it('rejects duplicate organization-contact identities', () => {
    const result = page(); result.items.push({...row}); result.total = 2;
    expect(() => validateCrmInventory(result)).toThrow();
  });
  it('rejects missing, negative and unbounded pagination', () => {
    for (const patch of [{total: -1}, {page: 0}, {page_size: 101}, {items: null}, {version: 0}])
      expect(() => validateCrmInventory({...page(), ...patch} as CrmInventory)).toThrow();
  });
  it('accepts a valid empty response without inventing contacts', () => {
    expect(validateCrmInventory({...page(), items: [], total: 0}).total).toBe(0);
  });
  it('accepts counts of organization relationships', () => {
    expect(validateCrmOverview(overview()).total_contacts).toBe(2);
  });
  it('rejects overlapping composition rather than misleading percentages', () => {
    const result = overview(); result.types.push({label:'Other', value:1});
    expect(() => validateCrmOverview(result)).toThrow();
  });
  it('rejects impossible organization counts', () => {
    expect(() => validateCrmOverview({...overview(), organizations: 3})).toThrow();
  });
});

import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, Subject } from 'rxjs';
import { CrmSupportPage } from './crm-support.page';
import { CrmSupportService } from './crm-support.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';

describe('platform CRM request lifecycle', () => {
  const setup = async (params: Record<string, string> = {}) => {
    const allowed = signal({ allowed: true, is_platform_operator: true, can_delegate: false });
    const pending = new Subject<CrmInventory>();
    const detail = new Subject<unknown>();
    const service = { inventory: vi.fn(() => pending), overview: vi.fn(() => of(overview())), contactRead: vi.fn(() => detail) };
    TestBed.configureTestingModule({ providers: [
      {provide: CrmSupportService, useValue:service},
      {provide: OperationsAccessService, useValue:{access:allowed}},
      {provide: AuthSessionService, useValue:{session:signal({accountId:'operator'})}},
      {provide: ActivatedRoute, useValue:{queryParamMap:of(convertToParamMap(params))}},
      {provide: Router, useValue:{navigate:vi.fn()}},
    ]});
    TestBed.overrideComponent(CrmSupportPage,{set:{template:'',templateUrl:undefined,styleUrl:undefined,styles:[],imports:[]}});
    await TestBed.compileComponents();
    const fixture=TestBed.createComponent(CrmSupportPage); fixture.detectChanges();
    return {fixture, component:fixture.componentInstance, service, pending, detail, allowed};
  };
  it('defaults CRM to Overview', async () => {
    const {fixture,component}=await setup();
    expect(component.activeWorkspace).toBe('overview');
    fixture.destroy();
  });
  it('opens Donor Engagement after choosing an organization in Outreach', async () => {
    const {fixture,component}=await setup({view:'outreach'});
    component.chooseOrganization(organization);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/operations/crm', organization, 'email-marketing']);
    fixture.destroy();
  });
  it('opens Donor Engagement when Outreach already has an organization', async () => {
    const {fixture}=await setup({organization,view:'outreach'});
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/operations/crm', organization, 'email-marketing'], {replaceUrl:true});
    fixture.destroy();
  });
  it('keeps the selected organization on Overview without an explicit view', async () => {
    const {fixture,component}=await setup({organization});
    expect(component.activeWorkspace).toBe('overview');
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
    fixture.destroy();
  });
  it('opens the nonprofit social workspace after organization selection', async () => {
    const {fixture,component}=await setup({view:'social'});
    component.chooseOrganization(organization);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/operations/crm', organization, 'socialplatforms']);
    fixture.destroy();
  });
  it('preserves an explicitly selected Overview', async () => {
    const {fixture,component}=await setup({view:'overview', organization});
    expect(component.activeWorkspace).toBe('overview');
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
    fixture.destroy();
  });
  it('opens the organization workspace when an organization is chosen from Contacts', async () => {
    const {fixture,component}=await setup();
    component.view.set(1);
    component.chooseOrganization(organization);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/operations/crm', organization, 'contacts']);
    fixture.destroy();
  });
  it('clears data and cancels requests when authorization is removed', async () => {
    const {fixture,component,pending,allowed}=await setup();
    pending.next(page()); expect(component.inventory()?.total).toBe(1);
    allowed.set({allowed:false,is_platform_operator:false,can_delegate:false}); fixture.detectChanges();
    expect(component.inventory()).toBeNull(); expect(pending.observed).toBe(false);
    pending.next(page()); expect(component.inventory()).toBeNull(); fixture.destroy();
  });
  it('sends the new organization scope and closes an old contact', async () => {
    const {fixture,component,service}=await setup();
    component.open(row); fixture.detectChanges();
    component.organization.set(other); fixture.detectChanges();
    expect(component.selected()).toBeNull();
    expect(service.inventory).toHaveBeenLastCalledWith(expect.objectContaining({organization_id:other,page:'1'})); fixture.destroy();
  });
  it('cancels detail reads when the drawer closes', async () => {
    const {fixture,component,detail}=await setup();
    component.open(row); fixture.detectChanges(); expect(detail.observed).toBe(true);
    component.selected.set(null); fixture.detectChanges(); expect(detail.observed).toBe(false); fixture.destroy();
  });
  it('refuses mismatched contact notes', async () => {
    const {fixture,component,detail}=await setup();
    component.open(row); component.detailTab.set(4); fixture.detectChanges();
    detail.next({notes:[{organization_id:other,donor_contact_id:contact,note:'Private'}]});
    expect(component.notes()).toEqual([]); expect(component.detailError()).toContain('did not match'); fixture.destroy();
  });
});

