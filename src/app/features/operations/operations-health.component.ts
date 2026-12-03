import { RouterLink } from '@angular/router';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-operations-health',
  imports: [RouterLink],
  templateUrl: './operations-health.component.html',
  styleUrl: './operations-health.component.css',
})
export class OperationsHealthComponent {
  readonly organizationId = input('');
  readonly channel = input('campaign');
  readonly categories = [
    { label: 'Payment Issues', explanation: 'A record-level payment issue classification is not available.' },
    { label: 'Ending Soon', explanation: 'An active-record expiry summary across organization time zones is not available.' },
    { label: 'Inactive', explanation: 'An inactivity rule based on launch status and meaningful activity is not available.' },
    { label: 'Support Needed', explanation: 'A scoped count of distinct records with active support cases is not available.' },
  ];
}
