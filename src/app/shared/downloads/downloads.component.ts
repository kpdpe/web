import { PosterEditorComponent } from '../poster/poster-editor.component';
import { ChannelDownloadNoticeComponent } from './channel-download-notice.component';
import { Component, Input, Output, EventEmitter } from '@angular/core';

import { DownloadCardComponent } from './download-card.component';

@Component({
  selector: 'app-newui-downloads',
  imports: [PosterEditorComponent, ChannelDownloadNoticeComponent, DownloadCardComponent],
  templateUrl: './downloads.component.html',
  styleUrl: './downloads.component.css',
})
export class DownloadsComponent {
  @Input() showHeading = true;
  @Input() notice: string = '';
  @Input() busy: boolean = false;
  @Input() generalFund: boolean = false;
  @Input() generalFundId = '';
  @Output() readonly downloadRequested = new EventEmitter<{
    eventType: string;
    resultType: 'poster' | 'qrcode' | 'donate_button' | 'iframe';
  }>();
}
