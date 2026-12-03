import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

import { SponsorshipTrackingComponent } from './sponsorship-tracking.component';

import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextBoxModule, UploaderModule, SelectedEventArgs } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';

import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-individual-sponsor-tracking',
  imports: [
    ButtonModule,
    ReactiveFormsModule, TextBoxModule, UploaderModule,
    IndividualFeatureShellComponent,
    RouterLink,
    SponsorshipTrackingComponent,
  ],
  templateUrl: './newui-individual-sponsor-tracking.component.html',
  styleUrl: './newui-individual-sponsor-tracking.component.css',
})
export class NewuiIndividualSponsorTrackingComponent implements OnInit {
  private readonly sessions = inject(AuthSessionService);
  private readonly profiles = inject(MyAccountService);
  private readonly router = inject(Router);
  readonly activeTab = signal<'motivation' | 'campaigns'>('motivation');
  readonly busy = signal(false);
  readonly loaded = signal(false);
  readonly error = signal('');
  readonly preview = signal('');
  readonly defaultBio = 'Giving to a nonprofit is a meaningful way to support a cause you care about—but inviting your friends to support it too multiplies that impact. When you give alone, you help meet a need. When you ask others to join you, you help build a community around a shared purpose. Collective generosity turns individual compassion into lasting change.';
  readonly form = new FormBuilder().nonNullable.group({
    bio: [this.defaultBio, [Validators.required, Validators.pattern(/\S/)]],
  });
  private image: string | null = null;
  private imageRemoved = false;

  ngOnInit(): void { this.load(); }

  load(): void {
    const session = this.sessions.session();
    if (!session || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    this.profiles.getProfile(session).subscribe({
      next: profile => {
        this.form.controls.bio.setValue(String(profile['bio'] || '').trim() || this.defaultBio);
        this.preview.set(String(profile['bio_image_url'] || '').trim());
        this.loaded.set(true);
        this.busy.set(false);
      },
      error: () => {
        this.error.set('Unable to load your motivation. Retry before making changes.');
        this.busy.set(false);
      },
    });
  }

  selectImage(event: SelectedEventArgs): void {
    event.cancel = true;
    const file = event.filesData?.[0]?.rawFile;
    if (!(file instanceof File) || this.busy()) return;
    if (!/^image\/(png|jpeg|gif|bmp)$/.test(file.type) || file.size > 10 * 1024 * 1024) {
      this.error.set('Choose a JPG, PNG, GIF or BMP image smaller than 10 MB.');
      return;
    }
    this.busy.set(true);
    this.error.set('');
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      this.image = dataUrl.split(',')[1] || null;
      this.preview.set(dataUrl);
      this.imageRemoved = false;
      this.busy.set(false);
    };
    reader.onerror = () => {
      this.error.set('Unable to read this image. Please choose it again.');
      this.busy.set(false);
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.preview.set('');
    this.image = null;
    this.imageRemoved = true;
  }

  save(): void {
    this.form.markAllAsTouched();
    const session = this.sessions.session();
    if (!session || !this.loaded() || this.busy() || this.form.invalid) return;
    this.busy.set(true);
    this.error.set('');
    this.profiles.updateProfile(session, {
      bio: this.form.controls.bio.value,
      bio_image: this.image,
      delete_bio_image: this.imageRemoved,
    }).subscribe({
      next: response => {
        this.busy.set(false);
        if (!response || response['success'] === false || Number(response['Status'] ?? response['status']) >= 400 || response['errorMessage']) {
          this.error.set('Unable to save your motivation. Your changes have been kept.');
          return;
        }
        void this.router.navigate(['/individualdashboard']);
      },
      error: () => {
        this.busy.set(false);
        this.error.set('Unable to save your motivation. Your changes have been kept.');
      },
    });
  }
}
