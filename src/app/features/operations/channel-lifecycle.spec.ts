vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { of, Subject } from 'rxjs';
import { CampaignInventoryComponent } from './campaign-inventory.component';
import { CampaignInventoryRecord } from './campaign-inventory.model';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';

describe('Operator channel removal', () => {
  const row = { record_id: 'record', record_type: 'campaign', organization_id: 'owner', name: 'Example' } as CampaignInventoryRecord;
  function setup() {
    const access = signal({ allowed: true, can_delegate: false, is_platform_operator: true });
    const check = new Subject<any>();
    const remove = new Subject<any>();
    const service = {
      getPlatformCampaignInventory: vi.fn(() => of({ items: [], total: 0, statuses: [] })),
      checkPlatformChannelDeletion: vi.fn(() => check),
      deletePlatformChannel: vi.fn(() => remove),
    };
    TestBed.configureTestingModule({ providers: [
      { provide: CampaignService, useValue: service },
      { provide: AuthSessionService, useValue: { session: signal({ accountId: 'operator' }) } },
      { provide: OperationsAccessService, useValue: { access } },
    ] });
    TestBed.overrideComponent(CampaignInventoryComponent, { set: { template: '', imports: [] } });
    const fixture = TestBed.createComponent(CampaignInventoryComponent);
    fixture.detectChanges();
    return { component: fixture.componentInstance, fixture, access, check, remove, service };
  }

  it('requires a verified target, a reason, and explicit confirmation', () => {
    const { component, check, service } = setup();
    component.beginDeletion(row);
    component.deleteReason = 'Organization requested cleanup';
    component.confirmDeletion();
    expect(service.deletePlatformChannel).not.toHaveBeenCalled();
    check.next({ allowed: true, reason: '', record_id: 'other', organization_id: 'owner', record_type: 'campaign' });
    component.confirmDeletion();
    expect(service.deletePlatformChannel).not.toHaveBeenCalled();
    check.next({ allowed: true, reason: '', ...row });
    component.deleteReason = ' ';
    component.confirmDeletion();
    expect(service.deletePlatformChannel).not.toHaveBeenCalled();
    component.deleteReason = 'Organization requested cleanup';
    component.confirmDeletion();
    component.confirmDeletion();
    expect(service.deletePlatformChannel).toHaveBeenCalledTimes(1);
  });

  it('revokes a pending confirmation when operator permission changes', () => {
    const { component, check, access, fixture, service } = setup();
    component.beginDeletion(row);
    check.next({ allowed: true, reason: '', ...row });
    access.set({ allowed: true, can_delegate: true, is_platform_operator: false });
    fixture.detectChanges();
    component.deleteReason = 'Organization requested cleanup';
    component.confirmDeletion();
    expect(component.deletion()).toBeNull();
    expect(service.deletePlatformChannel).not.toHaveBeenCalled();
  });

  it('does not offer General Fund deletion or retry an uncertain result', () => {
    const { component, check, remove, service } = setup();
    component.beginDeletion({ ...row, record_type: 'general_fund' });
    expect(service.checkPlatformChannelDeletion).not.toHaveBeenCalled();
    component.beginDeletion(row);
    check.next({ allowed: true, reason: '', ...row });
    component.deleteReason = 'Organization requested cleanup';
    component.confirmDeletion();
    remove.error(new Error('timeout'));
    component.confirmDeletion();
    expect(service.deletePlatformChannel).toHaveBeenCalledTimes(1);
    expect(component.deletionAllowed()).toBe(false);
  });
});
