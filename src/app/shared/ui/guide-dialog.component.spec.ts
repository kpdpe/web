vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
import { TestBed } from '@angular/core/testing';
import { GuideDialogComponent } from './guide-dialog.component';

describe('Standard Guide Me behavior', () => {
  let resize: () => void;
  const disconnect = vi.fn();
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {}
        disconnect = disconnect;
      },
    );
    TestBed.configureTestingModule({ imports: [GuideDialogComponent] });
    TestBed.overrideComponent(GuideDialogComponent, {
      set: { imports: [], template: '<ol #instructions><li>Instructions</li></ol>' },
    });
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.unstubAllGlobals();
  });
  function setup() {
    const fixture = TestBed.createComponent(GuideDialogComponent);
    fixture.componentRef.setInput('topics', [
      { title: 'First', steps: ['One'], video: 'first.mp4' },
      { title: 'Second', steps: ['Two'], video: 'second.mp4' },
    ]);
    fixture.detectChanges();
    return fixture;
  }
  it('uses the caller context and collapses the text when changing topics', () => {
    const fixture = setup();
    fixture.componentRef.setInput('initialTopic', 'Second');
    fixture.detectChanges();
    expect(fixture.componentInstance.topic().title).toBe('Second');
    fixture.componentInstance.expanded.set(true);
    fixture.componentInstance.selectTopic('First');
    expect(fixture.componentInstance.expanded()).toBe(false);
    expect(fixture.componentInstance.topic().video).toBe('first.mp4');
  });
  it('shows More only when wrapped instructions exceed the preview and remeasures on resize', () => {
    const fixture = setup();
    const list = fixture.nativeElement.querySelector('ol');
    Object.defineProperty(list, 'scrollHeight', { value: 300, configurable: true });
    resize();
    expect(fixture.componentInstance.overflowing()).toBe(true);
    Object.defineProperty(list, 'scrollHeight', { value: 100, configurable: true });
    resize();
    expect(fixture.componentInstance.overflowing()).toBe(false);
    fixture.destroy();
    expect(disconnect).toHaveBeenCalled();
  });
  it('rejects non-YouTube frame sources', () => {
    const fixture = setup();
    fixture.componentRef.setInput('topics', [
      { title: 'Unsafe', steps: [], embed: 'https://example.com/embed/video' },
    ]);
    fixture.detectChanges();
    expect(fixture.componentInstance.embedUrl()).toBeNull();
  });
});
