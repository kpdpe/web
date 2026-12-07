import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmService } from './crm.service';
import { SmsTriggersComponent } from './sms-triggers.component';

// These state tests do not render Syncfusion widgets; isolate their CommonJS modules.
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

describe('SMS trigger settings', () => {
  let component: SmsTriggersComponent;
  let organizationId = 'org';
  const crm = { getSmsTriggers: vi.fn(), updateSmsTriggers: vi.fn() };
  const response = { catalog: [
    { id: 'birthday', name: 'Birthday', supported: true },
    { id: 'open_account', name: 'Open account', supported: false }
  ], rules: {} };
  beforeEach(() => {
    organizationId = 'org';
    vi.clearAllMocks();
    crm.getSmsTriggers.mockReturnValue(of(response));
    crm.updateSmsTriggers.mockReturnValue(of({}));
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session: () => ({ accountType: 'organization', accountId: organizationId, organizationId }) } },
      { provide: CrmService, useValue: crm }, { provide: Router, useValue: { navigate: vi.fn() } }
    ] });
    component = TestBed.runInInjectionContext(() => new SmsTriggersComponent());
    component.ngOnInit();
  });
  it('does not offer unimplemented events as selectable triggers', async () => {
    await Promise.resolve();
    expect(component.options.map(item => item.id)).toEqual(['birthday']);
    expect(component.unavailable.map(item => item.id)).toEqual(['open_account']);
  });
  it('saves an independent template snapshot for each selected trigger', async () => {
    await Promise.resolve();
    component.templates = [{ name: 'Greeting', body: 'Hi {{first_name}}' }];
    component.selected = ['birthday'];
    component.updateSelection();
    component.chooseTemplate('birthday', 'Greeting');
    await component.save();
    expect(crm.updateSmsTriggers).toHaveBeenCalledWith('org', { sms_triggers: {
      birthday: { enabled: true, template_name: 'Greeting', body: 'Hi {{first_name}}' }
    } });
  });
  it('allows disabling all triggers', async () => {
    await Promise.resolve();
    await component.save();
    expect(crm.updateSmsTriggers).toHaveBeenCalledWith('org', { sms_triggers: {} });
  });
  it('blocks saving after load failure', async () => {
    await Promise.resolve();
    crm.getSmsTriggers.mockReturnValue(throwError(() => new Error('unavailable')));
    await component.load();
    await component.save();
    expect(crm.updateSmsTriggers).not.toHaveBeenCalled();
  });
  it('rejects missing template and a changed organization', async () => {
    await Promise.resolve();
    component.selected = ['birthday'];
    component.updateSelection();
    await component.save();
    expect(crm.updateSmsTriggers).not.toHaveBeenCalled();
    organizationId = 'other';
    await component.save();
    expect(component.error()).toContain('Organization context changed');
    expect(crm.updateSmsTriggers).not.toHaveBeenCalled();
  });
});
