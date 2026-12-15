import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { registerLicense } from '@syncfusion/ej2-base';
import { environment } from '../src/environments/environment';
import { MarketingEmailsPage } from '../src/app/features/operations/marketing-emails.page';
import { MarketingEmailsService } from '../src/app/features/operations/marketing-emails.service';
import { OperationsAccessService } from '../src/app/core/auth/operations-access.service';
@Component({selector: 'app-root', imports: [MarketingEmailsPage], templateUrl: './marketing-workflow-fixture.html', styleUrl: './marketing-workflow-fixture.css'})
class MarketingWorkflowFixture {}
registerLicense(environment.syncfusionLicenseKey);
bootstrapApplication(MarketingWorkflowFixture, {providers: [provideHttpClient(), provideRouter([]),
  {provide: OperationsAccessService, useValue: {allowed: () => true}},
  {provide: MarketingEmailsService, useValue: {
    options: async () => ({designed_email_enabled: true, classic_email_enabled: true, html_import_enabled: true, ai_enabled: true, design_library_enabled: true, resources: [], templates: [], senders: [], groups: []}),
    list: async () => ({items: [], next_cursor: null}),
  }},
]}).catch(console.error);
