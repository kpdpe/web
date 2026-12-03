import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DialogUtility } from '@syncfusion/ej2-popups';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmService } from './crm.service';
import { SmsSenderSelectorComponent } from './sms-sender-selector.component';

describe('SMS signature management', () => {
  let component: SmsSenderSelectorComponent;
  let organizationId = 'org';
  const api = { getSmsSenders: vi.fn(), addSmsSender: vi.fn(), deleteSmsSender: vi.fn() };
  beforeEach(async () => {
    vi.clearAllMocks(); organizationId = 'org';
    api.getSmsSenders.mockReturnValue(of({ senders: ['Team'] }));
    api.addSmsSender.mockReturnValue(of({ senders: ['Team', 'Events'] }));
    api.deleteSmsSender.mockReturnValue(of({ senders: [] }));
    vi.spyOn(DialogUtility, 'confirm').mockImplementation((options: any) => {
      queueMicrotask(() => options.okButton.click()); return { hide() {}, destroy() {} } as any;
    });
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session: () => ({ accountType: 'organization', accountId: organizationId, organizationId }) } },
      { provide: CrmService, useValue: api }
    ] });
    component = TestBed.runInInjectionContext(() => new SmsSenderSelectorComponent());
    component.ngOnInit(); await Promise.resolve();
  });
  it('adds a trimmed signature and selects the persisted result', async () => {
    component.draft = ' Events ';
    await component.add();
    expect(api.addSmsSender).toHaveBeenCalledWith('org', 'Events');
    expect(component.value).toBe('Events');
    expect(component.draft).toBe('');
  });
  it('rejects duplicate signatures without an API mutation', async () => {
    component.draft = 'team'; await component.add();
    expect(api.addSmsSender).not.toHaveBeenCalled();
  });
  it('deleting the selected signature clears selection and allows an empty list', async () => {
    component.select('Team'); await component.remove('Team');
    expect(api.deleteSmsSender).toHaveBeenCalledWith('org', 'Team');
    expect(component.value).toBe(''); expect(component.senders()).toEqual([]);
  });
  it('preserves selection and list if deletion fails', async () => {
    component.select('Team'); api.deleteSmsSender.mockReturnValue(throwError(() => new Error('failed')));
    await component.remove('Team');
    expect(component.value).toBe('Team'); expect(component.senders()).toEqual(['Team']);
  });
  it('blocks mutations if the organization changed', async () => {
    organizationId = 'other'; component.draft = 'Events'; await component.add();
    expect(api.addSmsSender).not.toHaveBeenCalled();
  });
});
