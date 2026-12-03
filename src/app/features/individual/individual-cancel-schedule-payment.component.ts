import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-individual-cancel-schedule-payment',
  imports: [ButtonModule, RouterLink],
  templateUrl: './individual-cancel-schedule-payment.component.html',
  styleUrl: './individual-cancel-schedule-payment.component.css',
})
export class IndividualCancelSchedulePaymentComponent {}
