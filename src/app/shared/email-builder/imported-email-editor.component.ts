import { Component, Input } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { EmailPreviewPipe } from '../ui/email-preview.pipe';

@Component({
  selector: 'app-imported-email-editor',
  imports: [ButtonModule, EmailPreviewPipe],
  templateUrl: './imported-email-editor.component.html',
  styleUrl: './imported-email-editor.component.css',
})
export class ImportedEmailEditorComponent {
  @Input({ required: true }) html = '';
  mobile = false;
  showSource = false;
}
