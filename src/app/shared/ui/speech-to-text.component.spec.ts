import { FormControl } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SpeechToTextComponent } from './speech-to-text.component';
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);

class MockRecognition {
  static latest: MockRecognition;
  continuous = false;
  interimResults = false;
  lang = '';
  onresult?: (event: {
    resultIndex: number;
    results: { isFinal: boolean; length: number; 0: { transcript: string } }[];
  }) => void;
  onend?: () => void;
  onerror?: (event: { error: string }) => void;
  start = vi.fn();
  abort = vi.fn();
  constructor() {
    MockRecognition.latest = this;
  }
}
const components: SpeechToTextComponent[] = [];
function setup() {
  const stopTrack = vi.fn();
  const stream = { getTracks: () => [{ stop: stopTrack }] } as unknown as MediaStream;
  const getUserMedia = vi.fn(() => Promise.resolve(stream));
  vi.stubGlobal('SpeechRecognition', MockRecognition);
  vi.stubGlobal('AudioContext', undefined);
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia } });
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
  const component = TestBed.runInInjectionContext(() => new SpeechToTextComponent());
  components.push(component);
  return { component, getUserMedia, stream, stopTrack };
}
afterEach(() => {
  components.splice(0).forEach((component) => component.ngOnDestroy());
  vi.unstubAllGlobals();
});

describe('Source speech-control behavior', () => {
  it('retains final speech across recognition restarts and emits it on confirmation', async () => {
    const { component, stopTrack } = setup();
    const emitted: string[] = [];
    component.textChange.subscribe((text) => emitted.push(text));
    await component.start();
    const recognition = MockRecognition.latest;
    recognition.onresult?.({
      resultIndex: 0,
      results: [{ isFinal: true, length: 1, 0: { transcript: 'Support our mission' } }],
    });
    recognition.onend?.();
    expect(recognition.start).toHaveBeenCalledTimes(2);
    recognition.onresult?.({
      resultIndex: 0,
      results: [{ isFinal: true, length: 1, 0: { transcript: 'today' } }],
    });
    component.confirm();
    expect(emitted).toEqual(['Support our mission today']);
    expect(stopTrack).toHaveBeenCalledOnce();
    expect(component.listening()).toBe(false);
    expect(component.waveform()).toEqual(Array(24).fill(5));
  });
  it('prevents overlapping permission requests and stops a stream resolved after destruction', async () => {
    const { component, getUserMedia, stream, stopTrack } = setup();
    let resolve!: (stream: MediaStream) => void;
    getUserMedia.mockReturnValue(
      new Promise((value) => {
        resolve = value;
      }),
    );
    const first = component.start();
    await component.start();
    expect(getUserMedia).toHaveBeenCalledOnce();
    component.ngOnDestroy();
    resolve(stream);
    await first;
    expect(stopTrack).toHaveBeenCalledOnce();
    expect(component.listening()).toBe(false);
  });
  it('clears cancelled speech without emitting it', async () => {
    const { component } = setup();
    const emitted = vi.fn();
    component.textChange.subscribe(emitted);
    await component.start();
    component.transcript.set('Do not submit this');
    component.cancel();
    expect(component.transcript()).toBe('');
    expect(emitted).not.toHaveBeenCalled();
  });
  it('reports denied permission without starting recognition', async () => {
    const { component, getUserMedia } = setup();
    getUserMedia.mockRejectedValue(new DOMException('Denied', 'NotAllowedError'));
    await component.start();
    expect(component.message()).toContain('permission was denied');
    expect(component.starting()).toBe(false);
    expect(component.listening()).toBe(false);
  });
});

it('appends confirmed speech to the current form value and updates validation state', () => {
 const { component } = setup(); const control = new FormControl('Existing purpose'); vi.spyOn(component, 'control').mockReturnValue(control); component.transcript.set('spoken words'); component.confirm(); expect(control.value).toBe('Existing purpose spoken words'); expect(control.dirty).toBe(true); expect(control.touched).toBe(true);
});
it('leaves the field unchanged when canceled or disabled and respects its maximum length', () => {
 const { component } = setup(); const control = new FormControl('Hello'); vi.spyOn(component, 'control').mockReturnValue(control); component.transcript.set('discard'); component.cancel(); expect(control.value).toBe('Hello'); control.disable(); component.transcript.set('discard'); component.confirm(); expect(control.value).toBe('Hello'); control.enable(); vi.spyOn(component, 'maxLength').mockReturnValue(8); component.transcript.set('world'); component.confirm(); expect(control.value).toBe('Hello wo');
});
