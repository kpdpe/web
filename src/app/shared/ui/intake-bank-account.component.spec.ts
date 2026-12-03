import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { IntakeBankAccountComponent } from './intake-bank-account.component';
import { CampaignService } from '../../features/campaign/campaign.service';
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);

// The embedded captain imports DialogModule; mock its vendor package as well.
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

const stripe = vi.hoisted(() => ({ collectBankAccountToken: vi.fn() }));
vi.mock('@stripe/stripe-js', () => ({ loadStripe: vi.fn(async () => stripe) }));
describe('Intake bank selection', () => {
  const service = {
    getExternalBankAccounts: vi.fn(),
    createExternalBankAccountSession: vi.fn(),
    attachExternalBankAccount: vi.fn(),
  };
  beforeEach(() => {
    vi.resetAllMocks();
    service.getExternalBankAccounts.mockReturnValue(
      of([{ id: 'bank', bank_name: 'Example', last4: '1234' }]),
    );
    TestBed.configureTestingModule({
      providers: [{ provide: CampaignService, useValue: service }],
    });
  });
  function create() {
    const component = TestBed.runInInjectionContext(() => new IntakeBankAccountComponent());
    Object.defineProperty(component, 'organizationId', { value: () => 'organization' });
    return component;
  }
  it('emits the complete selected account rather than an ID-only substitute', async () => {
    const component = create();
    const emit = vi.spyOn(component.selectedChange, 'emit');
    await component.load();
    component.select('bank');
    expect(emit).toHaveBeenCalledWith({ id: 'bank', bank_name: 'Example', last4: '1234' });
  });
  it('does not attach on Stripe cancellation or failure', async () => {
    const component = create();
    service.createExternalBankAccountSession.mockReturnValue(of('test-secret'));
    stripe.collectBankAccountToken.mockResolvedValue({ error: { message: 'Cancelled' } });
    await component.add();
    expect(service.attachExternalBankAccount).not.toHaveBeenCalled();
    expect(component.busy()).toBe(false);
  });
  it('attaches only the token returned by Stripe to the same organization', async () => {
    const component = create();
    service.createExternalBankAccountSession.mockReturnValue(of('test-secret'));
    stripe.collectBankAccountToken.mockResolvedValue({ token: { id: 'bank-token' } });
    service.attachExternalBankAccount.mockReturnValue(of({}));
    await component.add();
    expect(service.attachExternalBankAccount).toHaveBeenCalledWith('organization', 'bank-token');
    expect(component.busy()).toBe(false);
  });
  it('surfaces failed account loading', async () => {
    const component = create();
    service.getExternalBankAccounts.mockReturnValue(throwError(() => new Error('Failed')));
    await component.load();
    expect(component.message()).toContain('Unable to load');
  });
});
