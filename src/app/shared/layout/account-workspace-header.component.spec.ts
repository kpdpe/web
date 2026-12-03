import { signal } from '@angular/core';
import { of } from 'rxjs';
import { MyAccountService } from '../../features/my-account/my-account.service';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AuthService } from '../../core/auth/auth.service';
import { AccountWorkspaceHeaderComponent } from './account-workspace-header.component';
import { WorkspaceAccountMenuComponent } from '../ui/workspace-account-menu.component';

vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));

function setup(accountType: string) {
  const accounts = { profileImage: signal<{accountId: string; url: string} | null>(null), getProfile: vi.fn(() => of({})) };
  const router = { navigateByUrl: vi.fn() }; const auth = { logout: vi.fn() };
  TestBed.configureTestingModule({ providers: [
    { provide: MyAccountService, useValue: accounts }, { provide: Router, useValue: router }, { provide: AuthService, useValue: auth },
    { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'test-account', accountType, username: 'Account holder', privilege: { access_crm: true } }) } },
  ] });
  return { router, auth, accounts,
    header: TestBed.runInInjectionContext(() => new AccountWorkspaceHeaderComponent()),
    menu: TestBed.runInInjectionContext(() => new WorkspaceAccountMenuComponent()),
  };
}
describe('Shared account header', () => {
  it('displays saved profile photos and falls back for missing or failed images', () => {
    const { menu, accounts } = setup('individual');
    expect(menu.avatarUrl()).toContain('profile-avatar.svg');
    accounts.profileImage.set({ accountId: 'test-account', url: '/photo.png' });
    expect(menu.avatarUrl()).toBe('/photo.png');
    menu.imageFailed.set(true);
    expect(menu.avatarUrl()).toContain('profile-avatar.svg');
    menu.imageFailed.set(false);
    accounts.profileImage.set({ accountId: 'other-account', url: '/other.png' });
    expect(menu.avatarUrl()).toContain('profile-avatar.svg');
  });
  it('keeps Individual navigation and profile routes', () => {
    const { header, menu, router } = setup('individual');
    expect(header.individual()).toBe(true); expect(header.home()).toBe('/individualdashboard');
    expect(menu.accountLabel()).toBe('Individual Account'); menu.accountSelected({ item: { id: 'profile' } });
    expect(router.navigateByUrl).toHaveBeenCalledWith('/account/profile');
  });
  for (const type of [' Individual ', '']) {
    it(`does not give an individual or unspecified account organization navigation (${type})`, () => {
      const { header, menu } = setup(type);
      expect(header.individual()).toBe(true);
      expect(header.home()).toBe('/individualdashboard');
      expect(menu.accountLabel()).toBe('Individual Account');
      expect(menu.accountRoute()).toBe('/account/profile');
    });
  }
  it('labels staff correctly and opens their own profile', () => {
    const { header, menu, router } = setup('staff');
    expect(header.home()).toBe('/dashboard'); expect(menu.accountLabel()).toBe('Staff Account');
    menu.accountSelected({ item: { id: 'profile' } }); expect(router.navigateByUrl).toHaveBeenCalledWith('/account/profile');
  });
  it('keeps organization owners on the organization profile even with privileges', () => {
    const { menu, router } = setup('organization'); expect(menu.accountLabel()).toBe('Organization Account');
    menu.accountSelected({ item: { id: 'profile' } }); expect(router.navigateByUrl).toHaveBeenCalledWith('/account/organizationprofile');
  });
  it('signs out from the common account menu', () => {
    const { menu, router, auth } = setup('staff'); menu.accountSelected({ item: { id: 'signout' } });
    expect(auth.logout).toHaveBeenCalledOnce(); expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
  });
});
