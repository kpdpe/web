import { GuidedDetailsRequired } from './guided-required-details';
import { GuidedRequiredDetailsComponent } from './guided-required-details.component';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
  inject,
  Injector,
  runInInjectionContext,
  signal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { AI_PURPOSE_MIN_WORDS, purposeWordCount } from '../../core/config/ai-purpose-settings';
import { GuidedCreationShellComponent } from './guided-creation-shell.component';
import { ChannelGuidedCreationService, GuidedChannel } from './channel-guided-creation.service';
import { RaffleAuctionJourneyComponent } from '../../features/ai-assistant/raffle-auction-journey.component';
import { StoreJourneyComponent } from '../../features/ai-assistant/store-journey.component';
import { CampaignPublishedComponent } from '../../features/ai-assistant/campaign-published.component';

@Component({
  selector: 'app-channel-guided-creation',
  imports: [
    ReactiveFormsModule,
    DropDownListModule,
    ButtonModule,
    GuidedCreationShellComponent,
    GuidedRequiredDetailsComponent,
    RaffleAuctionJourneyComponent,
    StoreJourneyComponent,
    CampaignPublishedComponent,
  ],
  templateUrl: './channel-guided-creation.component.html',
  styleUrl: './channel-guided-creation.component.css',
})
export class ChannelGuidedCreationComponent implements OnInit {
  @Input({ required: true }) channel!: Exclude<GuidedChannel, 'event'>;
  @Output() readonly expertChange = new EventEmitter<boolean>();
  @ViewChild(RaffleAuctionJourneyComponent) recommendationCard?: RaffleAuctionJourneyComponent;
  @ViewChild(StoreJourneyComponent) storeCard?: StoreJourneyComponent;
  private readonly sessions = inject(AuthSessionService);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private flow!: ChannelGuidedCreationService;
  readonly expert = new FormControl(false, { nonNullable: true });
  @ViewChild(GuidedRequiredDetailsComponent) requiredDetails?: GuidedRequiredDetailsComponent;
  readonly requestedDetails = signal<Record<string, unknown> | null>(null);
  private detailsPurpose = '';
  readonly purpose = new FormControl('', { nonNullable: true });
  readonly classFrequency = new FormControl('onetime', { nonNullable: true });
  readonly classFrequencies = [
    { value: 'onetime', label: 'One time' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'biweekly', label: 'Every two weeks' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'custom', label: 'Custom schedule' },
  ];
  readonly step = signal<1 | 2>(1);
  readonly busy = signal(false);
  readonly locked = signal(false);
  readonly savedOnly = signal(false);
  readonly message = signal('');
  readonly recommendation = signal<Record<string, any> | null>(null);
  readonly published = signal<Record<string, any> | null>(null);
  get label(): string {
    return this.channel === 'workshop' ? 'class' : this.channel;
  }
  get organizationId(): string {
    return organizationIdFor(this.sessions.session());
  }
  get imagePublishPending(): boolean {
    return (this.channel === 'store' ? this.storeCard?.imagePublishPending : this.recommendationCard?.imagePublishPending) ?? false;
  }
  get editing(): boolean {
    return !!(
      this.recommendationCard?.editor ||
      this.recommendationCard?.prizeEditing ||
      this.storeCard?.draft ||
      this.storeCard?.inventoryEditing
    );
  }
  ngOnInit(): void {
    this.flow = runInInjectionContext(
      this.injector,
      () => new ChannelGuidedCreationService(this.channel),
    );
    this.expert.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => this.expertChange.emit(value));
  }
  recommend(): void {
    if (this.busy() || this.locked()) return;
    const purpose = this.purpose.value.trim();
    if (purposeWordCount(purpose) < AI_PURPOSE_MIN_WORDS || purpose.length > 500) {
      this.message.set(
        `Enter at least ${AI_PURPOSE_MIN_WORDS} words and no more than 500 characters.`,
      );
      return;
    }
    if (purpose !== this.detailsPurpose) this.requestedDetails.set(null);
    const details = this.requestedDetails() ? this.requiredDetails?.values() : {};
    if (!details) {
      this.message.set('Complete the requested details below.');
      return;
    }
    const session = this.sessions.session();
    if (!session || !this.organizationId) {
      this.message.set('Select an organization before continuing.');
      return;
    }
    this.busy.set(true);
    this.message.set('Generating your recommendation...');
    this.flow
      .recommend(
        session,
        purpose,
        { ...(this.channel === 'workshop' ? { workshop_frequency: this.classFrequency.value } : {}), ...details },
      )
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (data) => {
          if (this.storeCard) this.storeCard.publicationImageReady = false;
          if (this.recommendationCard) this.recommendationCard.publicationImageReady = false;
          this.recommendation.set(data);
          this.step.set(2);
          this.message.set('');
        },
        error: (error) => {
          if (error instanceof GuidedDetailsRequired) { this.requestedDetails.set(error.data); this.detailsPurpose = purpose; }
          this.message.set(error?.message || 'Unable to generate a recommendation. Please retry.');
        },
      });
  }
  previous(): void {
    if (this.busy() || this.locked() || this.editing) return;
    this.step.set(1);
    this.message.set('');
  }
  undo(): void {
    if (this.busy() || this.locked() || this.editing) return;
    if (this.channel === 'store' && this.storeCard) {
      this.storeCard.values = structuredClone(
        this.recommendation()?.['result']?.['recommended_values'] || {},
      );
      this.storeCard.error = '';
    } else this.recommendationCard?.undo();
    this.message.set('');
  }
  publish(saveOnly = false): void {
    if (!saveOnly && this.imagePublishPending) return;
    if (this.busy() || this.editing) return;
    if (!this.locked()) this.savedOnly.set(saveOnly);
    if (this.locked()) {
      this.publishValues();
      return;
    }
    // Let the reused card perform its existing collection and schedule validation.
    const action = { action_type: `generate_${this.channel}_draft` };
    if (this.channel === 'store') this.storeCard?.submit(action);
    else this.recommendationCard?.submit(action);
  }
  publishValues(): void {
    if (!this.savedOnly() && this.imagePublishPending) return;
    if (this.busy() || this.editing) return;
    const session = this.sessions.session();
    const values =
      this.channel === 'store' ? this.storeCard?.values : this.recommendationCard?.values;
    if (!session || !values) return;
    if (this.channel === 'raffle') {
      const raffleError = this.recommendationCard?.rafflePlanError();
      if (raffleError) { this.message.set(raffleError); return; }
    }
    if (!String(values['name'] || '').trim()) {
      this.message.set('Enter a name before publishing.');
      return;
    }
    if (this.channel === 'store' && !values['items']?.length) {
      this.message.set('Add at least one Store item before publishing.');
      return;
    }
    this.busy.set(true);
    this.message.set(
      this.savedOnly()
        ? 'Saving. Please keep this page open.'
        : 'Publishing. Please keep this page open.',
    );
    (this.savedOnly() ? this.flow.save(session, values) : this.flow.publish(session, values))
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (data) => {
          this.published.set(data);
          this.locked.set(true);
          this.message.set('');
        },
        error: (error) => {
          this.locked.set(this.flow.publicationStarted);
          this.message.set(
            error?.message || 'Unable to confirm publication. Check or retry the request.',
          );
        },
      });
  }
}
