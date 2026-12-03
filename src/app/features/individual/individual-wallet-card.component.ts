import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

import { CardSetupComponent } from './card-setup.component';

import { Component } from '@angular/core';

@Component({
  selector: 'app-individual-wallet-card',
  imports: [IndividualFeatureShellComponent, CardSetupComponent],
  templateUrl: './individual-wallet-card.component.html',
  styleUrl: './individual-wallet-card.component.css',
})
export class IndividualWalletCardComponent {}
