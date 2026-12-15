import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { EMAIL_PATTERN, PHONE_PATTERN } from '../../shared/forms/contact-validators';

@Component({
  selector: 'app-become-partner',
  host: { class: 'partner-brand-page' },
  imports: [
    ReactiveFormsModule,
    RouterLink,
    ButtonModule,
    CheckBoxModule,
    DropDownListModule,
    NumericTextBoxModule,
    TextBoxModule,
  ],
  templateUrl: './become-partner.component.html',
  styleUrl: './become-partner.component.css',
})
export class BecomePartnerComponent {
  private readonly document = inject(DOCUMENT);
  private readonly api = inject(ApiClientService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder).nonNullable;
  readonly submitting = signal(false);
  readonly isFormSubmitted = signal(false);
  readonly errorMessage = signal('');

  readonly organizationTypes = [
    'Consultant',
    'Marketing Agency',
    'Digital Agency',
    'Nonprofit Association',
    'Community Foundation',
    'Chamber of Commerce',
    'Technology Company',
    'Financial Institution',
    'Other',
  ];

  // Field names and default values are the source AccountService contact request contract.
  readonly contactForm = this.fb.group({
    username: [''],
    subject: ['Become Partner Application'],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    phone: ['', [Validators.required, Validators.pattern(PHONE_PATTERN)]],
    first_name: ['', Validators.required],
    last_name: ['', Validators.required],
    job_title: [''],
    company_name: [''],
    website: [''],
    linkedin_profile: [''],
    country: [''],
    state: [''],
    organization_type: [''],
    about_organization: [''],
    appname: [''],
    runway: this.fb.control<number | string>(''),
    nonprofit_clients: this.fb.control<number | string>(''),
    referral_partnerships: [false],
    consulting_services: [false],
    implementation_services: [false],
    co_marketing_opportunities: [false],
    technology_integrations: [false],
    white_label_solutions: [false],
    corporate_giving: [false],
    community_partnerships: [false],
    not_sure_yet: [false],
  });

  scrollToApplication(): void {
    this.document.getElementById('partner-application') ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  onSubmit(): void {
    if (this.submitting()) return;
    this.isFormSubmitted.set(false);
    this.errorMessage.set('');
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      if (this.contactForm.controls.email.errors?.['pattern']) {
        this.errorMessage.set('Please enter a valid business email address.');
      } else if (this.contactForm.controls.phone.errors?.['pattern']) {
        this.errorMessage.set('Please enter a valid 10-digit phone number.');
      } else {
        this.errorMessage.set(
          'Complete the required contact fields and enter a valid business email.',
        );
      }
      return;
    }

    this.submitting.set(true);
    this.api.post<unknown, object>('user/contactus', this.contactForm.getRawValue()).pipe(takeUntilDestroyed(this.destroyRef),finalize(() => this.submitting.set(false)),).subscribe({
        next: () => {
          this.isFormSubmitted.set(true);
          this.contactForm.reset();
        },
        error: () => this.errorMessage.set('Failed to submit request. Please try again.'),
      });
  }
}
