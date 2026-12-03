import { AbstractControl } from '@angular/forms';
import { Component, OnDestroy, input, output, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
interface RecognitionResult {
  isFinal: boolean;
  length: number;
  [index: number]: { transcript: string };
}
interface Recognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult:
    ((event: { resultIndex: number; results: ArrayLike<RecognitionResult> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};
@Component({
  selector: 'app-speech-to-text',
  imports: [ButtonModule],
  templateUrl: './speech-to-text.component.html',
  styleUrl: './speech-to-text.component.css',
})
export class SpeechToTextComponent implements OnDestroy {
  readonly control = input<AbstractControl | null>(null);
  readonly maxLength = input<number | null>(null);
  readonly disabled = input(false);
  readonly textChange = output<string>();
  readonly micStateChange = output<boolean>();
  readonly error = output<string>();
  readonly listening = signal(false);
  readonly starting = signal(false);
  readonly transcript = signal('');
  readonly message = signal('');
  readonly waveform = signal<number[]>(Array(24).fill(5));
  private recognition?: Recognition;
  private stream?: MediaStream;
  private context?: AudioContext;
  private frame = 0;
  private destroyed = false;
  private startVersion = 0;
  private finalTranscript = '';
  async start(): Promise<void> {
    if (this.destroyed || this.disabled() || this.control()?.disabled || this.listening() || this.starting()) return;
    const ctor =
      (window as SpeechWindow).SpeechRecognition ||
      (window as SpeechWindow).webkitSpeechRecognition;
    if (!ctor) {
      this.fail('Speech recognition is not supported by this browser.');
      return;
    }
    this.message.set('');
    this.transcript.set('');
    this.finalTranscript = '';
    this.starting.set(true);
    const startVersion = ++this.startVersion;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (this.destroyed || startVersion !== this.startVersion) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      this.stream = stream;
      await this.startWaveform(stream);
      if (this.destroyed || startVersion !== this.startVersion) return;
      this.recognition = new ctor();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';
      this.recognition.onresult = (event) => {
        let interimTranscript = '';
        for (let index = event.resultIndex; index < event.results.length; index++) {
          const result = event.results[index];
          const text = result[0]?.transcript ?? '';
          if (result.isFinal) this.finalTranscript += `${text.trim()} `;
          else interimTranscript += text;
        }
        this.transcript.set(`${this.finalTranscript}${interimTranscript}`.trim());
      };
      this.recognition.onerror = (event) => {
        this.fail(
          ['not-allowed', 'service-not-allowed'].includes(event.error)
            ? 'Microphone permission was denied.'
            : 'Speech recognition failed: ' + event.error,
        );
        this.stop();
      };
      this.recognition.onend = () => {
        if (!this.listening() || this.destroyed) return;
        // Web restarts after a recognition session ends until the user confirms/cancels.
        try {
          this.recognition?.start();
        } catch {
          this.stop();
          this.fail('Speech recognition stopped. Please try again.');
        }
      };
      this.listening.set(true);
      this.micStateChange.emit(true);
      this.recognition.start();
    } catch (error) {
      if (this.destroyed || startVersion !== this.startVersion) return;
      this.stop();
      const name =
        typeof error === 'object' && error !== null && 'name' in error ? String(error.name) : '';
      this.fail(
        ['NotAllowedError', 'PermissionDeniedError'].includes(name)
          ? 'Microphone permission was denied. Please allow microphone access and try again.'
          : name === 'NotFoundError'
            ? 'No microphone was found on this device.'
            : 'Unable to start the microphone. Check browser permissions.',
      );
    } finally {
      if (startVersion === this.startVersion) this.starting.set(false);
    }
  }

  private async startWaveform(stream: MediaStream): Promise<void> {
    const AudioContextClass =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    this.context = context;
    if (context.state === 'suspended') await context.resume();
    if (this.destroyed || this.context !== context) return;
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.8;
    context.createMediaStreamSource(stream).connect(analyser);
    const samples = new Uint8Array(analyser.fftSize);
    const animate = () => {
      analyser.getByteTimeDomainData(samples);
      const samplesPerBar = Math.floor(samples.length / 24);
      this.waveform.set(
        Array.from({ length: 24 }, (_, bar) => {
          let sumOfSquares = 0;
          for (let index = 0; index < samplesPerBar; index++) {
            const value = (samples[bar * samplesPerBar + index] - 128) / 128;
            sumOfSquares += value * value;
          }
          return Math.max(5, Math.min(34, 5 + Math.sqrt(sumOfSquares / samplesPerBar) * 300));
        }),
      );
      this.frame = requestAnimationFrame(animate);
    };
    animate();
  }
  confirm(): void {
    const text = this.transcript().trim();
    this.stop();
    if (text && !this.disabled() && !this.control()?.disabled) {
      const control = this.control();
      if (control) {
        const combined = [String(control.value || '').trim(), text].filter(Boolean).join(' ');
        control.setValue(this.maxLength() == null ? combined : combined.slice(0, this.maxLength()!));
        control.markAsDirty(); control.markAsTouched();
      }
      this.textChange.emit(text);
    }
  }
  cancel(): void {
    this.stop();
    this.transcript.set('');
    this.finalTranscript = '';
    this.message.set('');
  }
  private stop(): void {
    this.startVersion++;
    this.starting.set(false);
    const recognition = this.recognition;
    this.recognition = undefined;
    if (recognition) {
      recognition.onend = null;
      recognition.onerror = null;
      recognition.onresult = null;
      try {
        recognition.abort();
      } catch {
        /* Recognition may already have ended. */
      }
    }
    cancelAnimationFrame(this.frame);
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = undefined;
    if (this.context) {
      void this.context.close().catch(() => {});
      this.context = undefined;
    }
    this.listening.set(false);
    this.waveform.set(Array(24).fill(5));
    if (!this.destroyed) this.micStateChange.emit(false);
  }
  private fail(message: string): void {
    this.message.set(message);
    this.error.emit(message);
  }
  ngOnDestroy(): void {
    this.destroyed = true;
    this.stop();
  }
}
