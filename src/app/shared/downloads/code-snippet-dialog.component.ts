import { copyCodeSnippet } from './code-snippet-clipboard';
import { Component, inject, input, output, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AssetDownloadService } from './asset-download.service';

export interface DownloadSnippet {
  readonly code: string;
  readonly filename: string;
}

@Component({
  selector: 'app-code-snippet-dialog',
  imports: [DialogModule, ButtonModule, TextBoxModule],
  templateUrl: './code-snippet-dialog.component.html',
  styleUrl: './code-snippet-dialog.component.css',
})
export class CodeSnippetDialogComponent {
  readonly snippet = input.required<DownloadSnippet>();
  readonly closed = output<void>();
  readonly message = signal('');
  readonly copying = signal(false);
  private readonly downloads = inject(AssetDownloadService);

  async copy(): Promise<void> {
    await copyCodeSnippet({
      code: this.snippet().code,
      copying: this.copying,
      current: () => true,
      status: (_type, message) => this.message.set(message),
      failureMessage: 'Unable to copy automatically. Select the code below and copy it manually.',
    });
  }

  download(): void {
    try {
      this.downloads.saveHtml(this.snippet().code, this.snippet().filename);
      this.message.set('HTML download started.');
    } catch {
      this.message.set('Unable to download the code. You can still copy it from this dialog.');
    }
  }
}
