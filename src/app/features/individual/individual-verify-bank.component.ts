import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { VerifyBankAccountComponent } from './verify-bank-account.component';

import { Component } from '@angular/core';

@Component({
  selector: 'app-individual-verify-bank',
  imports: [IndividualFeatureShellComponent, VerifyBankAccountComponent],
  templateUrl: './individual-verify-bank.component.html',
  styleUrl: './individual-verify-bank.component.css',
})
export class IndividualVerifyBankComponent {}
