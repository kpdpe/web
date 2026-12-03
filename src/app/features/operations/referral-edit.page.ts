import { saveOperationsRecord, loadSelectedOperationsRecord } from './operations-editor';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';

import { OperationsService, ReferralProgram } from './operations.service';

@Component({
  selector: 'app-referral-edit',
  imports: [
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DatePickerModule,
    DropDownListModule,
    NumericTextBoxModule,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
  ],
  templateUrl: './referral-edit.page.html',
  styleUrl: './referral-edit.page.css',
})
export class ReferralEditPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly operations = inject(OperationsService);
  private readonly fb = inject(FormBuilder);

  readonly programId = signal('');
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly today = new Date();
  readonly cycleOptions = [{ text: 'Monthly', value: 'monthly' }];
  readonly optionFields = { text: 'text', value: 'value' };
  readonly form = this.fb.group({
    program_name: ['', Validators.required],
    program_description: ['', Validators.required],
    start_date: [''],
    end_date: [''],
    default_program: [false],
    program_attributes: this.fb.group({
      referrer_percent_discount: [0, [Validators.required, Validators.min(0)]],
      referrer_amount_discount: [0, [Validators.required, Validators.min(0)]],
      referrer_payout_cycle: ['monthly', Validators.required],
      referrer_payout_frequency: [0, [Validators.required, Validators.min(0)]],
      referee_percent_discount: [0, [Validators.required, Validators.min(0)]],
      referee_amount_discount: [0, [Validators.required, Validators.min(0)]],
      referee_payout_cycle: ['monthly', Validators.required],
      referee_payout_frequency: [0, [Validators.required, Validators.min(0)]],
    }),
  });

  ngOnInit(): void {
    this.programId.set(this.route.snapshot.paramMap.get('programId') ?? '');
    if (this.programId())
      loadSelectedOperationsRecord({
        loading: this.loading,
        error: this.errorMessage,
        load: () => this.operations.getReferralPrograms(),
        form: this.form,
        id: this.programId(),
        recordId: (record) => record.program_id,
        failure: 'Unable to load referral.',
      });
  }

  save(): void {
    saveOperationsRecord({
      form: this.form,
      loading: this.loading,
      error: this.errorMessage,
      save: () => {
        const request = this.form.getRawValue() as ReferralProgram;
        return this.programId()
          ? this.operations.updateReferralProgram(this.programId(), request)
          : this.operations.createReferralProgram(request);
      },
      complete: () => {
        void this.router.navigate(['/operations']);
      },
      failure: 'Unable to save referral.',
    });
  }

  goBack(): void {
    void this.router.navigate(['/operations']);
  }
}
