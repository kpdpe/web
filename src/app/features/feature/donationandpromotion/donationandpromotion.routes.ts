import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./donation-features-page/donation-features-page.component').then(
        (component) => component.DonationFeaturesPageComponent,
      ),
  },
  {
    path: 'whitelabel',
    loadComponent: () =>
      import('./newui-whitelabel/newui-whitelabel.component').then(
        (component) => component.NewuiWhitelabelComponent,
      ),
  },
  {
    path: 'campaignmanagement',
    loadComponent: () =>
      import('./newui-campaignmanagement/newui-campaignmanagement.component').then(
        (component) => component.NewuiCampaignmanagementComponent,
      ),
  },
  {
    path: 'donoremprowerment',
    loadComponent: () =>
      import('./newui-donoremprowerment/newui-donoremprowerment.component').then(
        (component) => component.NewuiDonoremprowermentComponent,
      ),
  },
  {
    path: 'pledgedonation',
    loadComponent: () =>
      import('./newui-pledgedonation/newui-pledgedonation.component').then(
        (component) => component.NewuiPledgedonationComponent,
      ),
  },
  {
    path: 'scantodonate',
    loadComponent: () =>
      import('./newui-scantodonate/newui-scantodonate.component').then(
        (component) => component.NewuiScantodonateComponent,
      ),
  },
  {
    path: 'webdonatefeature',
    loadComponent: () =>
      import('./newui-webdonatefeature/newui-webdonatefeature.component').then(
        (component) => component.NewuiWebdonatefeatureComponent,
      ),
  },
  {
    path: 'donorposter',
    loadComponent: () =>
      import('./newui-donarposter/newui-donarposter.component').then(
        (component) => component.NewuiDonarposterComponent,
      ),
  },
  {
    path: 'downloadqrcode',
    loadComponent: () =>
      import('./newui-downloadqrcode/newui-downloadqrcode.component').then(
        (component) => component.NewuiDownloadqrcodeComponent,
      ),
  },
  {
    path: 'sponsordonation',
    loadComponent: () =>
      import('./newui-sponsordonation/newui-sponsordonation.component').then(
        (component) => component.NewuiSponsordonationComponent,
      ),
  },
  {
    path: 'socialmedia',
    loadComponent: () =>
      import('./newui-socialmedia/newui-socialmedia.component').then(
        (component) => component.NewuiSocialmediaComponent,
      ),
  },
];
