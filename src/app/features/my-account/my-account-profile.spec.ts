import { of } from 'rxjs';
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { FormBuilder } from '@angular/forms';
import { MyAccountPage } from './my-account.page';
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));

function setup() {
  const page = Object.create(MyAccountPage.prototype) as any;
  page.session = () => ({ accountId: 'individual-1', accountType: 'individual' });
  page.loading = () => false;
  page.router = { navigateByUrl: vi.fn() };
  page.setStatus = vi.fn();
  page.saveProfilePayload = vi.fn();
  page.profileImagePreview = () => 'https://images.example/avatar.png';
  page.profileForm = new FormBuilder().nonNullable.group({
    username: 'joe', email: 'joe@example.com', firstName: 'Joe', lastName: 'Mah',
    dob: null, phone: '', address: '', city: '', state: '', image: '',
  });
  return page;
}
describe('Individual profile actions', () => {
  it('cancels back to the Individual dashboard', () => {
    const page = setup(); page.cancelProfile();
    expect(page.router.navigateByUrl).toHaveBeenCalledWith('/individualdashboard');
  });
  it('preserves the existing image when saving other fields', () => {
    const page = setup(); page.saveProfile();
    expect(page.saveProfilePayload.mock.calls[0][1]).toMatchObject({ first_name: 'Joe', image: 'https://images.example/avatar.png' });
  });
  it('reports invalid fields instead of silently ignoring Save', () => {
    const page = setup(); page.profileForm.controls.firstName.setErrors({ required: true });
    page.profileForm.controls.firstName.setValidators(() => ({ required: true }));
    page.saveProfile();
    expect(page.setStatus).toHaveBeenCalledWith('error', expect.any(String));
    expect(page.saveProfilePayload).not.toHaveBeenCalled();
    expect(page.profileForm.controls.firstName.touched).toBe(true);
  });
});

describe('Security actions', () => {
  it('does not report failed MFA verification as successful', () => {
    const page = setup();
    page.mfaForm = new FormBuilder().nonNullable.group({ method: 'SMS', phone: '', code: '123456' });
    page.loading = Object.assign(() => false, { set: vi.fn() });
    page.accounts = { verifyMfaCode: vi.fn(() => of({ success: false })) };
    page.loadMfaSetup = vi.fn();
    page.verifyMfaCode();
    expect(page.setStatus).toHaveBeenCalledWith('error', expect.any(String));
    expect(page.loadMfaSetup).not.toHaveBeenCalled();
  });
  it('enrolls and verifies the entered phone before sending its first code', () => {
    const page = setup();
    page.mfaForm = new FormBuilder().nonNullable.group({ method: 'SMS', phone: '(949) 555-1234', code: '' });
    page.loading = Object.assign(() => false, { set: vi.fn() });
    page.mfaSetup = () => ({});
    page.accounts = { enableMfa: vi.fn(() => of({})), verifyMfaPhone: vi.fn(() => of({})), sendMfaCode: vi.fn() };
    page.sendMfaCode();
    expect(page.accounts.verifyMfaPhone).toHaveBeenCalledWith(page.session(), '+19495551234');
    expect(page.accounts.sendMfaCode).not.toHaveBeenCalled();
  });
});

describe('Compose message actions', () => {
  it('blocks whitespace-only messages with visible feedback', () => {
    const page = setup();
    page.composeForm = new FormBuilder().nonNullable.group({ to: ' ', subject: ' ', message: ' ' });
    for (const control of Object.values(page.composeForm.controls) as any[]) control.setValidators((c: any) => c.value ? null : { required: true });
    page.accounts = { createMessage: vi.fn() };
    page.sendMessage();
    expect(page.accounts.createMessage).not.toHaveBeenCalled();
    expect(page.setStatus).toHaveBeenCalledWith('error', expect.any(String));
  });
  it('submits the Web payload and refreshes messages on success', () => {
    const page = setup();
    page.composeForm = new FormBuilder().nonNullable.group({ to: ' Recipient ', subject: ' Subject ', message: ' Message ' });
    page.loading = Object.assign(() => false, { set: vi.fn() });
    page.composeOpen = { set: vi.fn() }; page.loadMessages = vi.fn();
    page.accounts = { createMessage: vi.fn(() => of({})) };
    page.sendMessage();
    expect(page.accounts.createMessage).toHaveBeenCalledWith(page.session(), { account_id: 'individual-1', to_account_id: '', to_account_name: 'Recipient', subject: 'Subject', message: 'Message' });
    expect(page.composeOpen.set).toHaveBeenCalledWith(false);
    expect(page.loadMessages).toHaveBeenCalledOnce();
  });
});

describe('Organization contact photo save contract', () => {
  for (const accountType of ['organization']) {
    it(`saves ${accountType} contact photos under care_ofs`, () => {
      const page = setup();
      page.session = () => ({ accountId: 'account-1', organizationId: 'org-1', accountType });
      page.profileForm.patchValue({ image: 'encoded-image-bytes' });
      page.saveProfile();
      const payload = page.saveProfilePayload.mock.calls[0][1];
      expect(payload.care_ofs).toEqual([expect.objectContaining({
        first_name: 'Joe', last_name: 'Mah', email: 'joe@example.com',
        image: 'encoded-image-bytes', image_url: 'encoded-image-bytes',
      })]);
      expect(payload.image).toBeUndefined();
      expect(payload.image_url).toBeUndefined();
    });
  }
  it('preserves the saved contact photo when editing text only', () => {
    const page = setup();
    page.session = () => ({ accountId: 'org-1', accountType: 'organization' });
    page.saveProfile();
    expect(page.saveProfilePayload.mock.calls[0][1].care_ofs[0].image_url)
      .toBe('https://images.example/avatar.png');
  });
});

describe('Staff profile ownership', () => {
  it('saves the staff personal profile instead of organization contact details', () => {
    const page = setup();
    page.session = () => ({ accountId: 'staff-1', organizationId: 'org-1', accountType: 'staff' });
    page.saveProfile();
    expect(page.saveProfilePayload.mock.calls[0][1]).toMatchObject({ first_name: 'Joe', last_name: 'Mah' });
    expect(page.saveProfilePayload.mock.calls[0][1].care_ofs).toBeUndefined();
    expect(page.menuLabel({ id: 'profile', label: 'Contact Details' })).toBe('Profile');
    page.cancelProfile();
    expect(page.router.navigateByUrl).toHaveBeenCalledWith('/dashboard');
  });
});
import { Injector, runInInjectionContext, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AuthService } from '../../core/auth/auth.service';
import { MyAccountService } from './my-account.service';

describe('Staff My Account navigation', () => {
  function accountPage(accountType: string, accountTab = 'profile') {
    const router = { url: '/account/' + accountTab, navigateByUrl: vi.fn() };
    const injector = Injector.create({ providers: [
      { provide: MyAccountService, useValue: {} },
      { provide: AuthService, useValue: {} },
      { provide: FormBuilder, useValue: new FormBuilder() },
      { provide: ActivatedRoute, useValue: { data: of({ accountTab }) } },
      { provide: Router, useValue: router },
      { provide: AuthSessionService, useValue: { session: signal({ accountType }) } },
    ] });
    const page = runInInjectionContext(injector, () => new MyAccountPage());
    return { page, router };
  }

  it('shows only Profile, Messages and Security Settings for staff', () => {
    const { page } = accountPage('staff');
    expect(page.visibleMenu().map(item => page.menuLabel(item))).toEqual(['Profile', 'Messages', 'Security Settings']);
    expect(page.visibleMenuSections().map(section => section.id)).toEqual(['account']);
  });

  it('preserves organization navigation', () => {
    const { page } = accountPage('organization');
    expect(page.visibleMenu().map(item => item.id)).toEqual(['organization', 'profile', 'subscription', 'banking', 'referrals', 'messages', 'security']);
  });

  for (const tab of ['organization', 'subscription', 'banking', 'referrals']) {
    it(`redirects a staff ${tab} deep link before loading its data`, () => {
      const { page, router } = accountPage('staff', tab);
      vi.spyOn(page, 'loadProfile').mockImplementation(() => {});
      vi.spyOn(page as any, 'loadMfaSetup').mockImplementation(() => {});
      const loadTab = vi.spyOn(page, 'loadCurrentTab');
      page.ngOnInit();
      expect(page.activeTab()).toBe('profile');
      expect(router.navigateByUrl).toHaveBeenCalledWith('/account/profile', { replaceUrl: true });
      expect(loadTab).not.toHaveBeenCalled();
    });
  }
});


