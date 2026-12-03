import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SearchComponent } from '../../shared/search/search.component';

@Component({
  selector: 'app-operations-filter-bar',
  imports: [SearchComponent, ButtonModule],
  templateUrl: './operations-filter-bar.component.html',
  styleUrl: './operations-filter-bar.component.css',
})
export class OperationsFilterBarComponent {
  @Input() search = '';
  @Input() label = 'Operations filters';
  @Input() showApply = false;
  @Output() readonly applyFilters = new EventEmitter<void>();
  @Output() readonly searchChange = new EventEmitter<string>();
  @Output() readonly resetFilters = new EventEmitter<void>();
  @Output() readonly searchSubmitted = new EventEmitter<void>();
}
