import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { describe, it, expect, vi } from 'vitest';
import { CommunicationComponent } from './communication.component';
import { CommunicationService } from './communication.service';

function setup(sample: boolean) {
  const api = { list: vi.fn(async () => ({ rows: [], partial: false })), details: vi.fn() };
  const navigate = vi.fn();
  TestBed.configureTestingModule({
    imports: [CommunicationComponent],
    providers: [
      { provide: CommunicationService, useValue: api },
      { provide: Router, useValue: { navigate } },
      { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap({}) } } },
    ],
  }).overrideComponent(CommunicationComponent, { set: { template: '', imports: [] } });
  const fixture = TestBed.createComponent(CommunicationComponent);
  for (const [key, value] of Object.entries({
    org: 'org',
    sample,
    zone: 'UTC',
    delegated: true,
    page: 'overview',
  }))
    fixture.componentRef.setInput(key, value);
  fixture.detectChanges();
  return { fixture, report: fixture.componentInstance, api, navigate };
}
describe('CRM report context', () => {
  it('uses isolated samples for overview, history and detail', () => {
    const { fixture, report, api, navigate } = setup(true);
    expect(report.rows()).toHaveLength(18);
    fixture.componentRef.setInput('page', 'history');
    report.search.set('sch-1028');
    fixture.detectChanges();
    expect(report.rows()).toHaveLength(1);
    const row = report.rows()[0];
    report.navigate('history', row.key);
    expect(navigate.mock.calls[0][1].queryParams.batch).toBe(row.key);
    fixture.componentRef.setInput('batch', row.key);
    fixture.detectChanges();
    expect(report.activity().length).toBe(row.messages);
    expect(api.list).not.toHaveBeenCalled();
    expect(api.details).not.toHaveBeenCalled();
  });
  it('compares only the selected channel in sample periods', () => {
    const { fixture, report } = setup(true);
    for (const page of ['SMS', 'Social']) {
      fixture.componentRef.setInput('page', page);
      fixture.detectChanges();
      expect(report.filteredPrior().length).toBeGreaterThan(0);
      expect(report.filteredPrior().every((b) => b.channel === page)).toBe(true);
    }
  });
  it('keeps identity-based SMS queries out of delegated organization views', () => {
    const { api } = setup(false);
    expect(api.list.mock.calls.map((args: unknown[]) => args[0])).toEqual(['Email', 'Social']);
  });
});
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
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
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-charts',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
