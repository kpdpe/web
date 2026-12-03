import { Component, output, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function SpeechToTextComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 2);
    i0.ɵɵlistener("click", function SpeechToTextComponent_Conditional_0_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.start()); });
    i0.ɵɵelement(1, "i", 3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r1.starting());
} }
function SpeechToTextComponent_Conditional_1_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "span", 12);
} if (rf & 2) {
    const height_r4 = ctx.$implicit;
    i0.ɵɵstyleProp("height", height_r4, "px");
} }
function SpeechToTextComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 4)(1, "button", 5);
    i0.ɵɵlistener("click", function SpeechToTextComponent_Conditional_1_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.cancel()); });
    i0.ɵɵelement(2, "i", 6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 7);
    i0.ɵɵrepeaterCreate(4, SpeechToTextComponent_Conditional_1_For_5_Template, 1, 2, "span", 8, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 9);
    i0.ɵɵlistener("click", function SpeechToTextComponent_Conditional_1_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.confirm()); });
    i0.ɵɵelement(7, "i", 10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "p", 11);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r1.waveform());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.transcript());
} }
function SpeechToTextComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.message());
} }
function SpeechToTextComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 1);
    i0.ɵɵtext(1, "Waiting for microphone access\u2026");
    i0.ɵɵelementEnd();
} }
export class SpeechToTextComponent {
    textChange = output();
    micStateChange = output();
    error = output();
    listening = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "listening" }] : /* istanbul ignore next */ []));
    starting = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "starting" }] : /* istanbul ignore next */ []));
    transcript = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "transcript" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    waveform = signal(Array(24).fill(5), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "waveform" }] : /* istanbul ignore next */ []));
    recognition;
    stream;
    context;
    frame = 0;
    destroyed = false;
    startVersion = 0;
    finalTranscript = '';
    async start() {
        if (this.destroyed || this.listening() || this.starting())
            return;
        const ctor = window.SpeechRecognition ||
            window.webkitSpeechRecognition;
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
            if (this.destroyed || startVersion !== this.startVersion)
                return;
            this.recognition = new ctor();
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.lang = 'en-US';
            this.recognition.onresult = (event) => {
                let interimTranscript = '';
                for (let index = event.resultIndex; index < event.results.length; index++) {
                    const result = event.results[index];
                    const text = result[0]?.transcript ?? '';
                    if (result.isFinal)
                        this.finalTranscript += `${text.trim()} `;
                    else
                        interimTranscript += text;
                }
                this.transcript.set(`${this.finalTranscript}${interimTranscript}`.trim());
            };
            this.recognition.onerror = (event) => {
                this.fail(['not-allowed', 'service-not-allowed'].includes(event.error)
                    ? 'Microphone permission was denied.'
                    : 'Speech recognition failed: ' + event.error);
                this.stop();
            };
            this.recognition.onend = () => {
                if (!this.listening() || this.destroyed)
                    return;
                // Web restarts after a recognition session ends until the user confirms/cancels.
                try {
                    this.recognition?.start();
                }
                catch {
                    this.stop();
                    this.fail('Speech recognition stopped. Please try again.');
                }
            };
            this.listening.set(true);
            this.micStateChange.emit(true);
            this.recognition.start();
        }
        catch (error) {
            if (this.destroyed || startVersion !== this.startVersion)
                return;
            this.stop();
            const name = typeof error === 'object' && error !== null && 'name' in error ? String(error.name) : '';
            this.fail(['NotAllowedError', 'PermissionDeniedError'].includes(name)
                ? 'Microphone permission was denied. Please allow microphone access and try again.'
                : name === 'NotFoundError'
                    ? 'No microphone was found on this device.'
                    : 'Unable to start the microphone. Check browser permissions.');
        }
        finally {
            if (startVersion === this.startVersion)
                this.starting.set(false);
        }
    }
    async startWaveform(stream) {
        const AudioContextClass = window.AudioContext ||
            window.webkitAudioContext;
        if (!AudioContextClass)
            return;
        const context = new AudioContextClass();
        this.context = context;
        if (context.state === 'suspended')
            await context.resume();
        if (this.destroyed || this.context !== context)
            return;
        const analyser = context.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.8;
        context.createMediaStreamSource(stream).connect(analyser);
        const samples = new Uint8Array(analyser.fftSize);
        const animate = () => {
            analyser.getByteTimeDomainData(samples);
            const samplesPerBar = Math.floor(samples.length / 24);
            this.waveform.set(Array.from({ length: 24 }, (_, bar) => {
                let sumOfSquares = 0;
                for (let index = 0; index < samplesPerBar; index++) {
                    const value = (samples[bar * samplesPerBar + index] - 128) / 128;
                    sumOfSquares += value * value;
                }
                return Math.max(5, Math.min(34, 5 + Math.sqrt(sumOfSquares / samplesPerBar) * 300));
            }));
            this.frame = requestAnimationFrame(animate);
        };
        animate();
    }
    confirm() {
        const text = this.transcript().trim();
        this.stop();
        if (text)
            this.textChange.emit(text);
    }
    cancel() {
        this.stop();
        this.transcript.set('');
        this.finalTranscript = '';
        this.message.set('');
    }
    stop() {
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
            }
            catch {
                /* Recognition may already have ended. */
            }
        }
        cancelAnimationFrame(this.frame);
        this.stream?.getTracks().forEach((track) => track.stop());
        this.stream = undefined;
        if (this.context) {
            void this.context.close().catch(() => { });
            this.context = undefined;
        }
        this.listening.set(false);
        this.waveform.set(Array(24).fill(5));
        if (!this.destroyed)
            this.micStateChange.emit(false);
    }
    fail(message) {
        this.message.set(message);
        this.error.emit(message);
    }
    ngOnDestroy() {
        this.destroyed = true;
        this.stop();
    }
    static ɵfac = function SpeechToTextComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SpeechToTextComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SpeechToTextComponent, selectors: [["app-speech-to-text"]], outputs: { textChange: "textChange", micStateChange: "micStateChange", error: "error" }, decls: 4, vars: 3, consts: [["ejs-button", "", "type", "button", "aria-label", "Start speech to text", 1, "speech-mic-button", 3, "disabled"], ["role", "status"], ["ejs-button", "", "type", "button", "aria-label", "Start speech to text", 1, "speech-mic-button", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-mic-fill"], [1, "speech-recording"], ["ejs-button", "", "type", "button", "aria-label", "Cancel speech", 1, "speech-action", "speech-cancel", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-x"], ["aria-hidden", "true", 1, "speech-wave"], [1, "speech-bar", 3, "height"], ["ejs-button", "", "type", "button", "aria-label", "Use speech", 1, "speech-action", "speech-confirm", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-check"], ["aria-live", "polite"], [1, "speech-bar"]], template: function SpeechToTextComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, SpeechToTextComponent_Conditional_0_Template, 2, 1, "button", 0)(1, SpeechToTextComponent_Conditional_1_Template, 10, 1);
            i0.ɵɵconditionalCreate(2, SpeechToTextComponent_Conditional_2_Template, 2, 1, "small", 1);
            i0.ɵɵconditionalCreate(3, SpeechToTextComponent_Conditional_3_Template, 2, 0, "small", 1);
        } if (rf & 2) {
            i0.ɵɵconditional(!ctx.listening() ? 0 : 1);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.message() ? 2 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.starting() ? 3 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent], styles: ["[_nghost-%COMP%] {\n  display: inline-block;\n}\n.speech-mic-button[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f1f3f5;\n  color: #333;\n  cursor: pointer;\n  font-size: 16px;\n  transition: all 0.15s ease;\n}\n.speech-mic-button[_ngcontent-%COMP%]:hover {\n  background: #e9ecef;\n  transform: scale(1.05);\n}\n.speech-mic-button[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n.speech-recording[_ngcontent-%COMP%] {\n  display: flex;\n  height: 40px;\n  gap: 4px;\n  padding: 0 5px;\n  border-radius: 22px;\n  background: #f1f3f5;\n  align-items: center;\n}\n.speech-wave[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  height: 40px;\n  width: 120px;\n  justify-content: center;\n  overflow: hidden;\n}\n.speech-wave[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  width: 3px;\n  height: 5px;\n  min-height: 5px;\n  max-height: 34px;\n  flex-shrink: 0;\n  background: #555;\n  transition: height 50ms ease;\n  border-radius: 3px;\n}\n.speech-action[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 15px;\n}\n.speech-cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  color: #555;\n}\n.speech-confirm[_ngcontent-%COMP%] {\n  background: #222;\n  color: #fff;\n}\n.speech-confirm[_ngcontent-%COMP%]:hover {\n  background: #000;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SpeechToTextComponent, [{
        type: Component,
        args: [{ selector: 'app-speech-to-text', imports: [ButtonModule], template: "@if (!listening()) {\n  <button\n    ejs-button\n    type=\"button\"\n    class=\"speech-mic-button\"\n    [disabled]=\"starting()\"\n    (click)=\"start()\"\n    aria-label=\"Start speech to text\"\n  >\n    <i class=\"bi bi-mic-fill\" aria-hidden=\"true\"></i>\n  </button>\n} @else {\n  <div class=\"speech-recording\">\n    <button\n      ejs-button\n      type=\"button\"\n      class=\"speech-action speech-cancel\"\n      (click)=\"cancel()\"\n      aria-label=\"Cancel speech\"\n    >\n      <i class=\"bi bi-x\" aria-hidden=\"true\"></i>\n    </button>\n    <div class=\"speech-wave\" aria-hidden=\"true\">\n      @for (height of waveform(); track $index) {\n        <span class=\"speech-bar\" [style.height.px]=\"height\"></span>\n      }\n    </div>\n    <button\n      ejs-button\n      type=\"button\"\n      class=\"speech-action speech-confirm\"\n      (click)=\"confirm()\"\n      aria-label=\"Use speech\"\n    >\n      <i class=\"bi bi-check\" aria-hidden=\"true\"></i>\n    </button>\n  </div>\n  <p aria-live=\"polite\">{{ transcript() }}</p>\n}\n@if (message()) {\n  <small role=\"status\">{{ message() }}</small>\n}\n@if (starting()) {\n  <small role=\"status\">Waiting for microphone access\u2026</small>\n}\n", styles: [":host {\n  display: inline-block;\n}\n.speech-mic-button {\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f1f3f5;\n  color: #333;\n  cursor: pointer;\n  font-size: 16px;\n  transition: all 0.15s ease;\n}\n.speech-mic-button:hover {\n  background: #e9ecef;\n  transform: scale(1.05);\n}\n.speech-mic-button:active {\n  transform: scale(0.95);\n}\n.speech-recording {\n  display: flex;\n  height: 40px;\n  gap: 4px;\n  padding: 0 5px;\n  border-radius: 22px;\n  background: #f1f3f5;\n  align-items: center;\n}\n.speech-wave {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  height: 40px;\n  width: 120px;\n  justify-content: center;\n  overflow: hidden;\n}\n.speech-wave span {\n  display: block;\n  width: 3px;\n  height: 5px;\n  min-height: 5px;\n  max-height: 34px;\n  flex-shrink: 0;\n  background: #555;\n  transition: height 50ms ease;\n  border-radius: 3px;\n}\n.speech-action {\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 15px;\n}\n.speech-cancel {\n  background: transparent;\n  color: #555;\n}\n.speech-confirm {\n  background: #222;\n  color: #fff;\n}\n.speech-confirm:hover {\n  background: #000;\n}\n"] }]
    }], null, { textChange: [{ type: i0.Output, args: ["textChange"] }], micStateChange: [{ type: i0.Output, args: ["micStateChange"] }], error: [{ type: i0.Output, args: ["error"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SpeechToTextComponent, { className: "SpeechToTextComponent", filePath: "src/app/shared/ui/speech-to-text.component.ts", lineNumber: 30 }); })();
