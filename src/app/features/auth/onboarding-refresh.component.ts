import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { isSecureOnboardingUrl } from './nonprofit-info.component';

@Component({
  selector: 'app-onboarding-refresh',
  imports: [ButtonModule],
  templateUrl: './onboarding-refresh.component.html',
  styleUrl: './onboarding-refresh.component.css',
})
export class OnboardingRefreshComponent implements OnInit {
  private readonly sessions = inject(AuthSessionService);
  private readonly accounts = inject(MyAccountService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  readonly busy = signal(false);
  readonly error = signal('');
  ngOnInit(): void { this.retry(); }

  retry(): void {
    if (this.busy()) return;
    const session = this.sessions.session();
    const accountId = this.route.snapshot.queryParamMap.get('accountId');
    if (!session || (accountId && accountId !== session.accountId)) {
      this.error.set('Sign in to the account that started onboarding to continue.');
      return;
    }
    this.busy.set(true);
    this.error.set('');
    this.accounts.getOnboardingUrl(session).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.busy.set(false)),
    ).subscribe({
      next: (url) => {
        if (session !== this.sessions.session()) return;
        if (isSecureOnboardingUrl(url)) this.redirect(url);
        else this.error.set('Unable to renew the secure onboarding link. Please retry.');
      },
      error: () => {
        if (session === this.sessions.session())
          this.error.set('Unable to renew the secure onboarding link. Please retry.');
      },
    });
  }
  redirect(url: string): void { window.location.assign(url); }
}
