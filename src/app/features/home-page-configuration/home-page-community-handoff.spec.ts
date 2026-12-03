import { TestBed } from '@angular/core/testing';
import { HomePageConfigurationPage } from './home-page-configuration.page';
import { HomePageConfigurationService } from './home-page-configuration.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

// These tests cover the navigation hint, not Syncfusion rendering.
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

// The embedded captain imports DialogModule; mock its vendor package as well.
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

describe('Organization community invitation handoff', () => {
  const joinCommunityRequestForCommunity = vi.fn();

  function createPage(accountType = 'organization') {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthSessionService,
          useValue: { session: () => ({ accountType, organizationId: 'organization-a' }) },
        },
        { provide: HomePageConfigurationService, useValue: { joinCommunityRequestForCommunity } },
      ],
    });
    // Profile loading is independent; do not start unrelated API workflows in this test.
    vi.spyOn(
      HomePageConfigurationPage.prototype as unknown as { load(): void },
      'load',
    ).mockImplementation(() => {});
    return TestBed.runInInjectionContext(() => new HomePageConfigurationPage());
  }

  beforeEach(() => {
    localStorage.removeItem('communityId');
    joinCommunityRequestForCommunity.mockClear();
  });
  afterEach(() => {
    localStorage.removeItem('communityId');
    localStorage.removeItem('unrelated-test-key');
    vi.restoreAllMocks();
  });

  it('opens Community once without submitting membership or clearing unrelated storage', () => {
    localStorage.setItem('communityId', 'invited-community');
    localStorage.setItem('unrelated-test-key', 'retained');
    const page = createPage();
    expect(page.activeTab()).toBe('community');
    expect(localStorage.getItem('communityId')).toBeNull();
    expect(localStorage.getItem('unrelated-test-key')).toBe('retained');
    expect(joinCommunityRequestForCommunity).not.toHaveBeenCalled();
  });

  it('keeps the normal landing tab without an invitation', () => {
    expect(createPage().activeTab()).toBe('organization');
  });

  it('does not consume an organization invitation for staff', () => {
    localStorage.setItem('communityId', 'invited-community');
    expect(createPage('staff').activeTab()).toBe('organization');
    expect(localStorage.getItem('communityId')).toBe('invited-community');
  });
});
