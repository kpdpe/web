import { Component, DestroyRef, OnInit, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { finalize } from 'rxjs';
import { OperationsService, SpotlightItem, flattenSpotlights } from './operations.service';
import { deleteOperationsRecord } from './operations-editor';

@Component({
  selector: 'app-spotlight-list',
  imports: [RouterLink, ButtonModule, TextBoxModule, GridModule],
  providers: [PageService, SortService],
  templateUrl: './spotlight-list.component.html',
  styleUrl: './spotlight-list.component.css',
})
export class SpotlightListComponent implements OnInit {
  private readonly operations = inject(OperationsService);
  private readonly destroyRef = inject(DestroyRef);
  readonly fromMarketing = input(false);
  readonly editorQueryParams = computed(() => this.fromMarketing() ? { returnTo: 'marketing' } : {});
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly spotlights = signal<readonly SpotlightItem[]>([]);
  readonly searchTerm = signal('');
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly filteredSpotlights = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.spotlights().filter(row => !term || JSON.stringify(row).toLowerCase().includes(term));
  });
  ngOnInit(): void { this.load(); }
  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.operations.getSpotlights().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.loading.set(false)),
    ).subscribe({
      next: response => this.spotlights.set(flattenSpotlights(response)),
      error: () => this.errorMessage.set('Unable to load spotlights.'),
    });
  }
  async deleteSpotlight(id: string): Promise<void> {
    await deleteOperationsRecord({
      id, loading: this.loading, error: this.errorMessage, destroyRef: this.destroyRef,
      message: 'Are you sure you want to delete this spotlight?',
      request: () => this.operations.deleteSpotlight(id),
      complete: () => { this.successMessage.set('Spotlight deleted successfully'); this.load(); },
      failure: 'Unable to delete spotlight.',
    });
  }
}
