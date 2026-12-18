import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { Location, NgClass } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridModule,
  PageService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { AuthSessionService, organizationIdFor, sessionMatches } from '../../core/auth/auth-session.service';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { arrayFromApi, ClassService } from './class.service';
import { loadRecords } from '../../shared/ui/load-records';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ClassNavigationComponent } from '../../shared/class-navigation/class-navigation.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { stringValue } from '../../shared/forms/value-conversion';

@Component({
  selector: 'app-class-attendees-page',
  imports: [NonprofitDatePipe,
    CampaignSupportBannerComponent,
    ClassNavigationComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    GridModule,
    NgClass,
    RouterLink,
  ],
  providers: [ScreenZones, PageService, SortService],
  templateUrl: './class-attendees.page.html',
  styleUrl: './class-attendees.page.css',
})
export class ClassAttendeesPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly compareGridDates = compareGridDates;

  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  readonly attendees = signal<readonly Record<string, unknown>[]>([]);
  readonly className = signal('');
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error'>('info');
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  classId = '';

  ngOnInit(): void {
    this.classId = stringValue(this.route.snapshot.paramMap.get('classid'));
    const navigationState = (
      this.router.getCurrentNavigation?.()?.extras.state ?? this.location.getState()
    ) as { className?: unknown } | null;
    this.className.set(stringValue(navigationState?.className));

    if (!this.classId) {
      this.setStatus('A class must be selected to view attendees.', 'error');
      return;
    }

    this.loadAttendees();
  }

  attendeeTitle(): string {
    const className = this.className();
    return className
      ? `Attendees - ${className}`
      : `Attendees for Class ${this.classId}`;
  }

  private loadAttendees(): void {
    const organizationId = this.organizationId();
    const requestSession = this.sessions.session();
    if (!organizationId || !requestSession) {
      this.setStatus('No organization context is available.', 'error');
      return;
    }

    this.setStatus('Loading attendees…', 'info');
    loadRecords({
      request: () => this.classService.getClassAttendees(organizationId, this.classId, {}),
      rows: this.attendees,
      map: (response) => arrayFromApi<Record<string, unknown>>(response, 'attendees', 'data'),
      message: () =>
        this.attendees().length ? '' : 'No attendees were found for this class.',
      failure: 'Unable to load attendees.',
      status: (type, message) => this.setStatus(message, type),
      current: () =>
        sessionMatches(requestSession, this.sessions.session()) &&
        organizationId === this.organizationId(),
    });
  }

  private organizationId(): string {
    return stringValue(
      this.supportContext?.value.organization.organization_id ??
        organizationIdFor(this.sessions.session()),
    );
  }

  private setStatus(message: string, type: 'info' | 'error'): void {
    this.statusMessage.set(message);
    this.statusType.set(type);
  }
}
