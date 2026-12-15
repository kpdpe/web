import { DialogUtility } from '@syncfusion/ej2-popups';

export interface ConfirmationLabels {
  title?: string;
  cssClass?: string;
  confirm?: string;
  back?: string;
}

export function confirmAction(content: string, labels: ConfirmationLabels = {}): Promise<boolean> {
  return new Promise(resolve => {
    const dialog = DialogUtility.confirm({
      cssClass: labels.cssClass,
      title: labels.title || 'Confirm action', content: content.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'), showCloseIcon: true, closeOnEscape: true,
      okButton: { text: labels.confirm || 'Confirm', cssClass: 'platform-action-forward', icon: 'bi bi-check2-circle', click: () => { resolve(true); dialog.hide(); } },
      cancelButton: { text: labels.back || 'Cancel', cssClass: labels.back ? 'platform-action-back' : 'platform-action-stop', icon: labels.back ? 'bi bi-arrow-left' : 'bi bi-x-lg', click: () => { resolve(false); dialog.hide(); } },
      close: () => { resolve(false); dialog.destroy(); },
    });
  });
}
