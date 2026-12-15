import { GuideDialogComponent } from '../../shared/ui/guide-dialog.component';
import { Component, computed, input, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

const videoRoot =
  'https://resources.gogiveanywhere.com/videos/guide-me/';
// Exact video assets from Web origin/develop's shared crm-header template.
const guides: Record<string, readonly { title: string; file: string }[]> = {
  contacts: [
    { title: 'Add CRM contacts', file: '4.%20Contacts%2C%20Add%20CRM%20contacts.mp4' },
    { title: 'Import contacts', file: '5.%20Import%20Contact%20CVS%20files%20only..mp4' },
    { title: 'Export contacts', file: '6.%20Export%20Contacts.mp4' },
    {
      title: 'Download import template',
      file: '7.%20Download%20import%20template.mp4',
    },
  ],
  contact: [{ title: 'Edit contact', file: '8.%20Edit%20CRM%20contact.mp4' }],
  groups: [
    {
      title: 'Contact groups',
      file: '3.%20Contact%20Group%2C%20Add%20contact%20group.mp4',
    },
  ],
  emailMarketing: [{ title: 'Send email', file: '1.%20CRM%20Send%20Email.mp4' }],
  templates: [{ title: 'Email templates', file: '2.%20Add%20Email%20Template.mp4' }],
  notes: [{ title: 'Manage notes', file: '9.%20Manage%20Notes%2C%20Add%20contact%20notes.mp4' }],
  pledges: [
    {
      title: 'Manage pledges',
      file: '10.%20Manage%20pledge%2C%20Add%20contact%20pledge..mp4',
    },
  ],
  documents: [
    {
      title: 'Manage documents',
      file: '11.%20Manage%20Document%2C%20Add%20contact%20document.mp4',
    },
  ],
};
const topicAliases: Record<string, string> = {
  group: 'groups',
  email: 'emailMarketing',
  template: 'templates',
  note: 'notes',
  pledge: 'pledges',
  document: 'documents',
  payment: 'pledges',
  payments: 'pledges',
};

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-crm-guide',
  imports: [ButtonModule, GuideDialogComponent],
  templateUrl: './crm-guide.component.html',
  styleUrl: './crm-guide.component.css',
})
export class CrmGuideComponent {
  readonly topic = input('contacts');
  readonly visible = signal(false);
  readonly guideTopics = computed(() =>
    this.videos().map((video) => ({ title: video.title, steps: [], video: video.url })),
  );
  readonly videos = computed(() =>
    (guides[topicAliases[this.topic()] ?? this.topic()] ?? []).map((video) => ({
      title: video.title,
      url: videoRoot + video.file,
    })),
  );
}
