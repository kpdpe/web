import { sessionMatches } from '../../core/auth/auth-session.service';
import { Component, DestroyRef, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { filter, finalize, takeUntil } from 'rxjs';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { MyAccountService } from '../my-account/my-account.service';

@Component({
  selector: 'app-upload-determination-letter',
  imports: [ButtonModule, FilePickerComponent],
  host: { class: 'web-source-page' },
  templateUrl: './upload-determination-letter.component.html',
  styleUrl: './upload-determination-letter.component.css',
})
export class UploadDeterminationLetterComponent implements OnInit, OnDestroy {
  private readonly accounts = inject(MyAccountService);
  private readonly sessions = inject(AuthSessionService);
  private readonly sessionChanges = toObservable(this.sessions.session);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private reader: FileReader | null = null;
  private image = '';
  private selectionVersion = 0;
  private fileOwner: AuthSession | null = null;
  @ViewChild(FilePickerComponent) private picker?: FilePickerComponent;
  readonly preview = signal('');
  readonly filename = signal('');
  readonly isReading = signal(false);
  readonly isUploading = signal(false);
  readonly errorMessage = signal('');

  ngOnInit(): void {
    this.sessionChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((session) => {
      if (this.fileOwner && !this.isCurrentSession(this.fileOwner, session)) this.removeFile();
    });
  }
  ngOnDestroy(): void {
    this.reader?.abort();
  }

  selectFile(file: File): void {
    if (this.isUploading()) return;
    this.removeFile();
    const session = this.sessions.session();
    if (!session || session.accountType !== 'organization') {
      this.errorMessage.set('Sign in as the nonprofit organization to upload its letter.');
      return;
    }
    if (
      !/\.(jpe?g|png)$/i.test(file.name) ||
      !['image/jpeg', 'image/png'].includes(file.type) ||
      file.size === 0
    ) {
      this.errorMessage.set('Choose a nonempty JPG or PNG image of your determination letter.');
      return;
    }
    const version = this.selectionVersion;
    this.fileOwner = session;
    this.isReading.set(true);
    const reader = new FileReader();
    this.reader = reader;
    reader.onload = () => {
      if (version !== this.selectionVersion || !this.isCurrentSession(session)) return;
      const result = typeof reader.result === 'string' ? reader.result : '';
      const match = result.match(/^data:image\/(?:jpeg|png);base64,(.+)$/);
      this.isReading.set(false);
      if (!match) {
        this.errorMessage.set('Unable to read the letter image. Please choose it again.');
        return;
      }
      this.image = match[1];
      this.preview.set(result);
      this.filename.set(file.name);
    };
    reader.onerror = () => {
      if (version !== this.selectionVersion) return;
      this.isReading.set(false);
      this.errorMessage.set('Unable to read the letter image. Please choose it again.');
    };
    reader.readAsDataURL(file);
  }

  removeFile(): void {
    this.selectionVersion++;
    this.reader?.abort();
    this.reader = null;
    this.image = '';
    this.fileOwner = null;
    this.preview.set('');
    this.filename.set('');
    this.isReading.set(false);
    this.errorMessage.set('');
    this.picker?.clear();
  }

  upload(): void {
    if (this.isUploading() || this.isReading()) return;
    const session = this.sessions.session();
    if (!this.image && !this.fileOwner) {
      this.errorMessage.set('Letter image is required.');
      return;
    }
    if (
      !session ||
      session.accountType !== 'organization' ||
      !this.fileOwner ||
      !this.isCurrentSession(this.fileOwner)
    ) {
      this.removeFile();
      this.errorMessage.set(
        'Your account changed. Select the letter again for the current organization.',
      );
      return;
    }
    if (!this.image) {
      this.errorMessage.set('Letter image is required.');
      return;
    }
    this.isUploading.set(true);
    this.errorMessage.set('');
    this.accounts
      .uploadDeterminationLetter(session, this.image)
      .pipe(
        takeUntil(
          this.sessionChanges.pipe(filter((current) => !this.isCurrentSession(session, current))),
        ),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isUploading.set(false)),
      )
      .subscribe({
        next: () => {
          if (!this.isCurrentSession(session)) return;
          this.removeFile();
          const path =
            this.route.snapshot.queryParamMap.get('flow') === 'signup-onboarding'
              ? '/signup/account-onboarding'
              : '/signup/stripe-verification';
          void this.router.navigate([path], { queryParams: this.route.snapshot.queryParams });
        },
        error: () =>
          this.errorMessage.set(
            'Unable to upload the determination letter. Your selection is retained; please retry.',
          ),
      });
  }
  private isCurrentSession(expected: AuthSession, current = this.sessions.session()): boolean {
    return sessionMatches(expected, current);
  }
}
