import { Component, Input, OnChanges, DestroyRef, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Subject, finalize, takeUntil } from 'rxjs';
import { HomePageConfigurationService } from '../../features/home-page-configuration/home-page-configuration.service';

@Component({
  selector: 'app-campaign-selector',
  imports: [ReactiveFormsModule, DropDownListModule, ButtonModule],
  templateUrl: './campaign-selector.component.html',
  styleUrl: './campaign-selector.component.css',
})
export class CampaignSelectorComponent implements OnChanges {
  @Input({ required: true }) control!: FormControl<string | null>;
  @Input({ required: true }) organizationId = '';
  @Input() chooseDefault = false;
  private readonly dashboard = inject(HomePageConfigurationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancel = new Subject<void>();
  readonly options = signal<{ id: string; name: string }[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly fields = { text: 'name', value: 'id' };

  ngOnChanges(): void {
    this.load();
  }

  load(): void {
    this.cancel.next();
    this.options.set([]);
    this.error.set('');
    if (!this.organizationId.trim()) {
      this.error.set('No organization is selected.');
      return;
    }
    this.loading.set(true);
    this.dashboard
      .getDashboardInfo(this.organizationId.trim())
      .pipe(
        takeUntil(this.cancel),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (response) => {
          const rows = response.open_campaigns ?? [];
          const options = rows
            .map((row) => ({
              id: String(row.qrcode_id ?? '').trim(),
              name: String(row.campaign ?? '').trim(),
            }))
            .filter((row) => row.id && row.name);
          this.options.set(options);
          if (this.chooseDefault && (!this.control.value || this.control.value === '__general_fund') && !this.control.dirty) {
            const general = options.find(row => row.name.toLowerCase() === 'general fund');
            if (general) this.control.setValue(general.id);
            else this.error.set('General Fund is unavailable. Choose a campaign or retry.');
          }
        },
        error: () => this.error.set('Unable to load campaigns. Retry to choose a campaign.'),
      });
  }

  campaignOptions(): { id: string; name: string }[] {
    const options = this.options();
    const selected = this.control.value?.trim();
    return selected && !options.some((row) => row.id === selected)
      ? [...options, { id: selected, name: selected === '__general_fund' ? 'General Fund' : 'Current campaign (' + selected + ')' }]
      : options;
  }
}
