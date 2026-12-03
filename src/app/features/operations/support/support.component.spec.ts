import { provideRouter } from '@angular/router';
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { SupportComponent } from './support.component';
import { IncidentDetailComponent } from './incident-detail.component';
import { SupportService } from './support.service';
import { SupportIncident } from './support.models';

const incident = { incident_id: 'INC#one', generation: 'one', version: 4, status: 'Open', assigned_to: '', title: 'Failure' } as SupportIncident;
function setup(service: Partial<SupportService>) {
  TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: SupportService, useValue: service }] });
}
afterEach(() => { TestBed.resetTestingModule(); vi.restoreAllMocks(); });
describe('Support request lifecycle', () => {
  it('ignores obsolete list responses after filters change', async () => {
    let resolveOld!: (value: unknown) => void;
    const list = vi.fn().mockImplementationOnce(() => new Promise(resolve => resolveOld = resolve)).mockResolvedValue({ items: [incident], next_cursor: '' });
    setup({ list, summary: vi.fn().mockResolvedValue({ open: 1 }) });
    const component = TestBed.runInInjectionContext(() => new SupportComponent());
    const first = component.refresh();
    await component.refresh();
    resolveOld({ items: [], next_cursor: 'stale' }); await first;
    expect(component.items()).toEqual([incident]); expect(component.nextCursor()).toBe('');
    component.ngOnDestroy();
  });
  it('does not turn a failed API read into a healthy empty state', async () => {
    setup({ list: vi.fn().mockRejectedValue({ status: 503 }), summary: vi.fn().mockRejectedValue({ status: 503 }) });
    const component = TestBed.runInInjectionContext(() => new SupportComponent());
    await component.refresh();
    expect(component.error()).not.toBe(''); expect(component.summary()).toBeNull();
    component.ngOnDestroy();
  });
  it('retains an unsaved note and current version when a concurrent update conflicts', async () => {
    const update = vi.fn().mockRejectedValue({ status: 409 }); setup({ update });
    const component = TestBed.runInInjectionContext(() => new IncidentDetailComponent());
    component.incident = incident; component.ngOnChanges(); component.note = 'Retain my investigation';
    await component.save('note', component.note);
    expect(component.note).toBe('Retain my investigation'); expect(component.current()?.version).toBe(4);
    expect(component.error()).toContain('changed'); expect(component.success()).toBe('');
  });
  it('clears a note only after a successful backend update', async () => {
    setup({ update: vi.fn().mockResolvedValue({ ...incident, version: 5 }) });
    const component = TestBed.runInInjectionContext(() => new IncidentDetailComponent());
    component.incident = incident; component.ngOnChanges(); component.note = 'Saved investigation';
    await component.save('note', component.note);
    expect(component.note).toBe(''); expect(component.current()?.version).toBe(5);
  });
  it('does not accept detail responses after component destruction', async () => {
    let resolve!: (value: SupportIncident) => void;
    setup({ detail: vi.fn().mockImplementation(() => new Promise(done => resolve = done)) });
    const component = TestBed.runInInjectionContext(() => new SupportComponent());
    const opening = component.open(incident); component.ngOnDestroy(); resolve(incident); await opening;
    expect(component.selected()).toBeNull();
  });
});
