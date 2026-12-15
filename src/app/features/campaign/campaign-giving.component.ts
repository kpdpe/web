import { intervalLabels } from '../../shared/intake-editor/donation-intervals';
import { campaignIntervals, tierInterval } from './campaign-giving-policy';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';

export type GivingModel = 'one_time' | 'recurring' | 'both';
export interface GivingTierRow { index: number; amount: number; }

@Component({
  selector: 'app-campaign-giving',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonModule, SwitchModule, NumericTextBoxModule],
  templateUrl: './campaign-giving.component.html',
  styleUrl: './campaign-giving.component.css',
})
export class CampaignGivingComponent {
  @Input({ required: true }) form!: FormGroup;
  @Input() model: GivingModel = 'both';
  @Input() recommendedModel = '';
  @Input() tiers: readonly unknown[] = [];
  @Input() showPledge = false;
  @Input() busy = false;
  @Output() readonly modelChange = new EventEmitter<GivingModel>();
  @Output() readonly amountChange = new EventEmitter<{ index: number; amount: number | null }>();
  readonly models: { value: GivingModel; label: string }[] = [
    { value: 'one_time', label: 'One-time' },
    { value: 'recurring', label: 'Recurring' },
    { value: 'both', label: 'Both' },
  ];
  readonly intervalLabels = intervalLabels;
  get visibleIntervals(): string[] {
    const present = new Set(this.tiers.map(tierInterval));
    const hasRecurring = campaignIntervals.some(key => key !== 'onetime' && present.has(key));
    return campaignIntervals.filter(key => key === 'onetime'
      ? this.model !== 'recurring'
      : this.model !== 'one_time' && (present.has(key) || (!hasRecurring && key === 'monthly')));
  }
  rows(frequency: string): GivingTierRow[] {
    return this.tiers.flatMap((tier, index) => {
      const record = typeof tier === 'object' && tier !== null ? tier as Record<string, unknown> : null;
      return tierInterval(tier) === frequency ? [{ index, amount: Number(record ? record['amount'] : tier) }] : [];
    });
  }
  enabled(name: string): boolean { return this.form.get(name)?.value === true; }
}
