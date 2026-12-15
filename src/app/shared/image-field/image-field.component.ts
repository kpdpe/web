import { Component, Input, Output, EventEmitter, ViewChild, HostBinding } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { FilePickerComponent } from '../ui/file-picker.component';

@Component({
  selector: 'app-image-field',
  imports: [ButtonModule, FilePickerComponent, NgTemplateOutlet],
  templateUrl: './image-field.component.html',
  styleUrl: './image-field.component.css',
})
export class ImageFieldComponent {
  @ViewChild('selectFile') private picker?: FilePickerComponent;
  @Input() accept = '.jpg,.jpeg,.bmp,.gif,.png';
  @Input() uploadText = '';
  @Input() helperText = '';
  @Input() disabled = false;
  @Input() previewUrl = '';
  @Input() label = 'Logo';
  @Input() imageAlt = 'Logo';
  @Input() wrapperClass = 'form-group mb-2 col-sm-12';
  @Input() uploadClass = '';
  @Input() allowDrop = false;
  @Input() buttonPicker = false;
  @Output() readonly selected = new EventEmitter<File>();
  @Output() readonly removed = new EventEmitter<MouseEvent>();
  @HostBinding('class') get classes(): string {
    return this.wrapperClass;
  }

  clear(): void {
    this.picker?.clear();
  }
  openPicker(): void {
    if (!this.disabled) this.picker?.click();
  }
  preventDrop(event: DragEvent): void {
    if (this.allowDrop) event.preventDefault();
  }
  drop(event: DragEvent): void {
    if (!this.allowDrop) return;
    event.preventDefault();
    if (this.disabled) return;
    const file = event.dataTransfer?.files[0];
    if (file) this.selected.emit(file);
  }
}
