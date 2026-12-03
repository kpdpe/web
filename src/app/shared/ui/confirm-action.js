import { DialogUtility } from '@syncfusion/ej2-popups';
export function confirmAction(content) {
    return new Promise(resolve => {
        const dialog = DialogUtility.confirm({
            title: 'Confirm action', content: content.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'), showCloseIcon: true, closeOnEscape: true,
            okButton: { text: 'Confirm', click: () => { resolve(true); dialog.hide(); } },
            cancelButton: { text: 'Cancel', click: () => { resolve(false); dialog.hide(); } },
            close: () => { resolve(false); dialog.destroy(); },
        });
    });
}
