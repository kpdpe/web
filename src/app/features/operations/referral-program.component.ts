import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { deleteOperationsRecord } from './operations-editor';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { finalize } from 'rxjs';
import { OperationsService, ReferralProgram } from './operations.service';

import { compareGridDates } from '../../shared/ui/grid-date-sort';

@Component({
  selector: 'app-referral-program',
  imports: [NonprofitDatePipe, RouterLink, ButtonModule, TextBoxModule, GridModule],
  providers: [ScreenZones, PageService, SortService],
  templateUrl: './referral-program.component.html',
  styleUrl: './referral-program.component.css',
})
export class ReferralProgramComponent implements OnInit {
  private readonly operations = inject(OperationsService);
  private readonly destroyRef = inject(DestroyRef);
  readonly compareGridDates = compareGridDates;
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly referralPrograms = signal<readonly ReferralProgram[]>([]);
  readonly searchTerm = signal('');
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly filteredReferralPrograms = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.referralPrograms().filter(
      (row) => !term || JSON.stringify(row).toLowerCase().includes(term),
    );
  });
  ngOnInit(): void {
    this.load();
  }
  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.operations
      .getReferralPrograms()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (rows) => this.referralPrograms.set(sortReferralPrograms(rows)),
        error: () => this.errorMessage.set('Unable to load referral programs.'),
      });
  }
  async deleteReferral(programId: string): Promise<void> {
    await deleteOperationsRecord({
      id: programId,
      loading: this.loading,
      error: this.errorMessage,
      message: 'Are you sure you want to delete this referral?',
      request: () => this.operations.deleteReferralProgram(programId),
      complete: () => {
        this.load();
      },
      failure: 'Unable to delete referral.',
      destroyRef: this.destroyRef,
    });
  }
}

function sortReferralPrograms(programs: readonly ReferralProgram[]): readonly ReferralProgram[] {
  return [...programs].sort(
    (a, b) => Date.parse(b.start_date ?? '') - Date.parse(a.start_date ?? ''),
  );
}
