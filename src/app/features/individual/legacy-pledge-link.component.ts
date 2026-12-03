import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

@Component({
  selector: 'app-legacy-pledge-link',
  imports: [ButtonModule, RouterLink, IndividualFeatureShellComponent],
  templateUrl: './legacy-pledge-link.component.html',
  styleUrl: './legacy-pledge-link.component.css',
})
export class LegacyPledgeLinkComponent {}
