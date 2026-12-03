import { Component, Input } from '@angular/core';

export interface OperationsSummaryCard {
  readonly label: string;
  readonly value: number | string;
  readonly icon: string;
  readonly context?: string;
  readonly detail?: string;
}

@Component({
  selector: 'app-operations-summary',
  templateUrl: './operations-summary.component.html',
  styleUrl: './operations-summary.component.css',
})
export class OperationsSummaryComponent {
  @Input() cards: readonly OperationsSummaryCard[] = [];
}
