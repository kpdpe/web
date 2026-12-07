import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CrmService, objectFromApi } from './crm.service';
@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-unsubscribe-page',
  imports: [ButtonModule, RouterLink],
  templateUrl: './unsubscribe.page.html',
  styleUrl: './unsubscribe.page.css',
})
export class UnsubscribePage {
  private readonly service = inject(CrmService);
  private readonly route = inject(ActivatedRoute);
  readonly organizationId = this.route.snapshot.queryParamMap.get('organizationid') || '';
  readonly contactId = this.route.snapshot.queryParamMap.get('contactid') || '';
  readonly email = signal('');
  readonly message = signal('');
  readonly messageIsError = signal(false);
  readonly busy = signal(false);
  constructor() {
    if (!this.organizationId || !this.contactId) {
      this.messageIsError.set(true);
      this.message.set('This email preference link is incomplete.');
      return;
    }
    this.service.getContact(this.organizationId, this.contactId).subscribe({
      next: (r) => {
        const c = objectFromApi<{ email: string }>(r, 'donor_contact', 'contact');
        this.email.set(c.email || '');
      },
      error: () => { this.messageIsError.set(true); this.message.set('Unable to load email preferences. Please retry.'); },
    });
  }
  update(optIn: boolean): void {
    if (this.busy() || !this.email()) return;
    this.messageIsError.set(false);
    this.busy.set(true);
    this.service
      .updatePublicEmailPreference(this.organizationId, this.contactId, this.email().trim(), optIn)
      .subscribe({
        next: () => {
          this.busy.set(false);
          this.message.set('Your email preference is updated.');
          this.email.set('');
        },
        error: () => {
          this.busy.set(false);
          this.messageIsError.set(true);
          this.message.set('Unable to update your preference. Please retry.');
        },
      });
  }
}
