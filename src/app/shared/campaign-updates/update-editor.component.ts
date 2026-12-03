import { Component, Input, Output, EventEmitter } from '@angular/core';

import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';

@Component({
  selector: 'app-newui-updates-addedit',
  imports: [ReactiveFormsModule, ButtonModule, TextBoxModule],
  templateUrl: './update-editor.component.html',
  styleUrl: './update-editor.component.css',
})
export class UpdateEditorComponent {
  @Input() form!: FormGroup;
  @Input() saving: boolean = false;
  @Input() editingId: string = '';
  @Output() readonly saveRequested = new EventEmitter<void>();
  @Output() readonly cancelRequested = new EventEmitter<void>();
}
