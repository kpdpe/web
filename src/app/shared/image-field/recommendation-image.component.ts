import { Component, EventEmitter, Input, Output, OnChanges, OnDestroy, inject, signal } from '@angular/core';
import { Subscription, timer, exhaustMap, takeWhile, timeout, takeUntil } from 'rxjs';
import { CampaignService } from '../../features/campaign/campaign.service';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { recordValue } from '../forms/value-conversion';
import { recommendationImageData, recommendationImageUrl, recommendationImageRequested, recommendationImageFailed, isGeneratedArtwork, defaultChannelImage } from './recommendation-image-policy';
@Component({
  selector: 'app-recommendation-image',
  templateUrl: './recommendation-image.component.html',
  styleUrl: './recommendation-image.component.css',
})
export class RecommendationImageComponent implements OnChanges, OnDestroy {
  @Input() showPublishNotice = false;
  @Input() channel = 'campaign';
  @Input() data: Record<string, unknown> = {};
  @Input() imageUrl = '';
  @Output() readonly imageUpdated = new EventEmitter<Record<string, unknown>>();
  @Output() readonly imageLoaded = new EventEmitter<Event>();
  @Output() readonly imageFailed = new EventEmitter<void>();
  get metadata(): Record<string, unknown> { return recommendationImageData(this.data); }
  get defaultImage(): string { return defaultChannelImage(this.channel); }
  @Input() pollGeneratedImage = true;
  @Input() imageRequested: boolean | null = null;
  @Input() imageGenerationStatus = '';
  readonly useDefaultImage = signal(false);
  get requestedImage(): boolean { return this.imageRequested ?? recommendationImageRequested(this.data || {}); }
  useDefaultAfterFailure(): void {
    this.imagePoll?.unsubscribe();
    this.imageLoadDeadline?.unsubscribe();
    this.useDefaultImage.set(true);
    this.imageProblem.set('The requested image could not be completed. The default image will be used. You can publish now.');
    this.imageDefaulted.emit();
    this.imageReadyChange.emit(true);
  }
  @Output() readonly imageDefaulted = new EventEmitter<void>();
  @Output() readonly imageReadyChange = new EventEmitter<boolean>();
  private readonly campaigns = inject(CampaignService);
  private readonly sessions = inject(AuthSessionService);
  private imagePoll?: Subscription;
  private imageLoadDeadline?: Subscription;
  private waitForImageDisplay(): void {
    this.imageLoadDeadline?.unsubscribe();
    this.imageLoadDeadline = timer(30000).subscribe(() => {
      if (!this.imageReady) this.useDefaultAfterFailure();
    });
  }
  private sourceKey = '';
  readonly fetchedImage = signal('');
  readonly loadedImage = signal('');
  readonly imageProblem = signal('');
  get displayedImage(): string {
    if (this.useDefaultImage()) return this.defaultImage;
    return this.imageUrl || this.fetchedImage() || recommendationImageUrl(this.data) || this.defaultImage;
  }
  get imageReady(): boolean {
    return !this.requestedImage || this.useDefaultImage() || (isGeneratedArtwork(this.displayedImage) && this.loadedImage() === this.displayedImage);
  }
  ngOnChanges(): void {
    const key = `${this.channel}|${this.metadata['recommendation_id'] || ''}|${this.imageUrl}|${recommendationImageUrl(this.data || {})}|${this.imageGenerationStatus || this.metadata['image_status'] || ''}|${this.requestedImage}`;
    if (key === this.sourceKey) return;
    this.sourceKey = key;
    this.imagePoll?.unsubscribe();
    this.fetchedImage.set('');
    this.loadedImage.set('');
    this.imageProblem.set('');
    this.useDefaultImage.set(false);
    if (recommendationImageFailed(this.imageGenerationStatus || this.metadata['image_status']) && !isGeneratedArtwork(this.displayedImage)) {
      this.useDefaultAfterFailure();
      return;
    }
    this.imageReadyChange.emit(this.imageReady);
    if (this.requestedImage && isGeneratedArtwork(this.displayedImage)) this.waitForImageDisplay();
    if (this.requestedImage && this.pollGeneratedImage && !isGeneratedArtwork(this.displayedImage)) this.retryImage();
  }
  ngOnDestroy(): void { this.imagePoll?.unsubscribe(); this.imageLoadDeadline?.unsubscribe(); }
  onImageLoaded(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (image.naturalWidth > 0 && image.getAttribute('src') === this.displayedImage && isGeneratedArtwork(this.displayedImage)) {
      this.imageLoadDeadline?.unsubscribe();
      this.loadedImage.set(this.displayedImage);
      this.imageProblem.set('');
      this.imageReadyChange.emit(true);
    }
    this.imageLoaded.emit(event);
  }
  retryImage(): void {
    this.imagePoll?.unsubscribe();
    this.imageProblem.set('');
    const id = String(this.metadata['recommendation_id'] || '');
    const organizationId = organizationIdFor(this.sessions.session());
    if (!id || !organizationId) {
      this.imagePoll = timer(600000).subscribe(() => this.useDefaultAfterFailure());
      return;
    }
    this.imagePoll = timer(0, 3000).pipe(
      exhaustMap(() => this.campaigns.getCampaignRecommendationStatus(organizationId, id).pipe(timeout(30000))),
      takeUntil(timer(600000)),
      takeWhile(response => {
        const result = recordValue(response['recommendation_result']) || response;
        return !recommendationImageUrl(result) && !recommendationImageFailed(result['image_status'] || result['status']);
      }, true),
    ).subscribe({
      next: response => {
        const result = recordValue(response['recommendation_result']) || response;
        const url = recommendationImageUrl(result);
        if (url) {
          this.fetchedImage.set(url);
          const image = Array.isArray(result['images']) ? recordValue(result['images'][0]) : null;
          this.imageUpdated.emit({ image_url: url, ...(image?.['image_uri'] ? { image_uri: image['image_uri'] } : {}) });
          this.waitForImageDisplay();
        }
        else if (recommendationImageFailed(result['image_status'] || result['status']))
          this.useDefaultAfterFailure();
      },
      error: () => this.useDefaultAfterFailure(),
      complete: () => {
        if (!isGeneratedArtwork(this.displayedImage) && !this.imageProblem())
          this.useDefaultAfterFailure();
      },
    });
  }

  fallback(): void {
    this.loadedImage.set('');
    this.useDefaultAfterFailure();
    this.imageFailed.emit();
  }
}
