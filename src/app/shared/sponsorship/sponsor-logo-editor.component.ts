import { Component, Input, Output, EventEmitter, OnDestroy, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { FilePickerComponent } from '../ui/file-picker.component';

@Component({
  selector: 'app-sponsor-logo-editor',
  imports: [ButtonModule, FilePickerComponent],
  templateUrl: './sponsor-logo-editor.component.html',
  styleUrl: './sponsor-logo-editor.component.css',
})
export class SponsorLogoEditorComponent implements OnDestroy {
  @Input() disabled = false;
  @Output() saveImage = new EventEmitter<string>();
  readonly preview = signal('');
  readonly error = signal('');
  readonly loading = signal(false);
  @Input() savedPreview = '';
  @Input() previewMessage = 'No logo uploaded';
  readonly source = signal('');
  readonly draggingFile = signal(false);
  readonly crop = signal({ x: 0, y: 0, width: 100, height: 100 });
  readonly handles = ['nw', 'ne', 'sw', 'se'] as const;
  private image?: HTMLImageElement;
  private generation = 0;
  async choose(file: File): Promise<void> {
    if (this.disabled) return;
    const generation = ++this.generation;
    this.error.set('');
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      this.error.set('Choose a PNG or JPG logo up to 2 MB.');
      return;
    }
    this.loading.set(true);
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (generation !== this.generation) return;
      if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth * image.naturalHeight > 25000000)
        throw new Error('Choose an image smaller than 25 megapixels.');
      this.image = image;
      const sourceCanvas = document.createElement('canvas');
      const sourceScale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
      sourceCanvas.width = Math.round(image.naturalWidth * sourceScale);
      sourceCanvas.height = Math.round(image.naturalHeight * sourceScale);
      sourceCanvas.getContext('2d')!.drawImage(image, 0, 0, sourceCanvas.width, sourceCanvas.height);
      this.source.set(sourceCanvas.toDataURL('image/png'));
      this.crop.set({ x: 0, y: 0, width: 100, height: 100 });
      this.render();
    } catch (error) {
      if (generation === this.generation) this.error.set(error instanceof Error ? error.message : 'Unable to read this logo.');
    } finally {
      URL.revokeObjectURL(url);
      if (generation === this.generation) this.loading.set(false);
    }
  }
  private drag?: { x: number; y: number; mode: string; box: { x: number; y: number; width: number; height: number }; bounds: DOMRect };
  drop(event: DragEvent): void {
    event.preventDefault();
    this.draggingFile.set(false);
    if (this.disabled) return;
    const files = event.dataTransfer?.files;
    if (!files || files.length !== 1) { this.error.set('Drop one PNG or JPG logo.'); return; }
    void this.choose(files[0]);
  }
  dragOver(event: DragEvent): void {
    event.preventDefault();
    if (!this.disabled) this.draggingFile.set(true);
  }
  startCrop(event: PointerEvent, mode: string, surface: HTMLElement): void {
    if (this.disabled || !this.image) return;
    event.preventDefault();
    event.stopPropagation();
    surface.setPointerCapture(event.pointerId);
    this.drag = { x: event.clientX, y: event.clientY, mode, box: { ...this.crop() }, bounds: surface.getBoundingClientRect() };
  }
  moveCrop(event: PointerEvent): void {
    if (!this.drag || this.disabled) return;
    const { box, bounds, mode } = this.drag;
    const dx = (event.clientX - this.drag.x) / bounds.width * 100;
    const dy = (event.clientY - this.drag.y) / bounds.height * 100;
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
    if (mode === 'move') {
      this.crop.set({ ...box, x: clamp(box.x + dx, 0, 100 - box.width), y: clamp(box.y + dy, 0, 100 - box.height) });
    } else {
      let left = box.x, top = box.y, right = box.x + box.width, bottom = box.y + box.height;
      if (mode.includes('w')) left = clamp(left + dx, 0, right - 5);
      if (mode.includes('e')) right = clamp(right + dx, left + 5, 100);
      if (mode.includes('n')) top = clamp(top + dy, 0, bottom - 5);
      if (mode.includes('s')) bottom = clamp(bottom + dy, top + 5, 100);
      this.crop.set({ x: left, y: top, width: right - left, height: bottom - top });
    }
    this.render();
  }
  stopCrop(): void { this.drag = undefined; }
  fit(): void {
    if (this.disabled) return;
    this.crop.set({ x: 0, y: 0, width: 100, height: 100 });
    this.render();
  }
  cropKey(event: KeyboardEvent): void {
    const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!delta || this.disabled) return;
    event.preventDefault();
    const box = this.crop();
    this.crop.set(event.shiftKey
      ? { ...box, width: Math.max(5, Math.min(100 - box.x, box.width + delta[0])), height: Math.max(5, Math.min(100 - box.y, box.height + delta[1])) }
      : { ...box, x: Math.max(0, Math.min(100 - box.width, box.x + delta[0])), y: Math.max(0, Math.min(100 - box.height, box.y + delta[1])) });
    this.render();
  }
  render(): void {
    if (!this.image) return;
    const box = this.crop();
    const sx = this.image.naturalWidth * box.x / 100, sy = this.image.naturalHeight * box.y / 100;
    const sw = this.image.naturalWidth * box.width / 100, sh = this.image.naturalHeight * box.height / 100;
    const canvas = document.createElement('canvas');
    canvas.width = 684; canvas.height = 180;
    const context = canvas.getContext('2d');
    if (!context) { this.error.set('Your browser could not prepare this logo.'); return; }
    const scale = Math.min(684 / sw, 180 / sh);
    context.drawImage(this.image, sx, sy, sw, sh, (684 - sw * scale) / 2, (180 - sh * scale) / 2, sw * scale, sh * scale);
    this.preview.set(canvas.toDataURL('image/png'));
  }
  save(): void {
    if (!this.disabled && !this.loading() && this.preview()) this.saveImage.emit(this.preview().split(',')[1]);
  }
  discard(): void {
    this.generation++;
    this.image = undefined;
    this.preview.set('');
    this.error.set('');
    this.loading.set(false);
    this.source.set('');
    this.stopCrop();
  }
  ngOnDestroy(): void { this.generation++; }
}
