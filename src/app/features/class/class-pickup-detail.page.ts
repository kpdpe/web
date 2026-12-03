import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { organizationIdForExternalPage } from '../../core/auth/auth-session.service';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { stringValue, parseDate } from '../../shared/forms/value-conversion';
import { ClassNavigationComponent } from '../../shared/class-navigation/class-navigation.component';

import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ClassService, objectFromApi } from './class.service';

@Component({
  selector: 'app-class-pickup-detail-page',
  imports: [CampaignSupportBannerComponent,
    ClassNavigationComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DropDownListModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
    TimePickerModule,
  ],
  templateUrl: './class-pickup-detail.page.html',
  styleUrl: './class-pickup-detail.page.css',
})
export class ClassPickupDetailPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly details = signal<Record<string, any>>({});
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly saving = signal(false);
  readonly pickupStatusList = [
    { name: 'Scheduled', value: 'scheduled' },
    { name: 'Completed', value: 'completed' },
    { name: 'Cancelled', value: 'cancelled' },
  ];
  readonly statusFields = { text: 'name', value: 'value' };
  readonly form = this.fb.nonNullable.group({
    location: ['', Validators.required],
    time: [null as Date | null],
    status_state: ['', Validators.required],
  });
  private classId = '';
  private sessionId = '';
  private pickupId = '';
  private externalOrganizationId = '';

  ngOnInit(): void {
    this.externalOrganizationId = stringValue(this.route.snapshot.paramMap.get('organizationid'));
    this.classId = stringValue(this.route.snapshot.paramMap.get('classid'));
    this.sessionId = stringValue(this.route.snapshot.paramMap.get('sessionid'));
    this.pickupId = stringValue(this.route.snapshot.paramMap.get('pickupid'));
    this.load();
  }

  save(): void {
    const requestSession = this.sessions.session();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const organizationId = this.organizationId();
    const value = this.form.getRawValue();
    const request = {
      pickup: {
        pickup_info: { location: value.location.trim(), time: value.time },
        status_state: value.status_state,
      },
    };
    saveChannelRequest({
      saving: this.saving,
      request: () =>
        this.classService.updateScheduledPickupDetails(
          organizationId,
          this.classId,
          this.sessionId,
          this.pickupId,
          request,
        ),
      next: () => {
        void this.router.navigate(this.supportRoute(['/class/scheduled-pickups']));
      },
      error: () => {
        this.setStatus('Unable to update scheduled pickup.', 'error');
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  stringValue(value: unknown): string {
    return stringValue(value);
  }

  private load(): void {
    const organizationId = this.organizationId();
    this.classService
      .getScheduledPickupDetails(organizationId, this.classId, this.sessionId, this.pickupId)
      .subscribe({
        next: (response) => {
          const row = objectFromApi<Record<string, any>>(response, 'pickup', 'pickupDetails');
          this.details.set(row);
          this.form.patchValue({
            location: stringValue(row['pickup_info']?.['location'] ?? row['location']),
            time: parseDate(row['pickup_info']?.['time'] ?? row['time']),
            status_state: stringValue(row['status_state']),
          });
        },
        error: () => this.setStatus('Unable to load scheduled pickup details.', 'error'),
      });
  }

  private organizationId(): string {
    return (this.supportContext?.value.organization.organization_id ?? organizationIdForExternalPage(this.sessions.session(), this.externalOrganizationId));
  }

  private setStatus(message: string, type: 'info' | 'error' | 'success'): void {
    this.statusMessage.set(message);
    this.statusType.set(type);
  }
}
