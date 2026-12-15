import { of } from 'rxjs';
import { CampaignService } from '../src/app/features/campaign/campaign.service';
import { registerLicense } from '@syncfusion/ej2-base';
import { environment } from '../src/environments/environment';
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { IntakeEditorComponent } from '../src/app/shared/intake-editor/intake-editor.component';
import { createIntakeForm, patchIntakeForm } from '../src/app/shared/intake-editor/intake-form';
@Component({ selector: 'app-root', imports: [IntakeEditorComponent], templateUrl: './interval-fixture.html', styleUrl: './interval-fixture.css' })
class IntervalFixture {
  readonly intervals = ['onetime', 'weekly', 'bi-weekly', '1st and 16th', 'monthly', 'annually'];
  readonly form = createIntakeForm(new FormBuilder(), 'home');
  constructor() {
    const configurations = [['onetime', [25, 55, 100, 250]], ['monthly', [10, 25, 50, 100]]].map(([interval, values]) => {
      const amounts = (values as number[]).map((amount, index) => ({ id: `${interval}-${index}`, amount, description: index === 0 ? 'Provides essential supplies for a family in need, preserving the complete impact description.' : '', display_order: index }));
      return { interval, amounts, default_amount_id: amounts[1].id, recommended_amount_id: amounts[2].id, allow_custom_amount: true };
    });
    patchIntakeForm(this.form, new FormBuilder(), { maximum_predefined_amounts: 20, recurring_frequencies: ['onetime', 'monthly'],
      default_frequency: 'onetime', recommended_frequency: 'monthly', interval_configurations: configurations,
      allow_custom_donation: true, allow_currencies: ['USD'], minimum_donation_amount: 1 }, 'home');
  }
}
registerLicense(environment.syncfusionLicenseKey);
bootstrapApplication(IntervalFixture, { providers: [provideHttpClient(), { provide: CampaignService, useValue: { getQRCodeURL: () => of((new URLSearchParams(window.location.search).get('donor') ?? 'http://127.0.0.1:4202') + '/?data=6001:OrgCase:CampaignCase') } }] }).catch(console.error);
