import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-back-office-features-page',
  imports: [RouterLink],
  host: { class: 'web-source-page' },
  templateUrl: './back-office-features-page.component.html',
  styleUrl: './back-office-features-page.component.css',
})
export class BackOfficeFeaturesPageComponent {}
