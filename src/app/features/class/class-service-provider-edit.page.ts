import { postalCodeValidator, postalCodeError, updatePostalCode } from '../../shared/address-fields/postal-code-validator';
import { normalizeState, usStates } from '../../shared/address-fields/address-options';
import { ComboBoxModule } from '@syncfusion/ej2-angular-dropdowns';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { stringValue } from '../../shared/forms/value-conversion';
import { ClassNavigationComponent } from '../../shared/class-navigation/class-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { MaskedTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ClassService, TransportationService, objectFromApi } from './class.service';

@Component({
  selector: 'app-class-service-provider-edit-page',
  imports: [CampaignSupportBannerComponent, ComboBoxModule,
    ClassNavigationComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    MaskedTextBoxModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
  ],
  templateUrl: './class-service-provider-edit.page.html',
  styleUrl: './class-service-provider-edit.page.css',
})
export class ClassServiceProviderEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  serviceId = '';
  readonly form = this.fb.nonNullable.group({
    company: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    street_1: [''],
    street_2: [''],
    state: [''],
    city: [''],
    postal_code: ['', postalCodeValidator],
  });

  readonly states = usStates;
  readonly stateFields = { text: 'name', value: 'code' };
  get postalError(): string { return postalCodeError(this.form.controls.postal_code); }
  onPostalInput(event: { value?: string | null }): void {
    updatePostalCode(this.form.controls.postal_code, event.value);
  }

  ngOnInit(): void {
    this.serviceId = stringValue(this.route.snapshot.paramMap.get('id'));
    if (this.serviceId) this.load();
  }

  save(): void {
    const requestSession = this.sessions.session();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.setStatus('Complete the required fields before saving.', 'error');
      return;
    }
    const organizationId = this.organizationId();
    const values = this.form.getRawValue();
    const request = {
      transportation_service: {
        account_id: organizationId,
        company: values.company.trim(),
        contact_info: {
          email: values.email.trim(),
          phone: values.phone.trim(),
          address: {
            street_1: values.street_1.trim(),
            street_2: values.street_2.trim(),
            state: values.state.trim(),
            city: values.city.trim(),
            postal_code: values.postal_code.trim(),
          },
        },
      },
    };
    const call = this.serviceId
      ? this.classService.updateTransportationService(organizationId, this.serviceId, request)
      : this.classService.saveTransportationService(organizationId, request);
    saveChannelRequest({
      saving: this.saving,
      request: () => call,
      next: () => {
        void this.router.navigate(this.supportRoute(['/class/transportation-service']));
      },
      error: () => {
        this.setStatus('Unable to save service provider.', 'error');
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  private load(): void {
    const organizationId = this.organizationId();
    this.classService.getTransportationServiceDetails(organizationId, this.serviceId).subscribe({
      next: (response) => {
        const row = objectFromApi<TransportationService>(
          response,
          'transportation_service',
          'serviceProviderData',
        );
        this.form.patchValue({
          company: stringValue(row.company),
          email: stringValue(row.contact_info?.email ?? row.companyEmail),
          phone: stringValue(row.contact_info?.phone ?? row.companyPhone),
          street_1: stringValue(row.contact_info?.address?.street_1),
          street_2: stringValue(row.contact_info?.address?.street_2),
          state: normalizeState(row.contact_info?.address?.state),
          city: stringValue(row.contact_info?.address?.city),
          postal_code: stringValue(row.contact_info?.address?.postal_code),
        });
      },
      error: () => this.setStatus('Unable to load service provider.', 'error'),
    });
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  private setStatus(message: string, type: 'info' | 'error' | 'success'): void {
    this.statusMessage.set(message);
    this.statusType.set(type);
  }
}
