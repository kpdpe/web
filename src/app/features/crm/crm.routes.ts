import { emailBuilderLeaveGuard } from "../../shared/email-builder/email-builder-leave.guard";
import { Routes } from "@angular/router";
import { authGuard } from "../../core/auth/auth.guard";

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes: Routes = [
  {
    path: "",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-management.page").then((m) => m.CrmManagementPage),
    title: "CRM Contacts | GiveAnywhere",
    data: { crmTab: "contacts" },
  },
  {
    path: "contacts",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-management.page").then((m) => m.CrmManagementPage),
    title: "CRM Contacts | GiveAnywhere",
    data: { crmTab: "contacts" },
  },
  {
    path: "contacts/add",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Add CRM Contact | GiveAnywhere",
    data: { editType: "contact" },
  },
  {
    path: "contacts/edit/:contactid",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Edit CRM Contact | GiveAnywhere",
    data: { editType: "contact" },
  },
  {
    path: "contact-groups",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-management.page").then((m) => m.CrmManagementPage),
    title: "CRM Contact Groups | GiveAnywhere",
    data: { crmTab: "groups" },
  },
  {
    path: "contact-group/add",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Add CRM Contact Group | GiveAnywhere",
    data: { editType: "group" },
  },
  {
    path: "contact-group/edit/:contact_group_id",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Edit CRM Contact Group | GiveAnywhere",
    data: { editType: "group" },
  },
  {
    path: "contacts/:contact_id/contact-groups",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-contact-activity.page").then(
        (m) => m.CrmContactActivityPage,
      ),
    title: "CRM Contact Groups | GiveAnywhere",
    data: { activityType: "groups" },
  },
  {
    path: "contacts/:contact_id/contact-notes",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-contact-activity.page").then(
        (m) => m.CrmContactActivityPage,
      ),
    title: "CRM Contact Notes | GiveAnywhere",
    data: { activityType: "notes" },
  },
  {
    path: "contacts/:contact_id/contact-note/add",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Add CRM Contact Note | GiveAnywhere",
    data: { editType: "note" },
  },
  {
    path: "contacts/:contact_id/contact-note/edit/:donor_contact_note_id",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Edit CRM Contact Note | GiveAnywhere",
    data: { editType: "note" },
  },
  {
    path: "contacts/:contact_id/contact-pledges",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-contact-activity.page").then(
        (m) => m.CrmContactActivityPage,
      ),
    title: "CRM Contact Pledges | GiveAnywhere",
    data: { activityType: "pledges" },
  },
  {
    path: "contacts/:contact_id/contact-pledge/add",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Add CRM Contact Pledge | GiveAnywhere",
    data: { editType: "pledge" },
  },
  {
    path: "contacts/:contact_id/contact-pledge/edit/:donor_pledge_id",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Edit CRM Contact Pledge | GiveAnywhere",
    data: { editType: "pledge" },
  },
  {
    path: "contacts/:contact_id/contact-documents",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-contact-activity.page").then(
        (m) => m.CrmContactActivityPage,
      ),
    title: "CRM Contact Documents | GiveAnywhere",
    data: { activityType: "documents" },
  },
  {
    path: "contacts/:contact_id/contact-document/add",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Add CRM Contact Document | GiveAnywhere",
    data: { editType: "document" },
  },
  {
    path: "contacts/:contact_id/contact-document/edit/:donor_contact_document_id",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Edit CRM Contact Document | GiveAnywhere",
    data: { editType: "document" },
  },
  {
    path: "email-marketing",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-management.page").then((m) => m.CrmManagementPage),
    title: "CRM Email Marketing | GiveAnywhere",
    data: { crmTab: "emailMarketing" },
  },
  {
    path: "socialplatforms",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-outreach.page").then((m) => m.CrmOutreachPage),
    title: "CRM Social Media | GiveAnywhere",
    data: { channel: "social" },
  },
  {
    path: "contacts/:contact_id/text-messages",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-contact-text-messages.component").then(
        (m) => m.CrmContactTextMessagesComponent,
      ),
    title: "Contact Text Messages | GiveAnywhere",
  },
  {
    path: "sms-campaigns",
    redirectTo: "sms",
    pathMatch: "full",
  },
  {
    path: "sms/create",
    canActivate: [authGuard],
    loadComponent: () => import("./sms-send.page").then((m) => m.SmsSendPage),
    title: "Send SMS Text Messaging | GiveAnywhere",
  },
  {
    path: "sms",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-outreach.page").then((m) => m.CrmOutreachPage),
    title: "CRM SMS | GiveAnywhere",
    data: { channel: "sms" },
  },
  {
    path: "email-marketing/from-emails",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-management.page").then((m) => m.CrmManagementPage),
    title: "CRM From Emails | GiveAnywhere",
    data: { crmTab: "fromEmails" },
  },
  {
    path: "email-marketing/from-emails/add",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Add CRM From Email | GiveAnywhere",
    data: { editType: "fromEmail" },
  },
  {
    path: "email-marketing/from-emails/edit/:address_id",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Edit CRM From Email | GiveAnywhere",
    data: { editType: "fromEmail" },
  },
  {
    path: "email-templates",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-management.page").then((m) => m.CrmManagementPage),
    title: "CRM Email Templates | GiveAnywhere",
    data: { crmTab: "templates" },
  },
  {
    path: "email-templates/add",
    canDeactivate: [emailBuilderLeaveGuard],
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Add CRM Email Template | GiveAnywhere",
    data: { editType: "template" },
  },
  {
    path: "email-templates/edit/:emailtemplateid",
    canDeactivate: [emailBuilderLeaveGuard],
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Edit CRM Email Template | GiveAnywhere",
    data: { editType: "template" },
  },
  {
    path: "email/create",
    canDeactivate: [emailBuilderLeaveGuard],
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Create CRM Email | GiveAnywhere",
    data: { editType: "email" },
  },
  {
    path: "email/edit/:id/:type",
    canDeactivate: [emailBuilderLeaveGuard],
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Edit CRM Email | GiveAnywhere",
    data: { editType: "email" },
  },
  {
    path: "contacts/:contact_id/contact-pledge/donate/:donor_pledge_id",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./crm-contact-activity.page").then(
        (m) => m.CrmContactActivityPage,
      ),
    title: "CRM Pledge Donation History | GiveAnywhere",
    data: { activityType: "payments" },
  },
  {
    path: "contacts/:contact_id/contact-pledge/donate/:donor_pledge_id/pledge-donation/add",
    canActivate: [authGuard],
    loadComponent: () => import("./crm-edit.page").then((m) => m.CrmEditPage),
    title: "Add CRM Pledge Donation | GiveAnywhere",
    data: { editType: "payment" },
  },
];
