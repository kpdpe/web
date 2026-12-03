import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

import { DonationTrackingComponent } from './donation-tracking.component';

import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-individual-track-donation',
  imports: [ButtonModule, IndividualFeatureShellComponent, RouterLink, DonationTrackingComponent],
  templateUrl: './newui-individual-track-donation.component.html',
  styleUrl: './newui-individual-track-donation.component.css',
})
export class NewuiIndividualTrackDonationComponent {}
