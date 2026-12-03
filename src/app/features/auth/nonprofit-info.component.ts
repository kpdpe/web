import { SpeechToTextComponent } from '../../shared/ui/speech-to-text.component';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { AI_PURPOSE_MIN_WORDS, purposeWordCount, aiPurposeMinWords } from '../../core/config/ai-purpose-settings';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
  catchError,
  distinctUntilChanged,
  filter,
  finalize,
  of,
  switchMap,
  takeUntil,
  throwError,
} from 'rxjs';
import {
  AuthSession,
  AuthSessionService,
  organizationIdFor,
} from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';

interface OrganizationCategory {
  category_id: string;
  name: string;
}

@Component({
  selector: 'app-nonprofit-info',
  imports: [SpeechToTextComponent,ReactiveFormsModule, ButtonModule, DropDownListModule, TextBoxModule],
  host: { class: 'web-source-page' },
  templateUrl: './nonprofit-info.component.html',
  styleUrl: './nonprofit-info.component.css',
})
export class NonprofitInfoComponent implements OnInit {
  readonly purposeWordCount = purposeWordCount;
  readonly purposeMinimum = AI_PURPOSE_MIN_WORDS;
  private readonly accounts = inject(MyAccountService);
  private readonly sessions = inject(AuthSessionService);
  private readonly sessionChanges = toObservable(this.sessions.session);
  private readonly destroyRef = inject(DestroyRef);
  readonly organizationTypes = signal<OrganizationCategory[]>([]);
  readonly categoryFields = { text: 'name', value: 'category_id' };
  readonly isLoading = signal(true);
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');
  readonly form = inject(FormBuilder).nonNullable.group({
    organizationType: ['', Validators.required],
    causeStatement: [
      '',
      [Validators.required, aiPurposeMinWords, Validators.maxLength(500)],
    ],
  });

  ngOnInit(): void {
    this.sessionChanges
      .pipe(
        distinctUntilChanged(sameAccountContext),
        switchMap((session) => {
          this.organizationTypes.set([]);
          this.errorMessage.set('');
          this.form.reset({
            organizationType: session?.organizationType ?? '',
            causeStatement: session?.causeStatement ?? '',
          });
          if (!session || session.accountType !== 'organization' || !organizationIdFor(session)) {
            this.isLoading.set(false);
            this.errorMessage.set('Sign in as the nonprofit organization to continue onboarding.');
            return of([]);
          }
          this.isLoading.set(true);
          return this.accounts.getOrganizationTypes(session).pipe(
            catchError(() => {
              this.errorMessage.set('Organization types could not be loaded. Please retry.');
              return of([]);
            }),
            finalize(() => this.isLoading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((categories) => {
        this.organizationTypes.set(
          Array.isArray(categories)
            ? categories
                .filter(
                  (category) =>
                    typeof category['category_id'] === 'string' &&
                    typeof category['name'] === 'string',
                )
                .map((category) => ({
                  category_id: String(category['category_id']),
                  name: String(category['name']),
                }))
            : [],
        );
        if (!this.organizationTypes().length && !this.errorMessage()) {
          this.errorMessage.set('No organization types are available. Please retry later.');
        }
      });
  }

  submit(): void {
    if (this.isSubmitting() || this.isLoading()) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const session = this.sessions.session();
    if (!session || session.accountType !== 'organization' || !organizationIdFor(session)) return;
    const { organizationType, causeStatement } = this.form.getRawValue();
    const selectedType = this.organizationTypes().find(
      (category) => category.category_id === organizationType,
    );
    if (!selectedType) {
      this.errorMessage.set('Select an available organization type.');
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');
    this.accounts
      .generateOrganizationProfileRecommendation(session, organizationType, causeStatement)
      .pipe(
        switchMap((recommendation) => {
          if (!sameAccountContext(session, this.sessions.session())) {
            return throwError(() => new Error('The signed-in account changed.'));
          }
          if (
            !recommendation ||
            typeof recommendation.recommendation_id !== 'string' ||
            !recommendation.recommendation_id.trim()
          ) {
            return throwError(
              () => new Error('The recommendation response did not include an ID.'),
            );
          }
          return this.accounts.updateProfile(session, {
            types: [{ category_id: selectedType.category_id, category_name: selectedType.name }],
            ai_recommendation_id: recommendation.recommendation_id,
          });
        }),
        switchMap(() => {
          // A response from the previous organization must never update the new session.
          if (!sameAccountContext(session, this.sessions.session())) {
            return throwError(() => new Error('The signed-in account changed.'));
          }
          this.sessions.setSession({
            ...this.sessions.session()!,
            organizationType,
            causeStatement,
          });
          return this.accounts.getOnboardingUrl(session);
        }),
        takeUntil(
          this.sessionChanges.pipe(filter((current) => !sameAccountContext(session, current))),
        ),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSubmitting.set(false)),
      )
      .subscribe({
        next: (url) => {
          if (!sameAccountContext(session, this.sessions.session())) return;
          if (!isSecureOnboardingUrl(url)) {
            this.errorMessage.set(
              'The server did not return a valid secure onboarding link. Please retry.',
            );
            return;
          }
          this.redirectToOnboarding(url);
        },
        error: () =>
          this.errorMessage.set(
            'Unable to complete nonprofit setup. Your information is retained; please retry.',
          ),
      });
  }

  redirectToOnboarding(url: string): void {
    window.location.assign(url);
  }
}

function sameAccountContext(first: AuthSession | null, second: AuthSession | null): boolean {
  return (
    first?.accountId === second?.accountId &&
    first?.organizationId === second?.organizationId &&
    first?.accountType === second?.accountType &&
    first?.token === second?.token
  );
}

export function isSecureOnboardingUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}
