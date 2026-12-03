import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-download-card',
  imports: [ButtonModule],
  templateUrl: './download-card.component.html',
  styleUrl: './download-card.component.css',
})
export class DownloadCardComponent {
  @Input() image = '';
  @Input() title = '';
  @Input() description = '';
  @Input() buttonLabel = 'Download';
  @Input() busy = false;
  @Input() available = true;
  @Input() unavailableText = 'This download has no available source. Reload the page; if it remains unavailable, contact support.';
  @Input() href = '';
  @Output() readonly downloadRequested = new EventEmitter<void>();
}
