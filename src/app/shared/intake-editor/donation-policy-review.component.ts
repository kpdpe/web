import { DonationPolicyTransport, ReviewedPolicy } from './donation-policy-transport.service';
import { Component, Input, OnChanges, OnDestroy, Optional, Inject, ChangeDetectorRef } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { merge, Subscription } from 'rxjs';
import { IntakeForm } from './intake-form';
import { preparePolicyDraft } from './donation-policy-review.model';

@Component({
  selector: 'app-donation-policy-review',
  imports: [ReactiveFormsModule, ButtonModule, DropDownListModule, NumericTextBoxModule, TextBoxModule],
  templateUrl: './donation-policy-review.component.html',
  styleUrl: './donation-policy-review.component.css',
})
export class DonationPolicyReviewComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) form!: IntakeForm;
  @Input({ required: true }) organizationId = '';
  @Input({ required: true }) campaignId = '';
  @Input() saving = false;
  readonly mode = new FormControl('AA', { nonNullable: true });
  readonly variant = new FormControl('', { nonNullable: true });
  readonly holdout = new FormControl(20, { nonNullable: true });
  readonly modes = [{ text: 'A/A — identical amounts', value: 'AA' }, { text: 'A/B — proposed amount change', value: 'RandomizedExperiment' }];
  draft: ReturnType<typeof preparePolicyDraft> | null = null;
  error = '';
  reviewed: ReviewedPolicy | null = null;
  busy = false;
  status = '';
  private revision = 0;
  constructor(@Optional() @Inject(DonationPolicyTransport) private readonly server: DonationPolicyTransport | null = null,
    @Optional() private readonly changeDetector: ChangeDetectorRef | null = null) {}
  get serverAvailable(): boolean { return this.server?.available(this.organizationId) === true; }

  async reviewServer(): Promise<void> {
    if (!this.draft || !this.serverAvailable || this.busy) return;
    const revision = this.revision;
    this.busy = true;
    this.error = '';
    try {
      const reviewed = await this.server!.review(this.draft);
      if (revision === this.revision) {
        this.reviewed = reviewed;
        this.status = 'Fresh saved settings match this proposal. Publishing approves this version; it does not enable optimization.';
      }
    } catch (error) {
      if (revision === this.revision) this.error = error instanceof Error ? error.message : 'Server review failed.';
    } finally { this.busy = false; this.changeDetector?.markForCheck(); }
  }

  async publish(): Promise<void> {
    if (!this.reviewed || !this.serverAvailable || this.busy) return;
    const revision = this.revision;
    this.busy = true;
    this.error = '';
    try {
      await this.server!.publish(this.reviewed);
      if (revision === this.revision) {
        this.reviewed = null;
        this.status = 'Policy version approved. Optimization controls remain unchanged.';
      }
    } catch {
      if (revision === this.revision) this.error = 'Publication was not confirmed. Retry uses the same operation identity; settings conflicts require a fresh review.';
    } finally { this.busy = false; this.changeDetector?.markForCheck(); }
  }
  private subscription = new Subscription();
  private scope = '';

  ngOnChanges(): void {
    this.clear();
    const scope = this.organizationId + ':' + this.campaignId;
    if (scope !== this.scope) {
      this.mode.setValue('AA', { emitEvent: false });
      this.variant.setValue('', { emitEvent: false });
      this.holdout.setValue(20, { emitEvent: false });
      this.scope = scope;
    }
    this.subscription.unsubscribe();
    this.subscription = merge(this.form.valueChanges, this.mode.valueChanges, this.variant.valueChanges, this.holdout.valueChanges)
      .subscribe(() => this.clear());
  }

  prepare(): void {
    this.clear();
    if (this.saving || !this.form.valid) { this.error = 'Finish the intake settings before preparing a draft.'; return; }
    try {
      this.draft = preparePolicyDraft({ organizationId: this.organizationId, campaignId: this.campaignId, ...this.form.getRawValue() },
        this.mode.value, this.variant.value, this.holdout.value);
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'The draft could not be prepared.';
    }
  }

  clear(): void { this.revision++; this.draft = null; this.reviewed = null; this.status = ''; this.error = ''; }
  amounts(values: number[]): string { return values.map(value => '$' + (value / 100).toFixed(2)).join(', '); }
  ngOnDestroy(): void { this.revision++; this.subscription.unsubscribe(); }
}
