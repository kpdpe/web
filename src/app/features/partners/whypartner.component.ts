import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';

@Component({
  selector: 'app-whypartner',
  host: { class: 'partner-brand-page' },
  imports: [RouterLink, ButtonModule, AccordionModule],
  templateUrl: './whypartner.component.html',
  styleUrl: './whypartner.component.css',
})
export class WhypartnerComponent {}
