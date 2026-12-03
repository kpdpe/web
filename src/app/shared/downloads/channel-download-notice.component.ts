import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-channel-download-notice',
  templateUrl: './channel-download-notice.component.html',
  styleUrl: './channel-download-notice.component.css',
})
export class ChannelDownloadNoticeComponent {
  @Input() channel = 'channel';
  @Input() activity = 'transactions';
  @Input() open: boolean | undefined;
  @Input() message = '';

  get text(): string {
    if (this.message) return this.message;
    if (this.open === false) {
      return 'This ' + this.channel + ' is not open. You can download its available materials, but ' +
        this.activity + ' are unavailable until it is opened or reopened. This applies to all download links on this page.';
    }
    return 'You can download available materials even when this ' + this.channel +
      ' is not yet open or is closed. ' + this.activity.charAt(0).toUpperCase() + this.activity.slice(1) +
      ' are available only while it is open. This applies to all download links on this page.';
  }
}
