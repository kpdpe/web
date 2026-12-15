import { Component, Input } from '@angular/core';
import { passwordRequirements } from './password-policy';

@Component({
  selector: 'app-password-requirements',
  templateUrl: './password-requirements.component.html',
  styleUrl: './password-requirements.component.css',
})
export class PasswordRequirementsComponent {
  @Input() password = '';
  @Input({ required: true }) requirementsId = '';

  get showRequirements(): boolean {
    return this.password.length > 0 && this.rules.some(rule => !rule.valid);
  }

  get rules() {
    return passwordRequirements(this.password);
  }
}
