import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

import { AuthSessionService } from '../../core/auth/auth-session.service';

import { IndividualService } from './individual.service';
import {
  admitIndividualRecord,
  openDirections,
  numberValue,
  stringValue,
} from './individual-page-support';

@Component({
  providers: [ScreenZones],
  selector: 'app-individual-class-admission',
  imports: [ButtonModule, CurrencyPipe, NonprofitDatePipe],
  templateUrl: './individual-class-admission.component.html',
  styleUrl: './individual-class-admission.component.css',
})
export class IndividualClassAdmissionComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  readonly admissionInfo = signal<Record<string, unknown> | null>(null);
  readonly session = this.sessions.session;
  admissionId = '';

  ngOnInit(): void {
    this.admissionId = this.route.snapshot.queryParamMap.get('admissionid') ?? '';
    this.individual
      .getClassAdmission(this.admissionId)
      .subscribe((info) => this.admissionInfo.set(info));
  }

  admit(): void {
    const id = this.admissionId;
    admitIndividualRecord({
      sessions: this.sessions,
      update: (session) => this.individual.updateClassAdmission(session, id, 'used'),
      reload: () => this.individual.getClassAdmission(id),
      apply: (info) => this.admissionInfo.set(info),
      current: () => id === this.admissionId,
    });
  }

  directions(): void {
    openDirections(
      stringValue(this.admissionInfo()?.['location_name']),
      this.admissionInfo()?.['location'],
    );
  }

  protected readonly stringValue = stringValue;
  protected readonly numberValue = numberValue;
}
