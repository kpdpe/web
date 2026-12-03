import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient, HttpBackend } from '@angular/common/http';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { catchError, of, take, timeout } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';

export function emailRedirectTarget(value: string | null): string {
  try {
    const url = new URL(value ?? '');
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
      ? url.href
      : '';
  } catch {
    return '';
  }
}

@Component({
  selector: 'app-email-redirect',
  imports: [ButtonModule],
  templateUrl: './email-redirect.page.html',
  styleUrl: './email-redirect.page.css',
})
export class EmailRedirectPage {
  private readonly params = inject(ActivatedRoute).snapshot.queryParamMap;
  // Public email links must not require login or trigger authentication redirects on tracking errors.
  private readonly http = new HttpClient(inject(HttpBackend));
  readonly target = emailRedirectTarget(this.params.get('targetUrl'));
  private readonly navigated = signal(false);

  constructor() {
    if (!this.target) return;
    const emailId = this.params.get('emailid');
    const actionId = this.params.get('actionid');
    if (!emailId || !actionId) {
      this.continue();
      return;
    }
    this.http
      .put(
        `${appEnvironment.apiBaseUrl}/organization/tracking/email/${encodeURIComponent(emailId)}/status`,
        {
          email_id: emailId,
          action_id: actionId,
          action_tracking: { action_id: actionId },
        },
      )
      .pipe(
        timeout(3000),
        catchError(() => of(null)),
        take(1),
      )
      .subscribe(() => this.continue());
  }

  continue(): void {
    if (this.target && !this.navigated()) {
      this.navigated.set(true);
      window.location.assign(this.target);
    }
  }
}
