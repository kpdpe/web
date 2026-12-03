import { Component, Input, Output, EventEmitter } from '@angular/core';

import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';

@Component({
  selector: 'app-team-editor',
  imports: [ReactiveFormsModule, ButtonModule, SwitchModule, TextBoxModule, NumericTextBoxModule],
  templateUrl: './team-editor.component.html',
  styleUrl: './team-editor.component.css',
})
export class TeamEditorComponent {
  @Input() externalIdentity: Record<string, unknown> | null = null;
  @Input() saveLabel = 'Save Team';
  @Input() showCancel = true;
  @Input() form!: FormGroup;
  @Input() ready: boolean = false;
  @Input() saving: boolean = false;
  @Input() loading: boolean = false;
  @Input() loadFailed: boolean = false;
  @Output() readonly saveRequested = new EventEmitter<void>();
  @Output() readonly cancelRequested = new EventEmitter<void>();
}
