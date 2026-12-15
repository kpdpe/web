vi.mock(
  '@syncfusion/ej2-angular-charts',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
import { NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, RouterLink } from '@angular/router';
import { type OperationsAccess, OperationsAccessService } from '../../core/auth/operations-access.service';
import { PlatformMarketingPage } from './marketing.page';

describe('Platform Marketing landing page', () => {
  const access = signal<OperationsAccess>({ organization_id: 'org', allowed: true, can_delegate: true, is_platform_operator: false });
  beforeEach(async () => {
    access.set({ organization_id: 'org', allowed: true, can_delegate: true, is_platform_operator: false });
    await TestBed.configureTestingModule({
      imports: [PlatformMarketingPage],
      providers: [provideRouter([]), { provide: OperationsAccessService, useValue: { access, hasModuleAccess: OperationsAccessService.prototype.hasModuleAccess } }],
    })
      .overrideComponent(PlatformMarketingPage, {
        set: { imports: [RouterLink], schemas: [NO_ERRORS_SCHEMA] },
      })
      .compileComponents();
  });
  it('places Promotion below Content and switches the existing screens in place', () => {
    const fixture = TestBed.createComponent(PlatformMarketingPage);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const buttons = page.querySelectorAll<HTMLButtonElement>('aside button');
    expect(Array.from(buttons).map((button) => button.textContent?.trim())).toEqual([
      'Marketing Emails',
      'Resource Center',
      'Promo Codes',
      'Promo Code Dashboard',
      'Spotlight',
    ]);
    expect(page.querySelector('app-marketing-emails')).toBeTruthy();
    expect(page.querySelector('app-resource-editor-page')).toBeNull();
    buttons[1].click();
    fixture.detectChanges();
    expect(page.querySelector('app-marketing-emails')).toBeNull();
    expect(page.querySelector('app-resource-editor-page')).toBeTruthy();
    expect(buttons[1].getAttribute('aria-current')).toBe('page');
    expect(
      Array.from(page.querySelectorAll('.web-menu-section-heading')).map((item) =>
        item.textContent?.trim(),
      ),
    ).toEqual(['Content', 'Promotion', 'Highlight']);
    buttons[4].click();
    fixture.detectChanges();
    expect(page.querySelector('app-spotlight-list')).toBeTruthy();
    expect(page.querySelector('app-resource-editor-page')).toBeNull();
    expect(buttons[4].getAttribute('aria-current')).toBe('page');
    expect(page.querySelector('#marketing-section-heading')?.textContent?.trim()).toBe('Spotlight');
    buttons[3].click();
    fixture.detectChanges();
    expect(page.querySelector('app-promo-dashboard')).toBeTruthy();
    expect(page.querySelector('app-spotlight-list')).toBeNull();
    expect(page.querySelector('.operations-tab-section-header')).toBeNull();
    buttons[0].click();
    fixture.detectChanges();
    expect(page.querySelector('app-marketing-emails')).toBeTruthy();
    expect(page.querySelector('a[href="/dashboard#platform-growth"]')).toBeTruthy();
  });
  it('opens the existing shared Guide Me dialog', () => {
    const fixture = TestBed.createComponent(PlatformMarketingPage);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button.platform-guide-trigger').click();
    fixture.detectChanges();
    expect(fixture.componentInstance.guideVisible()).toBe(true);
    const dialog = fixture.nativeElement.querySelector('app-guide-dialog');
    expect(dialog).toBeTruthy();
    dialog.dispatchEvent(new Event('closed'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-guide-dialog')).toBeNull();
  });
  it.each([
    ['MarketingEmails', 'Marketing Email'],
    ['ResourceCenter', 'Resource Center'],
    ['Promotions', 'Promo Codes'],
    ['Spotlight', 'Spotlight'],
  ] as const)('shows only authorized help for %s', (module, title) => {
    access.set({ ...access(), can_delegate: false, allowed_operations_modules: [module] });
    const fixture = TestBed.createComponent(PlatformMarketingPage);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button.platform-guide-trigger').click();
    fixture.detectChanges();
    const dialog = fixture.nativeElement.querySelector('app-guide-dialog');
    expect(dialog.topics.map((topic: { title: string }) => topic.title)).toEqual([title]);
    expect(dialog.initialTopic).toBe(title);
    access.set({ ...access(), allowed_operations_modules: [] });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('button.platform-guide-trigger')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-guide-dialog')).toBeNull();
  });
  it('removes entry points when platform authorization is revoked', () => {
    const fixture = TestBed.createComponent(PlatformMarketingPage);
    fixture.detectChanges();
    access.set({ organization_id: 'org', allowed: true, can_delegate: false, is_platform_operator: false });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-marketing-emails')).toBeNull();
    expect(fixture.nativeElement.querySelector('[role="alert"]').textContent).toContain(
      'Platform Account access is required',
    );
  });
});
