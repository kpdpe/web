import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { apiDate } from '../../shared/forms/api-date';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { CurrencyPipe } from '@angular/common';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { Component, inject, OnInit, ViewChild, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  GridComponent,
  GridModule,
  PageService,
  SortService,
  SearchService,
  ToolbarService,
  ExcelExportService,
} from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';
import type { RowInput } from 'jspdf-autotable';

@Component({
  selector: 'app-donation-tracking',
  imports: [NonprofitDatePipe,
    CurrencyPipe,
    TextBoxModule,
    ButtonModule,
    ReactiveFormsModule,
    DateRangePickerModule,
    DropDownListModule,
    GridModule,
  ],
  providers: [ScreenZones, PageService, SortService, SearchService, ToolbarService, ExcelExportService],
  templateUrl: './donation-tracking.component.html',
  styleUrl: './donation-tracking.component.css',
})
export class DonationTrackingComponent implements OnInit {
  readonly compareGridDates = compareGridDates;
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  @ViewChild('grid') grid?: GridComponent;
  readonly allRows = signal<any[]>([]);
  readonly rows = signal<any[]>([]);
  readonly years = signal<number[]>([]);
  readonly error = signal('');
  readonly loading = signal(false);
  readonly totalDonation = signal<number | null>(null);
  readonly totalError = signal('');
  readonly exportingPdf = signal(false);
  selectedYear: number | null = null;
  readonly today = new Date();
  readonly form = inject(FormBuilder).group({
    dateRange: [
      [
        new Date(this.today.getFullYear() - 1, this.today.getMonth(), this.today.getDate()),
        this.today,
      ],
    ],
  });
  ngOnInit(): void {
    const session = this.sessions.session();
    if (!session) return;
    this.individual.getDonationTotal(session).subscribe({
      next: (total) => this.totalDonation.set(total),
      error: () => this.totalError.set('Unable to load the total donation amount.'),
    });
    this.loading.set(true);
    this.individual.getDonationRows(session).subscribe({
      next: (rows) => {
        this.allRows.set([...rows]);
        this.years.set(
          [
            ...new Set(
              rows
                .map((row) => (row['transactionDate'] as Date | null)?.getFullYear())
                .filter((year): year is number => year != null && Number.isFinite(year)),
            ),
          ].sort((a, b) => b - a),
        );
        this.loading.set(false);
        this.applyFilter();
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Unable to load donations. Please try again.');
      },
    });
  }
  applyFilter(): void {
    const range = this.form.controls.dateRange.value;
    if (!range?.[0] || !range?.[1]) {
      this.error.set('Select a valid date range.');
      return;
    }
    const start = new Date(range[0]);
    start.setHours(0, 0, 0, 0);
    const end = new Date(range[1]);
    end.setHours(23, 59, 59, 999);
    if (!Number.isFinite(+start) || !Number.isFinite(+end) || start > end) {
      this.error.set('Select a valid date range.');
      return;
    }
    this.error.set('');
    this.rows.set(
      this.allRows().filter(
        (row) =>
          row.transactionDate && +row.transactionDate >= +start && +row.transactionDate <= +end,
      ),
    );
  }
  receiptUrl(value: unknown): string {
    try {
      const url = new URL(String(value || '').trim());
      return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  }
  exportExcel(event: { item?: { id?: string } }): void {
    if (event.item?.id?.endsWith('_excelexport'))
      void this.grid?.excelExport({ fileName: 'Campaign Donations.xlsx' });
  }
  searchDonations(value: string | undefined): void {
    this.grid?.search(value ?? '');
  }

  exportDonations(): void {
    void this.grid?.excelExport({ fileName: 'Campaign Donations.xlsx' });
  }
  async downloadPDF(): Promise<void> {
    if (this.exportingPdf()) return;
    if (!this.selectedYear) {
      this.error.set('Please select a year first.');
      return;
    }

    this.error.set('');
    this.exportingPdf.set(true);
    try {
      const year = this.selectedYear;
      const filteredData = this.allRows().filter((item) => {
        const itemYear = apiDate(item.transactionDate ?? item.transactiondate).getFullYear();
        return itemYear === year;
      });

      const { default: jsPDF } = await import('jspdf');
      const { default: autoTable } = await import('jspdf-autotable');
      const doc = new jsPDF();

      // 1. Add logo (replace with base64 or image URL)
      const logoImg = '/assets/giveanywhere-logo.png'; // <-- Replace this with actual base64 image
      doc.addImage(logoImg, 'PNG', 14, 10, 40, 15); // (x, y, width, height)

      // 2. Centered Title
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      const title = `${year} TAX Donations`;
      const pageWidth = doc.internal.pageSize.getWidth();
      const titleTextWidth = doc.getTextWidth(title);
      doc.text(title, (pageWidth - titleTextWidth) / 2, 18);

      // 3. Green underline
      doc.setDrawColor(0, 200, 0); // Green
      doc.setLineWidth(0.5);
      doc.line(14, 30, pageWidth - 14, 30); // x1, y1, x2, y2

      // 4. Thank you message
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('Thank you for giving!', 14, 39);

      // 5. Prepare table data

      const grouped = new Map<string, any[]>();
      let totalAmount = 0;

      // Group by organization name
      filteredData.forEach((item) => {
        const date = apiDate(item.transactionDate ?? item.transactiondate);
        const formattedDate = `${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}/${date.getFullYear()}`;
        const amount = parseFloat(item.giveamount);
        totalAmount += amount;

        const row = [
          item.organizationname,
          item.transactionid || 'N/A',
          formattedDate,
          `$${amount.toFixed(2)}`,
        ];

        if (!grouped.has(item.organizationname)) {
          grouped.set(item.organizationname, []);
        }

        grouped.get(item.organizationname)?.push({ row, amount });
      });

      // Now build tableBody
      const tableBody: RowInput[] = [];

      grouped.forEach((items, orgName) => {
        let groupSum = 0;
        items.forEach((entry) => {
          tableBody.push(entry.row);
          groupSum += entry.amount;
        });

        // Add subtotal row after each group
        tableBody.push([
          {
            content: 'Sum',
            colSpan: 3,
            styles: { halign: 'right', fontStyle: 'bold' },
          },
          { content: `$${groupSum.toFixed(2)}`, styles: { fontStyle: 'bold' } },
        ]);
      });

      // Final total row
      tableBody.push([
        {
          content: 'Total Amount',
          colSpan: 3,
          styles: {
            halign: 'right',
            fontStyle: 'bold',
            fillColor: [240, 240, 240],
          },
        },
        {
          content: `$${totalAmount.toFixed(2)}`,
          styles: { fontStyle: 'bold', fillColor: [240, 240, 240] },
        },
      ]);

      // 6. Render the table
      autoTable(doc, {
        startY: 43,
        head: [['Organization', 'Transaction ID', 'Date', 'Amount']],
        body: tableBody,
        theme: 'grid',
        styles: {
          fontSize: 10,
          cellPadding: 3,
        },
        headStyles: {
          fillColor: [0, 0, 0],
          textColor: [255, 255, 255],
          fontStyle: 'bold',
        },
      });

      // Get Y-position after table
      const finalY = (doc as any).lastAutoTable.finalY || 50;

      // 7. Add appreciation paragraph
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      const message = `Thank you so much for your generous donation. Your support means so much to us. Your generosity will make a huge difference!`;

      doc.text(message, 14, finalY + 10, {
        maxWidth: doc.internal.pageSize.getWidth() - 28, // to wrap nicely
      });

      doc.save(`Tax_Donations_${year}.pdf`);
    } catch {
      this.error.set('Unable to download donations. Please try again.');
    } finally {
      this.exportingPdf.set(false);
    }
  }
}
