import { Component, ViewChild, input, output } from '@angular/core';
import {
  SelectedEventArgs,
  UploaderComponent,
  UploaderModule,
} from '@syncfusion/ej2-angular-inputs';

/** Syncfusion file selection for editors with their own upload button and preview. */
@Component({
  selector: 'app-file-picker',
  imports: [UploaderModule],
  templateUrl: './file-picker.component.html',
  styleUrl: './file-picker.component.css',
})
export class FilePickerComponent {
  @ViewChild('uploader') private uploader?: UploaderComponent;
  readonly accept = input('');
  readonly showFileList = input(true);
  readonly selected = output<File>();
  clear(): void {
    this.uploader?.clearAll();
  }
  click(): void {
    this.uploader?.clearAll();
    const element = this.uploader?.element;
    if (element instanceof HTMLInputElement) element.click();
  }
  select(event: SelectedEventArgs): void {
    const file = event.filesData?.[0];
    if (file && file.statusCode !== '0' && file.rawFile instanceof File)
      this.selected.emit(file.rawFile);
  }
}
