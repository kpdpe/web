import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-donation-features-page',
  imports: [RouterLink],
  host: { class: 'web-source-page' },
  templateUrl: './donation-features-page.component.html',
  styleUrl: './donation-features-page.component.css',
})
export class DonationFeaturesPageComponent {}
