import { IndividualActivitySummaryComponent } from './individual-activity-summary.component';
import { IndividualDashboardNavigationComponent } from './individual-dashboard-navigation.component';

import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';

import { donationTiles, supportTiles, incentiveTiles } from './individual-page-support';

@Component({
  selector: 'app-individual-dashboard',
  imports: [RouterLink, IndividualActivitySummaryComponent, IndividualDashboardNavigationComponent],
  styleUrl: './individual-dashboard.component.css',
  templateUrl: './individual-dashboard.component.html',
})
export class IndividualDashboardComponent {
  readonly donationTiles = donationTiles;
  readonly supportTiles = supportTiles;
  readonly incentiveTiles = incentiveTiles;
}
