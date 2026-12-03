import { Component, contentChild, input, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-angular-inputs';

@Component({
  selector: 'app-password-field',
  imports: [ButtonModule],
  templateUrl: './password-field.component.html',
  styleUrl: './password-field.component.css',
})
export class PasswordFieldComponent {
  readonly label = input('password');
  readonly visible = signal(false);
  readonly textbox = contentChild.required(TextBoxComponent);

  toggleVisibility(): void {
    const textbox = this.textbox();
    if (!textbox.enabled) return;
    this.visible.update(visible => !visible);
    textbox.type = this.visible() ? 'text' : 'password';
    // Apply the type to Syncfusion's actual input without changing the form value.
    textbox.dataBind();
  }
}
