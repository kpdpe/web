import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MyAccountService } from '../my-account/my-account.service';

@Component({
  selector: 'app-contact-page',
  imports: [FormsModule],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.css',
})
export class ContactPage {
  private readonly accounts = inject(MyAccountService);
  readonly submitting = signal(false);
  readonly statusMessage = signal('');
  submit(form: NgForm): void {
    if (this.submitting()) return;
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.statusMessage.set('Complete the required fields before submitting.');
      return;
    }

    const value = form.value as Record<string, string>;
    this.submitting.set(true);
    this.statusMessage.set('');
    this.accounts
      .userContactUsRequest({
        username: value['name'],
        email: value['email'],
        phone: value['phone'],
        subject: value['subject'],
        message: [
          value['organization'] ? `Organization: ${value['organization']}` : '',
          value['message'],
        ]
          .filter(Boolean)
          .join('\n\n'),
      })
      .subscribe({
        next: () => {
          form.resetForm();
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
