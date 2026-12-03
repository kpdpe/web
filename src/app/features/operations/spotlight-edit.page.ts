import { map } from 'rxjs';
import { saveOperationsRecord, loadSelectedOperationsRecord } from './operations-editor';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';

import { OperationsService, SpotlightItem, flattenSpotlights } from './operations.service';

@Component({
  selector: 'app-spotlight-edit',
  imports: [
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DropDownListModule,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
  ],
  templateUrl: './spotlight-edit.page.html',
  styleUrl: './spotlight-edit.page.css',
})
export class SpotlightEditPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly operations = inject(OperationsService);
  private readonly fb = inject(FormBuilder);

  readonly spotlightId = signal('');
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly typeFields = { text: 'name', value: 'id' };
  readonly typeOptions = [
    { name: 'Campaign', id: 'cause' },
    { name: 'Headline', id: 'headline' },
    { name: 'Organization', id: 'organization' },
  ];
  readonly form = this.fb.group({
    type: ['cause'],
    campaign_id: ['', Validators.required],
    headline_message: [''],
  });

  ngOnInit(): void {
    this.spotlightId.set(this.route.snapshot.paramMap.get('spotlightId') ?? '');
    if (this.spotlightId())
      loadSelectedOperationsRecord({
        loading: this.loading,
        error: this.errorMessage,
        load: () => this.operations.getSpotlights().pipe(map(flattenSpotlights)),
        form: this.form,
        id: this.spotlightId(),
        recordId: (record) => record.spotlight_item_id,
        failure: 'Unable to load spotlight item.',
      });
  }

  onTypeChange(): void {
    this.form.patchValue({ campaign_id: '', headline_message: '' });
  }

  save(): void {
    saveOperationsRecord({
      form: this.form,
      loading: this.loading,
      error: this.errorMessage,
      save: () => {
        const request = this.form.getRawValue() as SpotlightItem;
        return this.spotlightId()
          ? this.operations.updateSpotlight(this.spotlightId(), request)
          : this.operations.createSpotlight(request);
      },
      complete: () => {
        this.returnToList();
      },
      failure: 'Unable to save spotlight item.',
    });
  }

  private returnToList(): void {
    if (this.route.snapshot.queryParamMap.get('returnTo') === 'marketing') {
      void this.router.navigate(['/marketing'], { queryParams: { section: 'spotlight' } });
    } else {
      void this.router.navigate(['/operations']);
    }
  }

  goBack(): void {
    this.returnToList();
  }
}
