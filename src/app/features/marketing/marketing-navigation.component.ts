import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { OperationsAccessService } from '../../core/auth/operations-access.service';

@Component({
  selector: 'app-marketing-navigation',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './marketing-navigation.component.html',
  styleUrl: './marketing-navigation.component.css',
})
export class MarketingNavigationComponent {
  readonly access = inject(OperationsAccessService);
  constructor() {
    void this.access.refresh();
  }
}
