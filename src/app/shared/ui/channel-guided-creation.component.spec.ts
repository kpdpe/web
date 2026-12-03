vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { ChannelGuidedCreationComponent } from './channel-guided-creation.component';
import { ChannelGuidedCreationService } from './channel-guided-creation.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AiAssistantService } from '../../features/ai-assistant/ai-assistant.service';

describe('Shared guided channel page behavior', () => {
  let page: ChannelGuidedCreationComponent;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthSessionService,
          useValue: {
            session: () => ({
              accountId: 'org',
              organizationId: 'org',
              accountType: 'organization',
            }),
          },
        },
        { provide: AiAssistantService, useValue: {} },
      ],
    });
    page = TestBed.runInInjectionContext(() => new ChannelGuidedCreationComponent());
    page.channel = 'raffle';
    page.ngOnInit();
  });
  afterEach(() => vi.restoreAllMocks());
  it('starts in guided mode and exposes the unchanged manual editor only when toggled', () => {
    const emit = vi.spyOn(page.expertChange, 'emit');
    expect(page.expert.value).toBe(false);
    expect(page.step()).toBe(1);
    page.expert.setValue(true);
    expect(emit).toHaveBeenCalledWith(true);
  });
  it('advances to recommendation and retains it when returning to purpose', () => {
    const data = { result: { recommended_values: { name: 'Community' } } };
    vi.spyOn(ChannelGuidedCreationService.prototype, 'recommend').mockReturnValue(of(data));
    page.purpose.setValue('A community raffle to raise money for children and their families.');
    page.recommend();
    expect(page.step()).toBe(2);
    expect(page.recommendation()).toEqual(data);
    page.previous();
    expect(page.step()).toBe(1);
    expect(page.recommendation()).toEqual(data);
  });
  it('uses the existing card validation before publishing and blocks duplicate clicks', () => {
    const result = new Subject<Record<string, unknown>>();
    const publish = vi
      .spyOn(ChannelGuidedCreationService.prototype, 'publish')
      .mockReturnValue(result);
    const values = { name: 'Edited', campaign_id: 'chosen' };
    const submit = vi.fn(() => page.publishValues());
    page.recommendationCard = { values, submit } as any;
    page.publish();
    page.publish();
    expect(submit).toHaveBeenCalledTimes(1);
    expect(publish).toHaveBeenCalledTimes(1);
    expect(publish.mock.calls[0][1]).toBe(values);
    result.next({ result: { resource_id: 'saved' } });
    result.complete();
    expect(page.published()).toEqual({ result: { resource_id: 'saved' } });
  });
  it('does not publish while a staged editor is open', () => {
    const publish = vi.spyOn(ChannelGuidedCreationService.prototype, 'publish');
    page.recommendationCard = { editor: {}, values: { name: 'Community' } } as any;
    page.publish();
    expect(publish).not.toHaveBeenCalled();
  });
  it('Save validates the same card and uses the closed creation operation', () => {
    const save = vi
      .spyOn(ChannelGuidedCreationService.prototype, 'save')
      .mockReturnValue(of({ saved: true }));
    const values = { name: 'Private raffle' };
    page.recommendationCard = { values, submit: () => page.publishValues() } as any;
    page.publish(true);
    expect(save.mock.calls[0][1]).toEqual(values);
    expect(page.savedOnly()).toBe(true);
    expect(page.published()).toEqual({ saved: true });
  });
  it('Undo restores Store recommendation values without changing the saved baseline', () => {
    page.channel = 'store';
    const original = { name: 'Original', items: [{ name: 'Gift', price: 20 }] };
    page.recommendation.set({ result: { recommended_values: original } });
    page.storeCard = { values: { name: 'Changed' }, error: 'invalid' } as any;
    page.undo();
    expect(page.storeCard!.values).toEqual(original);
    expect(page.storeCard!.values).not.toBe(original);
  });
  it('shows a validation failure without losing the recommendation', () => {
    page.recommendation.set({ result: { recommended_values: { name: 'Community' } } });
    page.recommendationCard = { values: { name: 'Community' } } as any;
    vi.spyOn(ChannelGuidedCreationService.prototype, 'publish').mockReturnValue(
      throwError(() => new Error('Check ticket prices')),
    );
    page.publishValues();
    expect(page.message()).toBe('Check ticket prices');
    expect(page.recommendation()).not.toBeNull();
    expect(page.busy()).toBe(false);
  });
});
