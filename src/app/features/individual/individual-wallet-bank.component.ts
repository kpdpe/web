import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

import { BankSetupComponent } from './bank-setup.component';

import { Component } from '@angular/core';

@Component({
  selector: 'app-individual-wallet-bank',
  imports: [IndividualFeatureShellComponent, BankSetupComponent],
  templateUrl: './individual-wallet-bank.component.html',
  styleUrl: './individual-wallet-bank.component.css',
})
export class IndividualWalletBankComponent {}
