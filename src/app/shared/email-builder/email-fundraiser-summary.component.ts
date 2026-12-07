import { Component, input } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { EmailResourceOption, safeEmailUrl } from './email-document';
import { DEFAULT_CAMPAIGN_IMAGE } from '../../features/campaign/campaign-image-readiness';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-email-fundraiser-summary',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './email-fundraiser-summary.component.html',
  styleUrl: './email-fundraiser-summary.component.css',
})
export class EmailFundraiserSummaryComponent {
  readonly resource = input.required<EmailResourceOption>();
  readonly fallback = DEFAULT_CAMPAIGN_IMAGE;
  readonly safeUrl = safeEmailUrl;
  progress(): number | null {
    const resource = this.resource();
    return resource.goal && resource.goal > 0 && typeof resource.raised === 'number'
      ? Math.min(100, Math.max(0, resource.raised / resource.goal * 100)) : null;
  }
  currency(): string | null {
    const code = this.resource().currency || '';
    return /^[A-Z]{3}$/.test(code) ? code : null;
  }
}
