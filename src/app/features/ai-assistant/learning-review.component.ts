import { formatEventTime } from '../event/event-time-zone';
import { Component, DestroyRef, ViewChild, effect, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { LearningReviewScope, LearningReviewView, createDraftReview, parseLearningReview, reviewDecisions } from './learning-review.model';

@Component({
  selector: 'app-learning-review', standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, RadioButtonModule, TextBoxModule, FilePickerComponent, TabSectionHeadingComponent],
  templateUrl: './learning-review.component.html', styleUrl: './learning-review.component.css',
})
export class LearningReviewComponent {
  readonly scope = input<LearningReviewScope | null>(null);
  readonly review = signal<LearningReviewView | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly notice = signal('');
  readonly decisions = reviewDecisions;
  decision = '';
  notes = '';
  private readonly downloads = inject(AssetDownloadService);
  private generation = 0;
  private packetHash = '';
  private reviewedScope: LearningReviewScope | null = null;
  @ViewChild(FilePickerComponent) private picker?: FilePickerComponent;

  constructor() {
    effect(() => { this.scope(); this.reset(); });
    inject(DestroyRef).onDestroy(() => { this.generation++; });
  }

  reset(): void {
    this.generation++;
    this.review.set(null); this.error.set(''); this.notice.set(''); this.loading.set(false);
    this.decision = ''; this.notes = ''; this.packetHash = ''; this.reviewedScope = null;
    this.picker?.clear();
  }

  async select(file: File): Promise<void> {
    this.reset();
    const scope = this.scope();
    if (!scope) return;
    const generation = this.generation;
    this.loading.set(true);
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error('Choose a review packet smaller than 2 MB.');
      const bytes = await file.arrayBuffer();
      const parsed = parseLearningReview(new TextDecoder().decode(bytes), scope);
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      if (generation !== this.generation || scope !== this.scope()) return;
      this.packetHash = Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('');
      this.reviewedScope = scope;
      this.review.set(parsed);
    } catch (error) {
      if (generation === this.generation) this.error.set(error instanceof Error ? error.message : 'Unable to read this packet.');
    } finally {
      if (generation === this.generation) this.loading.set(false);
    }
  }

  displayDate(value: string): string {
    const zone = this.scope()?.organizationTimeZone;
    return zone ? formatEventTime(value, zone) : '';
  }

  downloadDraft(): void {
    const scope = this.scope(); const review = this.review();
    if (!scope || !review || scope !== this.reviewedScope) return;
    try {
      const draft = createDraftReview(scope, review, this.packetHash, this.decision, this.notes);
      this.downloads.saveJson(draft, 'fundraising-review-draft.json');
      this.error.set(''); this.notice.set('Draft prepared for download. It has not been saved to your organization or sent to AI planning.');
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Unable to prepare the draft.');
    }
  }
}

