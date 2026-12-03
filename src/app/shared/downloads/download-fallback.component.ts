import { Component, Input } from '@angular/core';
import { safeDownloadUrl } from './download-response';
@Component({
  selector: 'app-download-fallback',
  imports: [],
  templateUrl: './download-fallback.component.html',
  styleUrl: './download-fallback.component.css',
})
export class DownloadFallbackComponent {
  @Input() url = '';
  readonly safeUrl = safeDownloadUrl;
}
