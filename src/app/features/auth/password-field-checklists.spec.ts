import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { LoginPage } from './login.page';
import { SignupPage } from './signup.page';
import { AccountRecoveryPage } from './account-recovery.page';
import { EinCheckComponent } from './ein-check.component';
import { MyAccountPage } from '../my-account/my-account.page';

describe('Password rules only when choosing a password', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting(), {
        provide: ActivatedRoute,
        useValue: {
          data: of({ accountTab: 'security' }),
          snapshot: { data: { recoveryMode: 'reset' }, queryParamMap: convertToParamMap({}), queryParams: {} },
        },
      }],
    });
    vi.spyOn(MyAccountPage.prototype, 'ngOnInit').mockImplementation(function(this: MyAccountPage) {
      this.activeTab.set('security');
    });
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    vi.restoreAllMocks();
    localStorage.clear();
  });

  const cases = [
    { name: 'sign in', count: 1, rulesCount: 0, create: () => TestBed.createComponent(LoginPage) },
    { name: 'login and forced password update', count: 3, rulesCount: 2, create: () => {
      const fixture = TestBed.createComponent(LoginPage);
      fixture.componentInstance.challengeMode = 'new-password';
      return fixture;
    } },
    { name: 'account creation', count: 1, rulesCount: 1, create: () => TestBed.createComponent(SignupPage) },
    { name: 'password reset and confirmation', count: 2, rulesCount: 2, create: () => TestBed.createComponent(AccountRecoveryPage) },
    { name: 'signup password re-entry', count: 1, rulesCount: 1, create: () => TestBed.createComponent(EinCheckComponent) },
    { name: 'current and new account passwords', count: 2, rulesCount: 1, create: () => TestBed.createComponent(MyAccountPage) },
  ];

  for (const scenario of cases) {
    it('shows independent live requirements for ' + scenario.name, async () => {
      const fixture = scenario.create();
      await fixture.whenStable();
      const root = fixture.nativeElement as HTMLElement;
      const inputs = Array.from(root.querySelectorAll<HTMLInputElement>('app-password-field input'));
      expect(inputs).toHaveLength(scenario.count);
      const ids = inputs.map(input => input.getAttribute('aria-describedby')).filter((id): id is string => !!id);
      expect(new Set(ids).size).toBe(scenario.rulesCount);
      expect(root.querySelectorAll('app-password-requirements')).toHaveLength(scenario.rulesCount);
      for (const input of inputs) {
        const id = input.getAttribute('aria-describedby');
        if (!id) {
          const field = input.getAttribute('formControlName');
          expect(['password', 'currentPassword']).toContain(field);
          const button = input.closest('app-password-field')!.querySelector('button')!;
          input.value = 'existing-password';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          button.click();
          await fixture.whenStable();
          expect(input.type).toBe('text');
          expect(input.value).toBe('existing-password');
          expect(root.querySelectorAll('app-password-requirements')).toHaveLength(scenario.rulesCount);
          continue;
        }
        const rules = () => Array.from(root.querySelectorAll('#' + id + ' li'));
        expect(rules()).toHaveLength(0);
        for (const [password, met] of [['abc', 1], ['abcdefgh', 2], ['Abcdefgh', 3], ['Abcdefg1', 4], ['Abcdef1!', 5], ['abc', 1], ['', 0]] as const) {
          input.value = password;
          input.dispatchEvent(new Event('input', { bubbles: true }));
          await fixture.whenStable();
          expect(rules()).toHaveLength(password.length > 0 && met < 5 ? 5 : 0);
        expect(rules().filter(rule => rule.classList.contains('rule-met'))).toHaveLength(met < 5 ? met : 0);
          for (const other of ids.filter(other => other !== id)) {
            expect(root.querySelectorAll('#' + other + ' .rule-met')).toHaveLength(0);
          }
        }
      }
      TestBed.inject(HttpTestingController).expectNone(request => request.method === 'POST' || request.method === 'PUT');
    });
  }
});
