import { Component, Input, OnChanges, ViewChild, computed, signal } from '@angular/core';
import {
  GridModule,
  GridComponent,
  ExcelExportService,
  PageService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { RecordRow } from './donor-insights';
export type Col = [string, string, ('C2' | 'P1' | 'N0')?];
@Component({
  selector: 'app-analytics-table',
  standalone: true,
  imports: [GridModule, ButtonModule],
  providers: [PageService, SortService, ExcelExportService],
  templateUrl: './analytics-table.component.html',
  styleUrl: './analytics-table.component.css',
})
export class AnalyticsTableComponent implements OnChanges {
  @Input() title = '';
  @Input() rows: RecordRow[] = [];
  @Input() fields: Col[] = [];
  @Input() filter = '';
  @Input() filterLabel = '';
  @Input() searchable = true;
  @ViewChild('grid') grid?: GridComponent;
  readonly term = signal('');
  readonly scope = signal('');
  readonly busy = signal(false);
  readonly error = signal(false);
  readonly source = signal<RecordRow[]>([]);
  columns: any[] = [];
  options: string[] = [];
  readonly filtered = computed(() => {
    const q = this.term().trim().toLowerCase(),
      f = this.scope();
    return this.source().filter(
      (r) =>
        (!f || String(r[this.filter]) === f) &&
        (!q ||
          this.fields.some(([k]) =>
            String(r[k] ?? '')
              .toLowerCase()
              .includes(q),
          )),
    );
  });
  ngOnChanges() {
    this.source.set(this.rows);
    this.term.set('');
    this.scope.set('');
    this.error.set(false);
    this.columns = this.fields.map(([field, headerText, format]) => ({
      field,
      headerText,
      format,
      textAlign: format ? 'Right' : 'Left',
      width: Math.max(115, headerText.length * 8 + 42),
      disableHtmlEncode: true,
    }));
    this.options = [...new Set(this.rows.map((r) => String(r[this.filter] ?? '')).filter(Boolean))];
    this.resetPage();
  }
  resetPage() {
    if (this.grid?.pageSettings.currentPage !== 1) this.grid?.goToPage(1);
  }
  async download() {
    if (!this.grid || this.busy()) return;
    this.busy.set(true);
    this.error.set(false);
    const dataSource = this.filtered().map((r) =>
      Object.fromEntries(
        this.fields.map(([k]) => {
          const v = r[k];
          return [k, typeof v === 'string' && /^[\s\u0000-\u001f]*[=+@-]/.test(v) ? "'" + v : v];
        }),
      ),
    );
    try {
      await this.grid.excelExport({
        dataSource,
        exportType: 'AllPages',
        fileName: this.title + '.xlsx',
      });
    } catch {
      this.error.set(true);
    } finally {
      this.busy.set(false);
    }
  }
}
