import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MyAccountService } from '../my-account/my-account.service';
import { EMAIL_PATTERN, PHONE_PATTERN } from '../../shared/forms/contact-validators';

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule, TextBoxModule, ButtonModule],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.css',
})
export class ContactPage {
  private readonly accounts = inject(MyAccountService);
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly submitting = signal(false);
  readonly statusMessage = signal('');

  readonly form = this.fb.group({
    name: [''],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    phone: ['', [Validators.required, Validators.pattern(PHONE_PATTERN)]],
    organization: [''],
    subject: ['', Validators.required],
    message: ['', Validators.required],
  });

  submit(): void {
    if (this.submitting()) return;
      if (this.form.invalid) {
        this.form.markAllAsTouched();
        if (this.form.controls.email.errors?.['pattern']) {
          this.statusMessage.set('Please enter a valid email address.');
        } else if (this.form.controls.phone.errors?.['pattern']) {
          this.statusMessage.set('Please enter a valid 10-digit phone number.');
        } else {
          this.statusMessage.set('Complete the required fields before submitting.');
        }
        return;
      }

      const value = this.form.getRawValue();
      this.submitting.set(true);
      this.statusMessage.set('');
      this.accounts.userContactUsRequest({
          username: value.name,
          email: value.email,
          phone: value.phone,
          subject: value.subject,
          message: [value.organization ? `Organization: ${value.organization}` : '', value.message,].filter(Boolean).join('\n\n'),
        }).subscribe({next: () => {
            this.form.reset();
            this.submitting.set(false);
            this.statusMessage.set('Your inquiry was submitted. Our team will follow up soon.');
          },
          error: () => {
            this.submitting.set(false);
            this.statusMessage.set(
              'We could not submit your inquiry. Email support@gogiveanywhere.com or try again.',
            );
          },
        });
    }
  }
