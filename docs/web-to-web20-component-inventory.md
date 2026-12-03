# Current component inventory

Latest local pass (September 27 UTC): 235 source mappings; 153 Not inspected; 68 Implemented/verification pending; 10 Partially implemented; 1 reviewed/unmounted; 3 source-defect recoveries. Structural scan: 162 target production components, zero errors. Counts below are historical unless superseded here. See component-visual-reconciliation-2026-09-27.md. No exhaustive visual or runtime certification.

Latest review totals:235 source entries;155 Not inspected;66 Implemented/verification pending;10 Partially implemented;1 Reviewed/unmounted source component;3 Source defect/recovery. Two callback-related entries updated with evidence in provider-visual-reconciliation.md. No new full-parity certification. Target HEAD inspected this pass:7b5a08f81144800de8d0eef2059070fc696f267a; baseline below is historical.

Source reference: `11654ff19bbcde3f87a2e5565f4b336d122040fb` (origin/develop). Target HEAD: `57990d07bd99ce44c008d0a853ed8021b51866f4`.

235 source component classes; 161 target component classes. Counts use TypeScript class decorators, not filenames.

Name/selector matches below are candidates only. All workflows remain subject to source tracing and verification. No candidate does not establish missing behavior.

| Source class | Source file | Target candidates | Status |
|---|---|---|---|
| AppComponent | src/app/app.component.ts | src/app/app.ts#App | Not inspected |
| ReadMoreComponent | src/app/common/read-more/read-more.component.ts | src/app/shared/ui/read-more.component.ts#ReadMoreComponent | Implemented; verification pending |
| BillingComponent | src/app/components-new/billing/billing.component.ts | src/app/features/my-account/billing.component.ts#BillingComponent | Implemented; verification pending |
| HeaderComponent | src/app/components-new/header/header.component.ts |  | Not inspected |
| ProfileComponent | src/app/components-new/profile/profile.component.ts |  | Not inspected |
| StripeAccountOnboardComponent | src/app/components-new/stripe-account-onboard/stripe-account-onboard.component.ts | Hosted onboarding differs; no source route/template caller found | Reviewed; unmounted source component |
| AddBankComponent | src/app/components/add-bank/add-bank.component.ts |  | Partially implemented |
| AddCardComponent | src/app/components/add-card/add-card.component.ts |  | Not inspected |
| ConfirmPaymentComponent | src/app/components/confirm-payment/confirm-payment.component.ts | src/app/features/individual/confirm-payment.component.ts#ConfirmPaymentComponent | Implemented; verification pending |
| IndividualHistoryComponent | src/app/components/individual-dashboard/individual-history/individual-history.component.ts |  | Not inspected |
| NewuiIndividualTrackDonationComponent | src/app/components/individual-dashboard/newui-individual-track-donation/newui-individual-track-donation.component.ts | src/app/features/individual/newui-individual-track-donation.component.ts#NewuiIndividualTrackDonationComponent | Not inspected |
| NewuiIndividualAddnewdonationPledgeComponent | src/app/components/individual-dashboard/newui-pledge-donation/newui-individual-addnewdonation-pledge/newui-individual-addnewdonation-pledge.component.ts |  | Source defect; recovery implemented |
| NewuiPledgeDonationComponent | src/app/components/individual-dashboard/newui-pledge-donation/newui-pledge-donation.component.ts |  | Source defect; recovery implemented |
| AddEditRaffleComponent | src/app/components/raffle/add-edit-raffle/add-edit-raffle.component.ts |  | Not inspected |
| OrdersComponent | src/app/components/raffle/orders/orders.component.ts |  | Not inspected |
| AddEditPrizeComponent | src/app/components/raffle/prizes/add-edit-prize/add-edit-prize.component.ts |  | Not inspected |
| PrizesComponent | src/app/components/raffle/prizes/prizes.component.ts |  | Not inspected |
| RaffleDrawingComponent | src/app/components/raffle/raffle-drawing/raffle-drawing.component.ts |  | Not inspected |
| RaffleComponent | src/app/components/raffle/raffle.component.ts |  | Not inspected |
| WinnerDetailComponent | src/app/components/raffle/winners/winner-detail/winner-detail.component.ts |  | Not inspected |
| WinnersComponent | src/app/components/raffle/winners/winners.component.ts |  | Not inspected |
| SponsorNonproitComponent | src/app/components/sponsor-nonproit/sponsor-nonproit.component.ts |  | Implemented; verification pending |
| SponsorComponent | src/app/components/sponsor/sponsor.component.ts | src/app/features/sponsor/sponsor.component.ts#SponsorComponent | Implemented; verification pending |
| AddEditStaffMemberComponent | src/app/components/staff-member/add-edit-staff-member/add-edit-staff-member.component.ts |  | Not inspected |
| StaffMemberComponent | src/app/components/staff-member/staff-member.component.ts |  | Not inspected |
| VerifyBankAccountComponent | src/app/components/verify-bank-account/verify-bank-account.component.ts | src/app/features/individual/verify-bank-account.component.ts#VerifyBankAccountComponent | Partially implemented |
| WhiteLabelPledgeSignupSigninComponent | src/app/components/white-label-pledge-signup-signin/white-label-pledge-signup-signin.component.ts |  | Implemented; verification pending |
| WhiteLabelRecurringSignupSigninComponent | src/app/components/white-label-recurring-signup-signin/white-label-recurring-signup-signin.component.ts |  | Implemented; verification pending |
| MessageInboxComponent | src/app/pages/components/account/message-inbox/message-inbox.component.ts |  | Not inspected |
| NewuiChangepasswordComponent | src/app/pages/components/account/newui-changepassword/newui-changepassword.component.ts |  | Not inspected |
| OrganizationProfileComponent | src/app/pages/components/account/organization-profile/organization-profile.component.ts |  | Not inspected |
| PaymentActivitiesComponent | src/app/pages/components/account/payment-activities/payment-activities.component.ts |  | Not inspected |
| ProfileComponent | src/app/pages/components/account/profile/profile.component.ts |  | Not inspected |
| SocialCallbackComponent | src/app/pages/components/account/social-callback/social-callback.component.ts | src/app/features/crm/social-callback.component.ts | Implemented; verification pending |
| SocialplatformsComponent | src/app/pages/components/account/socialplatforms/socialplatforms.component.ts |  | Not inspected |
| SubscriptionComponent | src/app/pages/components/account/subscription/subscription.component.ts |  | Not inspected |
| AddOutsideContributionComponent | src/app/pages/components/add-outside-contribution/add-outside-contribution.component.ts |  | Not inspected |
| AiAssistantComponent | src/app/pages/components/ai-assistant/ai-assistant.component.ts |  | Not inspected |
| CampaignComponent | src/app/pages/components/ai-assistant/journey/campaign/campaign.component.ts |  | Not inspected |
| EditComponent | src/app/pages/components/ai-assistant/journey/edit/edit.component.ts |  | Not inspected |
| EventComponent | src/app/pages/components/ai-assistant/journey/event/event.component.ts |  | Not inspected |
| PerformanceOverviewComponent | src/app/pages/components/ai-assistant/performance-overview/performance-overview.component.ts |  | Not inspected |
| NewuiAuctionAddEditComponent | src/app/pages/components/auction/newui-auction-add-edit/newui-auction-add-edit.component.ts |  | Not inspected |
| NewuiAuctionitemAddEditComponent | src/app/pages/components/auction/newui-auctionitem-add-edit/newui-auctionitem-add-edit.component.ts |  | Not inspected |
| NewuiAuctionitemComponent | src/app/pages/components/auction/newui-auctionitem/newui-auctionitem.component.ts |  | Partially implemented |
| NewuiAuctionmanagementComponent | src/app/pages/components/auction/newui-auctionmanagement/newui-auctionmanagement.component.ts |  | Not inspected |
| NewuiAuctionwinnerComponent | src/app/pages/components/auction/newui-auctionwinner/newui-auctionwinner.component.ts |  | Not inspected |
| EincheckComponent | src/app/pages/components/auth/eincheck/eincheck.component.ts | src/app/features/auth/ein-check.component.ts#EinCheckComponent | Implemented; verification pending |
| NewuiForgotPasswordComponent | src/app/pages/components/auth/newui-forgot-password/newui-forgot-password.component.ts |  | Not inspected |
| NewuiLoginComponent | src/app/pages/components/auth/newui-login/newui-login.component.ts |  | Not inspected |
| NewuiOtpComponent | src/app/pages/components/auth/newui-otp/newui-otp.component.ts | src/app/features/auth/email-verification.component.ts#EmailVerificationComponent | Partially implemented |
| NewuiUpdatepasswordComponent | src/app/pages/components/auth/newui-updatepassword/newui-updatepassword.component.ts |  | Not inspected |
| NewuiCampaignComponent | src/app/pages/components/campaign/newui-campaign/newui-campaign.component.ts |  | Not inspected |
| NewuiCampaignlistComponent | src/app/pages/components/campaign/newui-campaignlist/newui-campaignlist.component.ts | src/app/features/campaign/campaign-list.page.ts | Implemented; verification pending |
| SetupIntakePageComponent | src/app/pages/components/campaign/setup-intake-page/setup-intake-page.component.ts |  | Not inspected |
| CancelSchedulePaymentComponent | src/app/pages/components/cancel-schedule-payment/cancel-schedule-payment.component.ts |  | Not inspected |
| AddEditClassComponent | src/app/pages/components/class/add-edit-class/add-edit-class.component.ts |  | Not inspected |
| ClassAdmissionComponent | src/app/pages/components/class/class-admission/class-admission.component.ts |  | Not inspected |
| ClassEnrollmentComponent | src/app/pages/components/class/class-enrollment/class-enrollment.component.ts |  | Not inspected |
| ClassNotificationmanagementComponent | src/app/pages/components/class/class-notificationmanagement/class-notificationmanagement.component.ts |  | Not inspected |
| ClassScheduledpickupsComponent | src/app/pages/components/class/class-scheduledpickups/class-scheduledpickups.component.ts |  | Not inspected |
| PickupDetailsComponent | src/app/pages/components/class/class-scheduledpickups/pickup-details/pickup-details.component.ts |  | Not inspected |
| ClassServiceprovidersComponent | src/app/pages/components/class/class-serviceproviders/class-serviceproviders.component.ts |  | Not inspected |
| ClassTransportationserviceComponent | src/app/pages/components/class/class-transportationservice/class-transportationservice.component.ts |  | Not inspected |
| ClasslistComponent | src/app/pages/components/class/classlist/classlist.component.ts |  | Not inspected |
| ClassOrderUpdateComponent | src/app/pages/components/class/order/class-order-update/class-order-update.component.ts |  | Not inspected |
| OrderComponent | src/app/pages/components/class/order/order.component.ts |  | Not inspected |
| CommunityImagesComponent | src/app/pages/components/community/community-images/community-images.component.ts |  | Not inspected |
| CommunityMemberAcceptComponent | src/app/pages/components/community/community-members/community-member-accept/community-member-accept.component.ts |  | Implemented; verification pending |
| CommunityMembersComponent | src/app/pages/components/community/community-members/community-members.component.ts |  | Not inspected |
| CommunitySpotlightComponent | src/app/pages/components/community/community-spotlight/community-spotlight.component.ts |  | Not inspected |
| CommunityVideosComponent | src/app/pages/components/community/community-videos/community-videos.component.ts |  | Not inspected |
| CommunityComponent | src/app/pages/components/community/community.component.ts |  | Not inspected |
| CrmBulkEmailComponent | src/app/pages/components/crm/crm-bulk-email/crm-bulk-email.component.ts |  | Not inspected |
| AddEditCrmFromEmailComponent | src/app/pages/components/crm/crm-bulk-email/crm-from-emails/add-edit-crm-from-email/add-edit-crm-from-email.component.ts |  | Not inspected |
| CrmFromEmailsComponent | src/app/pages/components/crm/crm-bulk-email/crm-from-emails/crm-from-emails.component.ts |  | Not inspected |
| AddEditEmailTemplatesComponent | src/app/pages/components/crm/crm-bulk-email/email-templates/add-edit-email-templates/add-edit-email-templates.component.ts |  | Implemented; verification pending |
| EmailTemplatesComponent | src/app/pages/components/crm/crm-bulk-email/email-templates/email-templates.component.ts |  | Not inspected |
| AddEditCreateEmailComponent | src/app/pages/components/crm/crm-bulk-email/email/add-edit-create-email/add-edit-create-email.component.ts |  | Implemented; verification pending |
| AddEditCrmContactComponent | src/app/pages/components/crm/crm-contacts/add-edit-crm-contact/add-edit-crm-contact.component.ts |  | Not inspected |
| AddEditCrmContactDocumentComponent | src/app/pages/components/crm/crm-contacts/crm-contact-documents/add-edit-crm-contact-document/add-edit-crm-contact-document.component.ts |  | Not inspected |
| CrmContactDocumentsComponent | src/app/pages/components/crm/crm-contacts/crm-contact-documents/crm-contact-documents.component.ts |  | Not inspected |
| AddEditCrmContactGroupComponent | src/app/pages/components/crm/crm-contacts/crm-contact-groups/add-edit-crm-contact-group/add-edit-crm-contact-group.component.ts |  | Not inspected |
| CrmContactGroupsComponent | src/app/pages/components/crm/crm-contacts/crm-contact-groups/crm-contact-groups.component.ts |  | Not inspected |
| AddEditCrmContactNoteComponent | src/app/pages/components/crm/crm-contacts/crm-contact-notes/add-edit-crm-contact-note/add-edit-crm-contact-note.component.ts |  | Not inspected |
| CrmContactNotesComponent | src/app/pages/components/crm/crm-contacts/crm-contact-notes/crm-contact-notes.component.ts |  | Not inspected |
| AddEditCrmContactPledgeComponent | src/app/pages/components/crm/crm-contacts/crm-contact-pledges/add-edit-crm-contact-pledge/add-edit-crm-contact-pledge.component.ts |  | Not inspected |
| CrmContactPledgesComponent | src/app/pages/components/crm/crm-contacts/crm-contact-pledges/crm-contact-pledges.component.ts |  | Not inspected |
| CrmContactsComponent | src/app/pages/components/crm/crm-contacts/crm-contacts.component.ts |  | Not inspected |
| CrmHeaderComponent | src/app/pages/components/crm/crm-header/crm-header.component.ts |  | Not inspected |
| NewuiAddNewdonationPledgeComponent | src/app/pages/components/crm/newui-add-newdonation-pledge/newui-add-newdonation-pledge.component.ts |  | Not inspected |
| NewuiPledgedonationHistoryComponent | src/app/pages/components/crm/newui-pledgedonation-history/newui-pledgedonation-history.component.ts |  | Not inspected |
| AddEditEventComponent | src/app/pages/components/events/add-edit-event/add-edit-event.component.ts |  | Not inspected |
| AddEditAttributeComponent | src/app/pages/components/events/attributes/add-edit-attribute/add-edit-attribute.component.ts |  | Not inspected |
| AttributesComponent | src/app/pages/components/events/attributes/attributes.component.ts |  | Not inspected |
| EventsComponent | src/app/pages/components/events/events.component.ts |  | Not inspected |
| AddEditSponsorshipPackageComponent | src/app/pages/components/events/manage-sponsorship-packages/add-edit-sponsorship-package/add-edit-sponsorship-package.component.ts |  | Not inspected |
| SponsorshipPackagesComponent | src/app/pages/components/events/manage-sponsorship-packages/sponsorship-packages/sponsorship-packages.component.ts | src/app/shared/sponsorship/sponsorship-packages.component.ts#SponsorshipPackagesComponent | Not inspected |
| OrderUpdateComponent | src/app/pages/components/events/orders/order-update/order-update.component.ts |  | Not inspected |
| OrdersComponent | src/app/pages/components/events/orders/orders.component.ts |  | Not inspected |
| AddEditPriceCategoryComponent | src/app/pages/components/events/price-categories/add-edit-price-category/add-edit-price-category.component.ts |  | Not inspected |
| PriceCategoriesComponent | src/app/pages/components/events/price-categories/price-categories.component.ts |  | Not inspected |
| TicketStatusComponent | src/app/pages/components/events/ticket-status/ticket-status.component.ts |  | Not inspected |
| AddEditTicketTypeComponent | src/app/pages/components/events/ticket-types/add-edit-ticket-type/add-edit-ticket-type.component.ts |  | Not inspected |
| TicketTypesComponent | src/app/pages/components/events/ticket-types/ticket-types.component.ts |  | Not inspected |
| NewuiRecurringdonationComponent | src/app/pages/components/feature-pages/newui-recurringdonation/newui-recurringdonation.component.ts | src/app/features/feature-pages/newui-recurringdonation/newui-recurringdonation.component.ts#NewuiRecurringdonationComponent | Implemented; verification pending |
| BackOfficeFeaturesPageComponent | src/app/pages/components/feature/backoffice/back-office-features-page/back-office-features-page.component.ts | src/app/features/feature/backoffice/back-office-features-page/back-office-features-page.component.ts#BackOfficeFeaturesPageComponent | Implemented; verification pending |
| NewuiCrmComponent | src/app/pages/components/feature/backoffice/newui-crm/newui-crm.component.ts | src/app/features/feature/backoffice/newui-crm/newui-crm.component.ts#NewuiCrmComponent | Implemented; verification pending |
| NewuiNearrealtimeComponent | src/app/pages/components/feature/backoffice/newui-nearrealtime/newui-nearrealtime.component.ts | src/app/features/feature/backoffice/newui-nearrealtime/newui-nearrealtime.component.ts#NewuiNearrealtimeComponent | Implemented; verification pending |
| NewuiStaffMemberComponent | src/app/pages/components/feature/backoffice/newui-staff-member/newui-staff-member.component.ts | src/app/features/feature/backoffice/newui-staff-member/newui-staff-member.component.ts#NewuiStaffMemberComponent | Implemented; verification pending |
| DonationFeaturesPageComponent | src/app/pages/components/feature/donationandpromotion/donation-features-page/donation-features-page.component.ts | src/app/features/feature/donationandpromotion/donation-features-page/donation-features-page.component.ts#DonationFeaturesPageComponent | Implemented; verification pending |
| NewuiCampaignmanagementComponent | src/app/pages/components/feature/donationandpromotion/newui-campaignmanagement/newui-campaignmanagement.component.ts | src/app/features/feature/donationandpromotion/newui-campaignmanagement/newui-campaignmanagement.component.ts#NewuiCampaignmanagementComponent | Implemented; verification pending |
| NewuiDonarposterComponent | src/app/pages/components/feature/donationandpromotion/newui-donarposter/newui-donarposter.component.ts | src/app/features/feature/donationandpromotion/newui-donarposter/newui-donarposter.component.ts#NewuiDonarposterComponent | Implemented; verification pending |
| NewuiDonoremprowermentComponent | src/app/pages/components/feature/donationandpromotion/newui-donoremprowerment/newui-donoremprowerment.component.ts | src/app/features/feature/donationandpromotion/newui-donoremprowerment/newui-donoremprowerment.component.ts#NewuiDonoremprowermentComponent | Implemented; verification pending |
| NewuiDownloadqrcodeComponent | src/app/pages/components/feature/donationandpromotion/newui-downloadqrcode/newui-downloadqrcode.component.ts | src/app/features/feature/donationandpromotion/newui-downloadqrcode/newui-downloadqrcode.component.ts#NewuiDownloadqrcodeComponent | Implemented; verification pending |
| NewuiPledgedonationComponent | src/app/pages/components/feature/donationandpromotion/newui-pledgedonation/newui-pledgedonation.component.ts | src/app/features/feature/donationandpromotion/newui-pledgedonation/newui-pledgedonation.component.ts#NewuiPledgedonationComponent | Implemented; verification pending |
| NewuiScantodonateComponent | src/app/pages/components/feature/donationandpromotion/newui-scantodonate/newui-scantodonate.component.ts | src/app/features/feature/donationandpromotion/newui-scantodonate/newui-scantodonate.component.ts#NewuiScantodonateComponent | Implemented; verification pending |
| NewuiSocialmediaComponent | src/app/pages/components/feature/donationandpromotion/newui-socialmedia/newui-socialmedia.component.ts | src/app/features/feature/donationandpromotion/newui-socialmedia/newui-socialmedia.component.ts#NewuiSocialmediaComponent | Implemented; verification pending |
| NewuiSponsordonationComponent | src/app/pages/components/feature/donationandpromotion/newui-sponsordonation/newui-sponsordonation.component.ts | src/app/features/feature/donationandpromotion/newui-sponsordonation/newui-sponsordonation.component.ts#NewuiSponsordonationComponent | Implemented; verification pending |
| NewuiWebdonatefeatureComponent | src/app/pages/components/feature/donationandpromotion/newui-webdonatefeature/newui-webdonatefeature.component.ts | src/app/features/feature/donationandpromotion/newui-webdonatefeature/newui-webdonatefeature.component.ts#NewuiWebdonatefeatureComponent | Implemented; verification pending |
| NewuiWhitelabelComponent | src/app/pages/components/feature/donationandpromotion/newui-whitelabel/newui-whitelabel.component.ts | src/app/features/feature/donationandpromotion/newui-whitelabel/newui-whitelabel.component.ts#NewuiWhitelabelComponent | Implemented; verification pending |
| NewuiAuctionComponent | src/app/pages/components/feature/revenuechannel/newui-auction/newui-auction.component.ts | src/app/features/feature/revenuechannel/newui-auction/newui-auction.component.ts#NewuiAuctionComponent | Implemented; verification pending |
| NewuiClassComponent | src/app/pages/components/feature/revenuechannel/newui-class/newui-class.component.ts | src/app/features/feature/revenuechannel/newui-class/newui-class.component.ts#NewuiClassComponent; src/app/features/solutions/revenuechannel/newui-class/newui-class.component.ts#NewuiClassComponent | Implemented; verification pending |
| NewuiDonationstoreComponent | src/app/pages/components/feature/revenuechannel/newui-donationstore/newui-donationstore.component.ts | src/app/features/feature/revenuechannel/newui-donationstore/newui-donationstore.component.ts#NewuiDonationstoreComponent | Implemented; verification pending |
| NewuiEventComponent | src/app/pages/components/feature/revenuechannel/newui-event/newui-event.component.ts | src/app/features/feature/revenuechannel/newui-event/newui-event.component.ts#NewuiEventComponent | Implemented; verification pending |
| NewuiRaffleComponent | src/app/pages/components/feature/revenuechannel/newui-raffle/newui-raffle.component.ts | src/app/features/feature/revenuechannel/newui-raffle/newui-raffle.component.ts#NewuiRaffleComponent | Implemented; verification pending |
| RevenueChannelsFeaturesPageComponent | src/app/pages/components/feature/revenuechannel/revenue-channels-features-page/revenue-channels-features-page.component.ts | src/app/features/feature/revenuechannel/revenue-channels-features-page/revenue-channels-features-page.component.ts#RevenueChannelsFeaturesPageComponent | Implemented; verification pending |
| ReferralProgramComponent | src/app/pages/components/incentives/referral-program/referral-program.component.ts |  | Not inspected |
| RewardEligibilityComponent | src/app/pages/components/incentives/reward-eligibility/reward-eligibility.component.ts | src/app/features/individual/reward-eligibility.component.ts#RewardEligibilityComponent | Not inspected |
| DashboardComponent | src/app/pages/components/individual/dashboard/dashboard.component.ts |  | Not inspected |
| DonateComponent | src/app/pages/components/individual/donate/donate.component.ts |  | Not inspected |
| IndividualTeamAddEditComponent | src/app/pages/components/individual/manage-sponsorship/individual-team-add-edit/individual-team-add-edit.component.ts |  | Not inspected |
| SponsorDownloadsComponent | src/app/pages/components/individual/manage-sponsorship/sponsor-downloads/sponsor-downloads.component.ts |  | Not inspected |
| SponsorFormComponent | src/app/pages/components/individual/manage-sponsorship/sponsor-form/sponsor-form.component.ts |  | Not inspected |
| SponsorTeamFundraisingComponent | src/app/pages/components/individual/manage-sponsorship/sponsor-team-fundraising/sponsor-team-fundraising.component.ts | src/app/features/individual/sponsor-team-fundraising.component.ts#SponsorTeamFundraisingComponent | Implemented; verification pending |
| NewuiIndividualPledgeDonationComponent | src/app/pages/components/individual/newui-individual-pledge-donation/newui-individual-pledge-donation.component.ts | src/app/features/individual/newui-individual-pledge-donation.component.ts#NewuiIndividualPledgeDonationComponent | Not inspected |
| NewuiIndividualRecurringDonationsComponent | src/app/pages/components/individual/newui-individual-recurring-donations/newui-individual-recurring-donations.component.ts | src/app/features/individual/newui-individual-recurring-donations.component.ts#NewuiIndividualRecurringDonationsComponent | Not inspected |
| NewuiIndividualSponsorTrackingComponent | src/app/pages/components/individual/newui-individual-sponsor-tracking/newui-individual-sponsor-tracking.component.ts | src/app/features/individual/newui-individual-sponsor-tracking.component.ts#NewuiIndividualSponsorTrackingComponent | Not inspected |
| NewuiIndividualTrackDonationComponent | src/app/pages/components/individual/newui-individual-track-donation/newui-individual-track-donation.component.ts | src/app/features/individual/newui-individual-track-donation.component.ts#NewuiIndividualTrackDonationComponent | Not inspected |
| PaymentSourcesComponent | src/app/pages/components/individual/payment-sources/payment-sources.component.ts | src/app/features/individual/payment-sources.component.ts#PaymentSourcesComponent | Not inspected |
| IndividualPledgeGiveSetupComponent | src/app/pages/components/individual/white-label-support/individual-pledge-give-setup/individual-pledge-give-setup.component.ts |  | Not inspected |
| IndividualRecuringGiveSetupComponent | src/app/pages/components/individual/white-label-support/individual-recuring-give-setup/individual-recuring-give-setup.component.ts |  | Not inspected |
| NewuiAboutusComponent | src/app/pages/components/newui-aboutus/newui-aboutus.component.ts |  | Not inspected |
| NewuiContactusComponent | src/app/pages/components/newui-contactus/newui-contactus.component.ts |  | Not inspected |
| NewuiDashboardComponent | src/app/pages/components/newui-dashboard/newui-dashboard.component.ts | src/app/features/management/management-console.page.ts#ManagementConsolePage | Partially implemented |
| NewuiFooterComponent | src/app/pages/components/newui-footer/newui-footer.component.ts |  | Not inspected |
| NewuiHeaderComponent | src/app/pages/components/newui-header/newui-header.component.ts |  | Not inspected |
| JoinCommunityComponent | src/app/pages/components/newui-home-page-configuration/join-community/join-community.component.ts |  | Not inspected |
| NewuiHomePageConfigurationComponent | src/app/pages/components/newui-home-page-configuration/newui-home-page-configuration.component.ts |  | Not inspected |
| NewuiHomeComponent | src/app/pages/components/newui-home/newui-home.component.ts |  | Not inspected |
| NewuiIndividualPledgeDonateAddComponent | src/app/pages/components/newui-individual-pledge-donate-add/newui-individual-pledge-donate-add.component.ts |  | Source defect; recovery implemented |
| NewuiIndividualPledgeDonationHistoryComponent | src/app/pages/components/newui-individual-pledge-donation-history/newui-individual-pledge-donation-history.component.ts |  | Not inspected |
| NewsubscriptionPlanComponent | src/app/pages/components/newui-pricing/newsubscription-plan/newsubscription-plan.component.ts |  | Partially implemented |
| NewuiPricingComponent | src/app/pages/components/newui-pricing/newui-pricing.component.ts | src/app/features/pricing/pricing.page.ts | Partially implemented |
| NewuiPrivacypolicyComponent | src/app/pages/components/newui-privacypolicy/newui-privacypolicy.component.ts |  | Not inspected |
| IndividualStripePrivacyComponent | src/app/pages/components/newui-signup/individual-stripe-privacy/individual-stripe-privacy.component.ts |  | Not inspected |
| NewuiIndividualSignupComponent | src/app/pages/components/newui-signup/newui-individual-signup/newui-individual-signup.component.ts |  | Implemented; verification pending |
| NewuiOrganizationSignupComponent | src/app/pages/components/newui-signup/newui-organization-signup/newui-organization-signup.component.ts |  | Implemented; verification pending |
| NewuiSignupComponent | src/app/pages/components/newui-signup/newui-signup.component.ts |  | Not inspected |
| NonprofitInfoComponent | src/app/pages/components/newui-signup/nonprofit-info/nonprofit-info.component.ts | src/app/features/auth/nonprofit-info.component.ts#NonprofitInfoComponent | Implemented; verification pending |
| StripePrivacyComponent | src/app/pages/components/newui-signup/stripe-privacy/stripe-privacy.component.ts |  | Not inspected |
| StripeVerificationComponent | src/app/pages/components/newui-signup/stripe-verification/stripe-verification.component.ts | src/app/features/auth/stripe-verification.component.ts#StripeVerificationComponent | Implemented; verification pending |
| StripeComponent | src/app/pages/components/newui-signup/stripe/stripe.component.ts | src/app/features/auth/account-onboarding.component.ts#AccountOnboardingComponent | Implemented; verification pending |
| UploadDeterminationLetterComponent | src/app/pages/components/newui-signup/upload-determination-letter/upload-determination-letter.component.ts | src/app/features/auth/upload-determination-letter.component.ts#UploadDeterminationLetterComponent | Implemented; verification pending |
| NewuiTermsconditionComponent | src/app/pages/components/newui-termscondition/newui-termscondition.component.ts |  | Not inspected |
| AddEditSpotlightComponent | src/app/pages/components/operations/Spotlight/add-edit-spotlight/add-edit-spotlight.component.ts |  | Not inspected |
| SpotlightlistComponent | src/app/pages/components/operations/Spotlight/spotlightlist/spotlightlist.component.ts |  | Not inspected |
| AddEditRefferralProgramComponent | src/app/pages/components/operations/add-edit-refferral-program/add-edit-refferral-program.component.ts |  | Not inspected |
| OperationsComponent | src/app/pages/components/operations/operations.component.ts | src/app/features/operations/operations.page.ts#OperationsPage | Not inspected |
| RefferralProgramlistComponent | src/app/pages/components/operations/refferral-programlist/refferral-programlist.component.ts |  | Not inspected |
| BecomePartnerComponent | src/app/pages/components/partners/become-partner/become-partner.component.ts | src/app/features/partners/become-partner.component.ts#BecomePartnerComponent | Implemented; verification pending |
| PartnershipProgramComponent | src/app/pages/components/partners/partnership-program/partnership-program.component.ts | src/app/features/partners/partnership-program.component.ts#PartnershipProgramComponent | Implemented; verification pending |
| WhypartnerComponent | src/app/pages/components/partners/whypartner/whypartner.component.ts | src/app/features/partners/whypartner.component.ts#WhypartnerComponent | Implemented; verification pending |
| HomePagePersonalizationComponent | src/app/pages/components/personalization/home-page-personalization/home-page-personalization.component.ts |  | Not inspected |
| AddEditRaffleComponent | src/app/pages/components/raffle/add-edit-raffle/add-edit-raffle.component.ts |  | Not inspected |
| AddEditPrizeComponent | src/app/pages/components/raffle/prizes/add-edit-prize/add-edit-prize.component.ts |  | Not inspected |
| PrizesComponent | src/app/pages/components/raffle/prizes/prizes.component.ts |  | Not inspected |
| RaffleDrawingComponent | src/app/pages/components/raffle/raffle-drawing/raffle-drawing.component.ts |  | Not inspected |
| RaffleComponent | src/app/pages/components/raffle/raffle.component.ts |  | Not inspected |
| WinnerDetailComponent | src/app/pages/components/raffle/winners/winner-detail/winner-detail.component.ts |  | Not inspected |
| WinnersComponent | src/app/pages/components/raffle/winners/winners.component.ts |  | Not inspected |
| RedirectComponent | src/app/pages/components/redirect/redirect.component.ts |  | Implemented; verification pending |
| NewuiReportsCampaignSummaryComponent | src/app/pages/components/reports/newui-reports-campaign-summary/newui-reports-campaign-summary.component.ts |  | Implemented; verification pending |
| NewuiReportsDonorSummaryComponent | src/app/pages/components/reports/newui-reports-donor-summary/newui-reports-donor-summary.component.ts |  | Implemented; verification pending |
| NewuiReportsNewDonorListComponent | src/app/pages/components/reports/newui-reports-new-donor-list/newui-reports-new-donor-list.component.ts |  | Implemented; verification pending |
| CrmComponent | src/app/pages/components/reports/newui-reports/crm/crm.component.ts |  | Not inspected |
| NewuiReportsComponent | src/app/pages/components/reports/newui-reports/newui-reports.component.ts |  | Partially implemented |
| NewuiCrmsolutionComponent | src/app/pages/components/solutions/backoffice/newui-crmsolution/newui-crmsolution.component.ts | src/app/features/solutions/backoffice/newui-crmsolution/newui-crmsolution.component.ts#NewuiCrmsolutionComponent | Implemented; verification pending |
| NewuiDownloadComponent | src/app/pages/components/solutions/backoffice/newui-download/newui-download.component.ts | src/app/features/solutions/backoffice/newui-download/newui-download.component.ts#NewuiDownloadComponent | Implemented; verification pending |
| NewuiOrgaccountfeaturesComponent | src/app/pages/components/solutions/backoffice/newui-orgaccountfeatures/newui-orgaccountfeatures.component.ts | src/app/features/solutions/backoffice/newui-orgaccountfeatures/newui-orgaccountfeatures.component.ts#NewuiOrgaccountfeaturesComponent | Implemented; verification pending |
| NewuiUsingreportComponent | src/app/pages/components/solutions/backoffice/newui-usingreport/newui-usingreport.component.ts | src/app/features/solutions/backoffice/newui-usingreport/newui-usingreport.component.ts#NewuiUsingreportComponent | Implemented; verification pending |
| NewuiCampaignscreateComponent | src/app/pages/components/solutions/donationpages/newui-campaignscreate/newui-campaignscreate.component.ts | src/app/features/solutions/donationpages/newui-campaignscreate/newui-campaignscreate.component.ts#NewuiCampaignscreateComponent | Implemented; verification pending |
| NewuiHomepageSolutionComponent | src/app/pages/components/solutions/donationpages/newui-homepage-solution/newui-homepage-solution.component.ts | src/app/features/solutions/donationpages/newui-homepage-solution/newui-homepage-solution.component.ts#NewuiHomepageSolutionComponent | Implemented; verification pending |
| NewuiIndividualSolutionComponent | src/app/pages/components/solutions/individualdonor/newui-individual-solution/newui-individual-solution.component.ts | src/app/features/solutions/individualdonor/newui-individual-solution/newui-individual-solution.component.ts#NewuiIndividualSolutionComponent | Implemented; verification pending |
| NewuiAuctioncreateComponent | src/app/pages/components/solutions/revenuechannel/newui-auctioncreate/newui-auctioncreate.component.ts | src/app/features/solutions/revenuechannel/newui-auctioncreate/newui-auctioncreate.component.ts#NewuiAuctioncreateComponent | Implemented; verification pending |
| NewuiClassComponent | src/app/pages/components/solutions/revenuechannel/newui-class/newui-class.component.ts | src/app/features/feature/revenuechannel/newui-class/newui-class.component.ts#NewuiClassComponent; src/app/features/solutions/revenuechannel/newui-class/newui-class.component.ts#NewuiClassComponent | Implemented; verification pending |
| NewuiEventcreateComponent | src/app/pages/components/solutions/revenuechannel/newui-eventcreate/newui-eventcreate.component.ts | src/app/features/solutions/revenuechannel/newui-eventcreate/newui-eventcreate.component.ts#NewuiEventcreateComponent | Implemented; verification pending |
| NewuiRafflecreateComponent | src/app/pages/components/solutions/revenuechannel/newui-rafflecreate/newui-rafflecreate.component.ts | src/app/features/solutions/revenuechannel/newui-rafflecreate/newui-rafflecreate.component.ts#NewuiRafflecreateComponent | Implemented; verification pending |
| NewuiStorecreateComponent | src/app/pages/components/solutions/revenuechannel/newui-storecreate/newui-storecreate.component.ts | src/app/features/solutions/revenuechannel/newui-storecreate/newui-storecreate.component.ts#NewuiStorecreateComponent | Implemented; verification pending |
| SpotlightComponent | src/app/pages/components/spotlight/spotlight.component.ts |  | Not inspected |
| AddEditStaffMemberComponent | src/app/pages/components/staff-member/add-edit-staff-member/add-edit-staff-member.component.ts |  | Not inspected |
| StaffMemberHeaderComponent | src/app/pages/components/staff-member/staff-member-header/staff-member-header.component.ts |  | Not inspected |
| StaffMemberComponent | src/app/pages/components/staff-member/staff-member.component.ts |  | Not inspected |
| InventoryComponent | src/app/pages/components/store/inventory/inventory.component.ts |  | Not inspected |
| ManagementComponent | src/app/pages/components/store/inventory/management/management.component.ts |  | Not inspected |
| NewuiAttributesAddEditComponent | src/app/pages/components/store/newui-attributes/newui-attributes-add-edit/newui-attributes-add-edit.component.ts |  | Not inspected |
| NewuiAttributesComponent | src/app/pages/components/store/newui-attributes/newui-attributes.component.ts |  | Not inspected |
| NewuiOrdereditComponent | src/app/pages/components/store/newui-orderedit/newui-orderedit.component.ts |  | Not inspected |
| NewuiOrdersComponent | src/app/pages/components/store/newui-orders/newui-orders.component.ts |  | Not inspected |
| NewuiStoreAddEditComponent | src/app/pages/components/store/newui-store-add-edit/newui-store-add-edit.component.ts |  | Not inspected |
| NewuiStoreComponent | src/app/pages/components/store/newui-store/newui-store.component.ts |  | Not inspected |
| NewuiStoreitemAddEditComponent | src/app/pages/components/store/newui-storeitem-add-edit/newui-storeitem-add-edit.component.ts |  | Not inspected |
| TeamUpdateComponent | src/app/pages/components/teams/team-update/team-update.component.ts |  | Implemented; verification pending |
| TeamsAcceptInvitationComponent | src/app/pages/components/teams/teams-accept-invitation/teams-accept-invitation.component.ts |  | Implemented; verification pending |
| TeamsGeneralInformationComponent | src/app/pages/components/teams/teams-general-information/teams-general-information.component.ts | src/app/features/individual/teams-general-information.component.ts#TeamsGeneralInformationComponent | Implemented; verification pending |
| TeamsManageMembersComponent | src/app/pages/components/teams/teams-manage-members/teams-manage-members.component.ts |  | Implemented; verification pending |
| TeamsTabContentViewComponent | src/app/pages/components/teams/teams-tab-content-view/teams-tab-content-view.component.ts |  | Not inspected |
| TeamsComponent | src/app/pages/components/teams/teams.component.ts |  | Not inspected |
| UnsubscribeComponent | src/app/pages/components/unsubscribe/unsubscribe.component.ts |  | Not inspected |
| RootComponent | src/app/root/root.component.ts | src/app/app.ts#App | Not inspected |
| ClassHeaderComponent | src/app/shared/class-header/class-header.component.ts |  | Not inspected |
| CrmChannelTabsComponent | src/app/shared/crm-channel-tabs/crm-channel-tabs.component.ts |  | Not inspected |
| EventsHeaderComponent | src/app/shared/events-header/events-header.component.ts |  | Not inspected |
| NewuiDownloadsComponent | src/app/shared/newui-downloads/newui-downloads.component.ts |  | Implemented; verification pending |
| NewuiManagecampaignupdatesComponent | src/app/shared/newui-managecampaignupdates/newui-managecampaignupdates.component.ts |  | Not inspected |
| NewuiStoreHeaderComponent | src/app/shared/newui-store-header/newui-store-header.component.ts |  | Not inspected |
| NewuiUpdatesAddeditComponent | src/app/shared/newui-updates-addedit/newui-updates-addedit.component.ts |  | Not inspected |
| AddEditPromoCodeComponent | src/app/shared/promo-codes/add-edit-promo-code/add-edit-promo-code.component.ts |  | Not inspected |
| PromoCodesComponent | src/app/shared/promo-codes/promo-codes.component.ts |  | Partially implemented |
| RafflesHeaderComponent | src/app/shared/raffles-header/raffles-header.component.ts |  | Not inspected |
| RegistrationAdditionalInfoComponent | src/app/shared/registration-additional-info/registration-additional-info.component.ts |  | Not inspected |
| SearchComponent | src/app/shared/search/search.component.ts | src/app/shared/search/search.component.ts#SearchComponent | Implemented; verification pending |
| SetupIntakePageCustomizeComponent | src/app/shared/setup-intake-page-customize/setup-intake-page-customize.component.ts |  | Not inspected |
| SpeechToTextComponent | src/app/shared/speech-to-text/speech-to-text.component.ts | src/app/shared/ui/speech-to-text.component.ts#SpeechToTextComponent | Implemented; verification pending |
| SubMenuComponent | src/app/shared/sub-menu/sub-menu.component.ts |  | Partially implemented |

## Target file compliance

| Class | File | HTML | CSS | Issues |
|---|---|---|---|---|
| App | src/app/app.ts | src/app/app.html | src/app/app.css |  |
| AboutPage | src/app/features/about/about.page.ts | src/app/features/about/about.page.html | src/app/features/about/about.page.css |  |
| AiAssistantPage | src/app/features/ai-assistant/ai-assistant.page.ts | src/app/features/ai-assistant/ai-assistant.page.html | src/app/features/ai-assistant/ai-assistant.page.css |  |
| CampaignPublishedComponent | src/app/features/ai-assistant/campaign-published.component.ts | src/app/features/ai-assistant/campaign-published.component.html | src/app/features/ai-assistant/campaign-published.component.css |  |
| OutreachAssetsComponent | src/app/features/ai-assistant/outreach-assets.component.ts | src/app/features/ai-assistant/outreach-assets.component.html | src/app/features/ai-assistant/outreach-assets.component.css |  |
| AuctionEditPage | src/app/features/auction/auction-edit.page.ts | src/app/features/auction/auction-edit.page.html | src/app/features/auction/auction-edit.page.css |  |
| AuctionItemEditPage | src/app/features/auction/auction-item-edit.page.ts | src/app/features/auction/auction-item-edit.page.html | src/app/features/auction/auction-item-edit.page.css |  |
| AuctionManagementPage | src/app/features/auction/auction-management.page.ts | src/app/features/auction/auction-management.page.html | src/app/features/auction/auction-management.page.css |  |
| AccountOnboardingComponent | src/app/features/auth/account-onboarding.component.ts | src/app/features/auth/account-onboarding.component.html | src/app/features/auth/account-onboarding.component.css |  |
| AccountRecoveryPage | src/app/features/auth/account-recovery.page.ts | src/app/features/auth/account-recovery.page.html | src/app/features/auth/account-recovery.page.css |  |
| EinCheckComponent | src/app/features/auth/ein-check.component.ts | src/app/features/auth/ein-check.component.html | src/app/features/auth/ein-check.component.css |  |
| EmailVerificationComponent | src/app/features/auth/email-verification.component.ts | src/app/features/auth/email-verification.component.html | src/app/features/auth/email-verification.component.css |  |
| LoginPage | src/app/features/auth/login.page.ts | src/app/features/auth/login.page.html | src/app/features/auth/login.page.css |  |
| NonprofitInfoComponent | src/app/features/auth/nonprofit-info.component.ts | src/app/features/auth/nonprofit-info.component.html | src/app/features/auth/nonprofit-info.component.css |  |
| SignupPage | src/app/features/auth/signup.page.ts | src/app/features/auth/signup.page.html | src/app/features/auth/signup.page.css |  |
| StripeVerificationComponent | src/app/features/auth/stripe-verification.component.ts | src/app/features/auth/stripe-verification.component.html | src/app/features/auth/stripe-verification.component.css |  |
| UploadDeterminationLetterComponent | src/app/features/auth/upload-determination-letter.component.ts | src/app/features/auth/upload-determination-letter.component.html | src/app/features/auth/upload-determination-letter.component.css |  |
| WhiteLabelSignupComponent | src/app/features/auth/white-label-signup.component.ts | src/app/features/auth/white-label-signup.component.html | src/app/features/auth/white-label-signup.component.css |  |
| CampaignEditPage | src/app/features/campaign/campaign-edit.page.ts | src/app/features/campaign/campaign-edit.page.html | src/app/features/campaign/campaign-edit.page.css |  |
| CampaignListPage | src/app/features/campaign/campaign-list.page.ts | src/app/features/campaign/campaign-list.page.html | src/app/features/campaign/campaign-list.page.css |  |
| ClassEditPage | src/app/features/class/class-edit.page.ts | src/app/features/class/class-edit.page.html | src/app/features/class/class-edit.page.css |  |
| ClassManagementPage | src/app/features/class/class-management.page.ts | src/app/features/class/class-management.page.html | src/app/features/class/class-management.page.css |  |
| ClassOrderEditPage | src/app/features/class/class-order-edit.page.ts | src/app/features/class/class-order-edit.page.html | src/app/features/class/class-order-edit.page.css |  |
| ClassPickupDetailPage | src/app/features/class/class-pickup-detail.page.ts | src/app/features/class/class-pickup-detail.page.html | src/app/features/class/class-pickup-detail.page.css |  |
| ClassPromoCodeEditPage | src/app/features/class/class-promo-code-edit.page.ts | src/app/features/class/class-promo-code-edit.page.html | src/app/features/class/class-promo-code-edit.page.css |  |
| ClassServiceProviderEditPage | src/app/features/class/class-service-provider-edit.page.ts | src/app/features/class/class-service-provider-edit.page.html | src/app/features/class/class-service-provider-edit.page.css |  |
| CommunityAcceptPage | src/app/features/community/community-accept.page.ts | src/app/features/community/community-accept.page.html | src/app/features/community/community-accept.page.css |  |
| CommunityPage | src/app/features/community/community.page.ts | src/app/features/community/community.page.html | src/app/features/community/community.page.css |  |
| ContactPage | src/app/features/contact/contact.page.ts | src/app/features/contact/contact.page.html | src/app/features/contact/contact.page.css |  |
| CrmContactActivityPage | src/app/features/crm/crm-contact-activity.page.ts | src/app/features/crm/crm-contact-activity.page.html | src/app/features/crm/crm-contact-activity.page.css |  |
| CrmEditPage | src/app/features/crm/crm-edit.page.ts | src/app/features/crm/crm-edit.page.html | src/app/features/crm/crm-edit.page.css |  |
| CrmManagementPage | src/app/features/crm/crm-management.page.ts | src/app/features/crm/crm-management.page.html | src/app/features/crm/crm-management.page.css |  |
| CrmOutreachPage | src/app/features/crm/crm-outreach.page.ts | src/app/features/crm/crm-outreach.page.html | src/app/features/crm/crm-outreach.page.css |  |
| UnsubscribePage | src/app/features/crm/unsubscribe.page.ts | src/app/features/crm/unsubscribe.page.html | src/app/features/crm/unsubscribe.page.css |  |
| EmailRedirectPage | src/app/features/email-redirect/email-redirect.page.ts | src/app/features/email-redirect/email-redirect.page.html | src/app/features/email-redirect/email-redirect.page.css |  |
| EventAuxiliaryEditPage | src/app/features/event/event-auxiliary-edit.page.ts | src/app/features/event/event-auxiliary-edit.page.html | src/app/features/event/event-auxiliary-edit.page.css |  |
| EventEditPage | src/app/features/event/event-edit.page.ts | src/app/features/event/event-edit.page.html | src/app/features/event/event-edit.page.css |  |
| EventManagementPage | src/app/features/event/event-management.page.ts | src/app/features/event/event-management.page.html | src/app/features/event/event-management.page.css |  |
| EventOrderNavigationComponent | src/app/features/event/event-order-navigation.component.ts | src/app/features/event/event-order-navigation.component.html | src/app/features/event/event-order-navigation.component.css |  |
| EventPromoCodeEditPage | src/app/features/event/event-promo-code-edit.page.ts | src/app/features/event/event-promo-code-edit.page.html | src/app/features/event/event-promo-code-edit.page.css |  |
| EventTicketTypeEditPage | src/app/features/event/event-ticket-type-edit.page.ts | src/app/features/event/event-ticket-type-edit.page.html | src/app/features/event/event-ticket-type-edit.page.css |  |
| EventWorkspaceBannerComponent | src/app/features/event/event-workspace-banner.component.ts | src/app/features/event/event-workspace-banner.component.html | src/app/features/event/event-workspace-banner.component.css |  |
| SponsorshipPackagesPage | src/app/features/event/sponsorship-packages.page.ts | src/app/features/event/sponsorship-packages.page.html | src/app/features/event/sponsorship-packages.page.css |  |
| BackOfficeFeaturesPageComponent | src/app/features/feature/backoffice/back-office-features-page/back-office-features-page.component.ts | src/app/features/feature/backoffice/back-office-features-page/back-office-features-page.component.html | src/app/features/feature/backoffice/back-office-features-page/back-office-features-page.component.css |  |
| NewuiCrmComponent | src/app/features/feature/backoffice/newui-crm/newui-crm.component.ts | src/app/features/feature/backoffice/newui-crm/newui-crm.component.html | src/app/features/feature/backoffice/newui-crm/newui-crm.component.css |  |
| NewuiNearrealtimeComponent | src/app/features/feature/backoffice/newui-nearrealtime/newui-nearrealtime.component.ts | src/app/features/feature/backoffice/newui-nearrealtime/newui-nearrealtime.component.html | src/app/features/feature/backoffice/newui-nearrealtime/newui-nearrealtime.component.css |  |
| NewuiStaffMemberComponent | src/app/features/feature/backoffice/newui-staff-member/newui-staff-member.component.ts | src/app/features/feature/backoffice/newui-staff-member/newui-staff-member.component.html | src/app/features/feature/backoffice/newui-staff-member/newui-staff-member.component.css |  |
| DonationFeaturesPageComponent | src/app/features/feature/donationandpromotion/donation-features-page/donation-features-page.component.ts | src/app/features/feature/donationandpromotion/donation-features-page/donation-features-page.component.html | src/app/features/feature/donationandpromotion/donation-features-page/donation-features-page.component.css |  |
| NewuiCampaignmanagementComponent | src/app/features/feature/donationandpromotion/newui-campaignmanagement/newui-campaignmanagement.component.ts | src/app/features/feature/donationandpromotion/newui-campaignmanagement/newui-campaignmanagement.component.html | src/app/features/feature/donationandpromotion/newui-campaignmanagement/newui-campaignmanagement.component.css |  |
| NewuiDonarposterComponent | src/app/features/feature/donationandpromotion/newui-donarposter/newui-donarposter.component.ts | src/app/features/feature/donationandpromotion/newui-donarposter/newui-donarposter.component.html | src/app/features/feature/donationandpromotion/newui-donarposter/newui-donarposter.component.css |  |
| NewuiDonoremprowermentComponent | src/app/features/feature/donationandpromotion/newui-donoremprowerment/newui-donoremprowerment.component.ts | src/app/features/feature/donationandpromotion/newui-donoremprowerment/newui-donoremprowerment.component.html | src/app/features/feature/donationandpromotion/newui-donoremprowerment/newui-donoremprowerment.component.css |  |
| NewuiDownloadqrcodeComponent | src/app/features/feature/donationandpromotion/newui-downloadqrcode/newui-downloadqrcode.component.ts | src/app/features/feature/donationandpromotion/newui-downloadqrcode/newui-downloadqrcode.component.html | src/app/features/feature/donationandpromotion/newui-downloadqrcode/newui-downloadqrcode.component.css |  |
| NewuiPledgedonationComponent | src/app/features/feature/donationandpromotion/newui-pledgedonation/newui-pledgedonation.component.ts | src/app/features/feature/donationandpromotion/newui-pledgedonation/newui-pledgedonation.component.html | src/app/features/feature/donationandpromotion/newui-pledgedonation/newui-pledgedonation.component.css |  |
| NewuiScantodonateComponent | src/app/features/feature/donationandpromotion/newui-scantodonate/newui-scantodonate.component.ts | src/app/features/feature/donationandpromotion/newui-scantodonate/newui-scantodonate.component.html | src/app/features/feature/donationandpromotion/newui-scantodonate/newui-scantodonate.component.css |  |
| NewuiSocialmediaComponent | src/app/features/feature/donationandpromotion/newui-socialmedia/newui-socialmedia.component.ts | src/app/features/feature/donationandpromotion/newui-socialmedia/newui-socialmedia.component.html | src/app/features/feature/donationandpromotion/newui-socialmedia/newui-socialmedia.component.css |  |
| NewuiSponsordonationComponent | src/app/features/feature/donationandpromotion/newui-sponsordonation/newui-sponsordonation.component.ts | src/app/features/feature/donationandpromotion/newui-sponsordonation/newui-sponsordonation.component.html | src/app/features/feature/donationandpromotion/newui-sponsordonation/newui-sponsordonation.component.css |  |
| NewuiWebdonatefeatureComponent | src/app/features/feature/donationandpromotion/newui-webdonatefeature/newui-webdonatefeature.component.ts | src/app/features/feature/donationandpromotion/newui-webdonatefeature/newui-webdonatefeature.component.html | src/app/features/feature/donationandpromotion/newui-webdonatefeature/newui-webdonatefeature.component.css |  |
| NewuiWhitelabelComponent | src/app/features/feature/donationandpromotion/newui-whitelabel/newui-whitelabel.component.ts | src/app/features/feature/donationandpromotion/newui-whitelabel/newui-whitelabel.component.html | src/app/features/feature/donationandpromotion/newui-whitelabel/newui-whitelabel.component.css |  |
| NewuiAuctionComponent | src/app/features/feature/revenuechannel/newui-auction/newui-auction.component.ts | src/app/features/feature/revenuechannel/newui-auction/newui-auction.component.html | src/app/features/feature/revenuechannel/newui-auction/newui-auction.component.css |  |
| NewuiClassComponent | src/app/features/feature/revenuechannel/newui-class/newui-class.component.ts | src/app/features/feature/revenuechannel/newui-class/newui-class.component.html | src/app/features/feature/revenuechannel/newui-class/newui-class.component.css |  |
| NewuiDonationstoreComponent | src/app/features/feature/revenuechannel/newui-donationstore/newui-donationstore.component.ts | src/app/features/feature/revenuechannel/newui-donationstore/newui-donationstore.component.html | src/app/features/feature/revenuechannel/newui-donationstore/newui-donationstore.component.css |  |
| NewuiEventComponent | src/app/features/feature/revenuechannel/newui-event/newui-event.component.ts | src/app/features/feature/revenuechannel/newui-event/newui-event.component.html | src/app/features/feature/revenuechannel/newui-event/newui-event.component.css |  |
| NewuiRaffleComponent | src/app/features/feature/revenuechannel/newui-raffle/newui-raffle.component.ts | src/app/features/feature/revenuechannel/newui-raffle/newui-raffle.component.html | src/app/features/feature/revenuechannel/newui-raffle/newui-raffle.component.css |  |
| RevenueChannelsFeaturesPageComponent | src/app/features/feature/revenuechannel/revenue-channels-features-page/revenue-channels-features-page.component.ts | src/app/features/feature/revenuechannel/revenue-channels-features-page/revenue-channels-features-page.component.html | src/app/features/feature/revenuechannel/revenue-channels-features-page/revenue-channels-features-page.component.css |  |
| NewuiRecurringdonationComponent | src/app/features/feature-pages/newui-recurringdonation/newui-recurringdonation.component.ts | src/app/features/feature-pages/newui-recurringdonation/newui-recurringdonation.component.html | src/app/features/feature-pages/newui-recurringdonation/newui-recurringdonation.component.css |  |
| HomePage | src/app/features/home/home.page.ts | src/app/features/home/home.page.html | src/app/features/home/home.page.css |  |
| HomePageConfigurationPage | src/app/features/home-page-configuration/home-page-configuration.page.ts | src/app/features/home-page-configuration/home-page-configuration.page.html | src/app/features/home-page-configuration/home-page-configuration.page.css |  |
| BankSetupComponent | src/app/features/individual/bank-setup.component.ts | src/app/features/individual/bank-setup.component.html | src/app/features/individual/bank-setup.component.css |  |
| CardSetupComponent | src/app/features/individual/card-setup.component.ts | src/app/features/individual/card-setup.component.html | src/app/features/individual/card-setup.component.css |  |
| ConfirmPaymentComponent | src/app/features/individual/confirm-payment.component.ts | src/app/features/individual/confirm-payment.component.html | src/app/features/individual/confirm-payment.component.css |  |
| IndividualDonateComponent | src/app/features/individual/donate.component.ts | src/app/features/individual/donate.component.html | src/app/features/individual/donate.component.css |  |
| DonationTrackingComponent | src/app/features/individual/donation-tracking.component.ts | src/app/features/individual/donation-tracking.component.html | src/app/features/individual/donation-tracking.component.css |  |
| IndividualActivitySummaryComponent | src/app/features/individual/individual-activity-summary.component.ts | src/app/features/individual/individual-activity-summary.component.html | src/app/features/individual/individual-activity-summary.component.css |  |
| IndividualCancelSchedulePaymentComponent | src/app/features/individual/individual-cancel-schedule-payment.component.ts | src/app/features/individual/individual-cancel-schedule-payment.component.html | src/app/features/individual/individual-cancel-schedule-payment.component.css |  |
| IndividualClassAdmissionComponent | src/app/features/individual/individual-class-admission.component.ts | src/app/features/individual/individual-class-admission.component.html | src/app/features/individual/individual-class-admission.component.css |  |
| IndividualDashboardNavigationComponent | src/app/features/individual/individual-dashboard-navigation.component.ts | src/app/features/individual/individual-dashboard-navigation.component.html | src/app/features/individual/individual-dashboard-navigation.component.css |  |
| IndividualDashboardComponent | src/app/features/individual/individual-dashboard.component.ts | src/app/features/individual/individual-dashboard.component.html | src/app/features/individual/individual-dashboard.component.css |  |
| IndividualFeatureShellComponent | src/app/features/individual/individual-feature-shell.component.ts | src/app/features/individual/individual-feature-shell.component.html | src/app/features/individual/individual-feature-shell.component.css |  |
| IndividualGivingSetupComponent | src/app/features/individual/individual-giving-setup.component.ts | src/app/features/individual/individual-giving-setup.component.html | src/app/features/individual/individual-giving-setup.component.css |  |
| IndividualPledgeHistoryComponent | src/app/features/individual/individual-pledge-history.component.ts | src/app/features/individual/individual-pledge-history.component.html | src/app/features/individual/individual-pledge-history.component.css |  |
| IndividualReferralsComponent | src/app/features/individual/individual-referrals.component.ts | src/app/features/individual/individual-referrals.component.html | src/app/features/individual/individual-referrals.component.css |  |
| IndividualSponsorNonprofitComponent | src/app/features/individual/individual-sponsor-nonprofit.component.ts | src/app/features/individual/individual-sponsor-nonprofit.component.html | src/app/features/individual/individual-sponsor-nonprofit.component.css |  |
| IndividualTeamCaptainComponent | src/app/features/individual/individual-team-captain.component.ts | src/app/features/individual/individual-team-captain.component.html | src/app/features/individual/individual-team-captain.component.css |  |
| IndividualTeamInviteComponent | src/app/features/individual/individual-team-invite.component.ts | src/app/features/individual/individual-team-invite.component.html | src/app/features/individual/individual-team-invite.component.css |  |
| IndividualTicketStatusComponent | src/app/features/individual/individual-ticket-status.component.ts | src/app/features/individual/individual-ticket-status.component.html | src/app/features/individual/individual-ticket-status.component.css |  |
| IndividualVerifyBankComponent | src/app/features/individual/individual-verify-bank.component.ts | src/app/features/individual/individual-verify-bank.component.html | src/app/features/individual/individual-verify-bank.component.css |  |
| IndividualWalletBankComponent | src/app/features/individual/individual-wallet-bank.component.ts | src/app/features/individual/individual-wallet-bank.component.html | src/app/features/individual/individual-wallet-bank.component.css |  |
| IndividualWalletCardComponent | src/app/features/individual/individual-wallet-card.component.ts | src/app/features/individual/individual-wallet-card.component.html | src/app/features/individual/individual-wallet-card.component.css |  |
| LegacyPledgeLinkComponent | src/app/features/individual/legacy-pledge-link.component.ts | src/app/features/individual/legacy-pledge-link.component.html | src/app/features/individual/legacy-pledge-link.component.css |  |
| NewuiIndividualPledgeDonationComponent | src/app/features/individual/newui-individual-pledge-donation.component.ts | src/app/features/individual/newui-individual-pledge-donation.component.html | src/app/features/individual/newui-individual-pledge-donation.component.css |  |
| NewuiIndividualRecurringDonationsComponent | src/app/features/individual/newui-individual-recurring-donations.component.ts | src/app/features/individual/newui-individual-recurring-donations.component.html | src/app/features/individual/newui-individual-recurring-donations.component.css |  |
| NewuiIndividualSponsorTrackingComponent | src/app/features/individual/newui-individual-sponsor-tracking.component.ts | src/app/features/individual/newui-individual-sponsor-tracking.component.html | src/app/features/individual/newui-individual-sponsor-tracking.component.css |  |
| NewuiIndividualTrackDonationComponent | src/app/features/individual/newui-individual-track-donation.component.ts | src/app/features/individual/newui-individual-track-donation.component.html | src/app/features/individual/newui-individual-track-donation.component.css |  |
| PaymentSourcesComponent | src/app/features/individual/payment-sources.component.ts | src/app/features/individual/payment-sources.component.html | src/app/features/individual/payment-sources.component.css |  |
| RewardEligibilityComponent | src/app/features/individual/reward-eligibility.component.ts | src/app/features/individual/reward-eligibility.component.html | src/app/features/individual/reward-eligibility.component.css |  |
| SponsorTeamFundraisingComponent | src/app/features/individual/sponsor-team-fundraising.component.ts | src/app/features/individual/sponsor-team-fundraising.component.html | src/app/features/individual/sponsor-team-fundraising.component.css |  |
| SponsorshipTrackingComponent | src/app/features/individual/sponsorship-tracking.component.ts | src/app/features/individual/sponsorship-tracking.component.html | src/app/features/individual/sponsorship-tracking.component.css |  |
| TeamsGeneralInformationComponent | src/app/features/individual/teams-general-information.component.ts | src/app/features/individual/teams-general-information.component.html | src/app/features/individual/teams-general-information.component.css |  |
| VerifyBankAccountComponent | src/app/features/individual/verify-bank-account.component.ts | src/app/features/individual/verify-bank-account.component.html | src/app/features/individual/verify-bank-account.component.css |  |
| LegalPage | src/app/features/legal/legal.page.ts | src/app/features/legal/legal.page.html | src/app/features/legal/legal.page.css |  |
| ManagementConsolePage | src/app/features/management/management-console.page.ts | src/app/features/management/management-console.page.html | src/app/features/management/management-console.page.css |  |
| OrganizationActivitySummaryComponent | src/app/features/management/organization-activity-summary.component.ts | src/app/features/management/organization-activity-summary.component.html | src/app/features/management/organization-activity-summary.component.css |  |
| BillingComponent | src/app/features/my-account/billing.component.ts | src/app/features/my-account/billing.component.html | src/app/features/my-account/billing.component.css |  |
| MyAccountPage | src/app/features/my-account/my-account.page.ts | src/app/features/my-account/my-account.page.html | src/app/features/my-account/my-account.page.css |  |
| ReferralDashboardComponent | src/app/features/my-account/referral-dashboard.component.ts | src/app/features/my-account/referral-dashboard.component.html | src/app/features/my-account/referral-dashboard.component.css |  |
| MarketingEmailsPage | src/app/features/operations/marketing-emails.page.ts | src/app/features/operations/marketing-emails.page.html | src/app/features/operations/marketing-emails.page.css |  |
| OperationsPage | src/app/features/operations/operations.page.ts | src/app/features/operations/operations.page.html | src/app/features/operations/operations.page.css |  |
| ReferralEditPage | src/app/features/operations/referral-edit.page.ts | src/app/features/operations/referral-edit.page.html | src/app/features/operations/referral-edit.page.css |  |
| SpotlightEditPage | src/app/features/operations/spotlight-edit.page.ts | src/app/features/operations/spotlight-edit.page.html | src/app/features/operations/spotlight-edit.page.css |  |
| BecomePartnerComponent | src/app/features/partners/become-partner.component.ts | src/app/features/partners/become-partner.component.html | src/app/features/partners/become-partner.component.css |  |
| PartnersPage | src/app/features/partners/partners.page.ts | src/app/features/partners/partners.page.html | src/app/features/partners/partners.page.css |  |
| PartnershipProgramComponent | src/app/features/partners/partnership-program.component.ts | src/app/features/partners/partnership-program.component.html | src/app/features/partners/partnership-program.component.css |  |
| WhypartnerComponent | src/app/features/partners/whypartner.component.ts | src/app/features/partners/whypartner.component.html | src/app/features/partners/whypartner.component.css |  |
| PersonalizationPage | src/app/features/personalization/personalization.page.ts | src/app/features/personalization/personalization.page.html | src/app/features/personalization/personalization.page.css |  |
| PlatformPage | src/app/features/platform/platform.page.ts | src/app/features/platform/platform.page.html | src/app/features/platform/platform.page.css |  |
| PostLoginModulePage | src/app/features/post-login-module/post-login-module.page.ts | src/app/features/post-login-module/post-login-module.page.html | src/app/features/post-login-module/post-login-module.page.css |  |
| PricingPage | src/app/features/pricing/pricing.page.ts | src/app/features/pricing/pricing.page.html | src/app/features/pricing/pricing.page.css |  |
| RaffleEditPage | src/app/features/raffle/raffle-edit.page.ts | src/app/features/raffle/raffle-edit.page.html | src/app/features/raffle/raffle-edit.page.css |  |
| RaffleManagementPage | src/app/features/raffle/raffle-management.page.ts | src/app/features/raffle/raffle-management.page.html | src/app/features/raffle/raffle-management.page.css |  |
| RafflePrizeEditPage | src/app/features/raffle/raffle-prize-edit.page.ts | src/app/features/raffle/raffle-prize-edit.page.html | src/app/features/raffle/raffle-prize-edit.page.css |  |
| RafflePromoCodeEditPage | src/app/features/raffle/raffle-promo-code-edit.page.ts | src/app/features/raffle/raffle-promo-code-edit.page.html | src/app/features/raffle/raffle-promo-code-edit.page.css |  |
| RaffleWinnerDetailPage | src/app/features/raffle/raffle-winner-detail.page.ts | src/app/features/raffle/raffle-winner-detail.page.html | src/app/features/raffle/raffle-winner-detail.page.css |  |
| OperationalReportsComponent | src/app/features/reporting/operational-reports.component.ts | src/app/features/reporting/operational-reports.component.html | src/app/features/reporting/operational-reports.component.css |  |
| ReportingPage | src/app/features/reporting/reporting.page.ts | src/app/features/reporting/reporting.page.html | src/app/features/reporting/reporting.page.css |  |
| ResourceAttachmentComponent | src/app/features/resources/resource-attachment.component.ts | src/app/features/resources/resource-attachment.component.html | src/app/features/resources/resource-attachment.component.css |  |
| ResourceEditorPage | src/app/features/resources/resource-editor.page.ts | src/app/features/resources/resource-editor.page.html | src/app/features/resources/resource-editor.page.css |  |
| ResourcesPage | src/app/features/resources/resources.page.ts | src/app/features/resources/resources.page.html | src/app/features/resources/resources.page.css |  |
| NewuiCrmsolutionComponent | src/app/features/solutions/backoffice/newui-crmsolution/newui-crmsolution.component.ts | src/app/features/solutions/backoffice/newui-crmsolution/newui-crmsolution.component.html | src/app/features/solutions/backoffice/newui-crmsolution/newui-crmsolution.component.css |  |
| NewuiDownloadComponent | src/app/features/solutions/backoffice/newui-download/newui-download.component.ts | src/app/features/solutions/backoffice/newui-download/newui-download.component.html | src/app/features/solutions/backoffice/newui-download/newui-download.component.css |  |
| NewuiOrgaccountfeaturesComponent | src/app/features/solutions/backoffice/newui-orgaccountfeatures/newui-orgaccountfeatures.component.ts | src/app/features/solutions/backoffice/newui-orgaccountfeatures/newui-orgaccountfeatures.component.html | src/app/features/solutions/backoffice/newui-orgaccountfeatures/newui-orgaccountfeatures.component.css |  |
| NewuiUsingreportComponent | src/app/features/solutions/backoffice/newui-usingreport/newui-usingreport.component.ts | src/app/features/solutions/backoffice/newui-usingreport/newui-usingreport.component.html | src/app/features/solutions/backoffice/newui-usingreport/newui-usingreport.component.css |  |
| NewuiCampaignscreateComponent | src/app/features/solutions/donationpages/newui-campaignscreate/newui-campaignscreate.component.ts | src/app/features/solutions/donationpages/newui-campaignscreate/newui-campaignscreate.component.html | src/app/features/solutions/donationpages/newui-campaignscreate/newui-campaignscreate.component.css |  |
| NewuiHomepageSolutionComponent | src/app/features/solutions/donationpages/newui-homepage-solution/newui-homepage-solution.component.ts | src/app/features/solutions/donationpages/newui-homepage-solution/newui-homepage-solution.component.html | src/app/features/solutions/donationpages/newui-homepage-solution/newui-homepage-solution.component.css |  |
| NewuiIndividualSolutionComponent | src/app/features/solutions/individualdonor/newui-individual-solution/newui-individual-solution.component.ts | src/app/features/solutions/individualdonor/newui-individual-solution/newui-individual-solution.component.html | src/app/features/solutions/individualdonor/newui-individual-solution/newui-individual-solution.component.css |  |
| NewuiAuctioncreateComponent | src/app/features/solutions/revenuechannel/newui-auctioncreate/newui-auctioncreate.component.ts | src/app/features/solutions/revenuechannel/newui-auctioncreate/newui-auctioncreate.component.html | src/app/features/solutions/revenuechannel/newui-auctioncreate/newui-auctioncreate.component.css |  |
| NewuiClassComponent | src/app/features/solutions/revenuechannel/newui-class/newui-class.component.ts | src/app/features/solutions/revenuechannel/newui-class/newui-class.component.html | src/app/features/solutions/revenuechannel/newui-class/newui-class.component.css |  |
| NewuiEventcreateComponent | src/app/features/solutions/revenuechannel/newui-eventcreate/newui-eventcreate.component.ts | src/app/features/solutions/revenuechannel/newui-eventcreate/newui-eventcreate.component.html | src/app/features/solutions/revenuechannel/newui-eventcreate/newui-eventcreate.component.css |  |
| NewuiRafflecreateComponent | src/app/features/solutions/revenuechannel/newui-rafflecreate/newui-rafflecreate.component.ts | src/app/features/solutions/revenuechannel/newui-rafflecreate/newui-rafflecreate.component.html | src/app/features/solutions/revenuechannel/newui-rafflecreate/newui-rafflecreate.component.css |  |
| NewuiStorecreateComponent | src/app/features/solutions/revenuechannel/newui-storecreate/newui-storecreate.component.ts | src/app/features/solutions/revenuechannel/newui-storecreate/newui-storecreate.component.html | src/app/features/solutions/revenuechannel/newui-storecreate/newui-storecreate.component.css |  |
| SponsorComponent | src/app/features/sponsor/sponsor.component.ts | src/app/features/sponsor/sponsor.component.html | src/app/features/sponsor/sponsor.component.css |  |
| SpotlightPage | src/app/features/spotlight/spotlight.page.ts | src/app/features/spotlight/spotlight.page.html | src/app/features/spotlight/spotlight.page.css |  |
| StaffMemberEditPage | src/app/features/staff-member/staff-member-edit.page.ts | src/app/features/staff-member/staff-member-edit.page.html | src/app/features/staff-member/staff-member-edit.page.css |  |
| StaffMemberManagementPage | src/app/features/staff-member/staff-member-management.page.ts | src/app/features/staff-member/staff-member-management.page.html | src/app/features/staff-member/staff-member-management.page.css |  |
| StoreAttributeEditPage | src/app/features/store/store-attribute-edit.page.ts | src/app/features/store/store-attribute-edit.page.html | src/app/features/store/store-attribute-edit.page.css |  |
| StoreEditPage | src/app/features/store/store-edit.page.ts | src/app/features/store/store-edit.page.html | src/app/features/store/store-edit.page.css |  |
| StoreItemEditPage | src/app/features/store/store-item-edit.page.ts | src/app/features/store/store-item-edit.page.html | src/app/features/store/store-item-edit.page.css |  |
| StoreManagementPage | src/app/features/store/store-management.page.ts | src/app/features/store/store-management.page.html | src/app/features/store/store-management.page.css |  |
| StoreOrderEditPage | src/app/features/store/store-order-edit.page.ts | src/app/features/store/store-order-edit.page.html | src/app/features/store/store-order-edit.page.css |  |
| StorePromoCodeEditPage | src/app/features/store/store-promo-code-edit.page.ts | src/app/features/store/store-promo-code-edit.page.html | src/app/features/store/store-promo-code-edit.page.css |  |
| AccountWorkspaceHeaderComponent | src/app/shared/layout/account-workspace-header.component.ts | src/app/shared/layout/account-workspace-header.component.html | src/app/shared/layout/account-workspace-header.component.css |  |
| OrganizationWorkspaceHeaderComponent | src/app/shared/layout/organization-workspace-header/organization-workspace-header.component.ts | src/app/shared/layout/organization-workspace-header/organization-workspace-header.component.html | src/app/shared/layout/organization-workspace-header/organization-workspace-header.component.css |  |
| SiteFooter | src/app/shared/layout/site-footer/site-footer.ts | src/app/shared/layout/site-footer/site-footer.html | src/app/shared/layout/site-footer/site-footer.css |  |
| SiteHeader | src/app/shared/layout/site-header/site-header.ts | src/app/shared/layout/site-header/site-header.html | src/app/shared/layout/site-header/site-header.css |  |
| ClassPromoCodeUsageComponent | src/app/shared/promo-codes/class-promo-code-usage.component.ts | src/app/shared/promo-codes/class-promo-code-usage.component.html | src/app/shared/promo-codes/class-promo-code-usage.component.css |  |
| SearchComponent | src/app/shared/search/search.component.ts | src/app/shared/search/search.component.html | src/app/shared/search/search.component.css |  |
| SponsorshipPackagesComponent | src/app/shared/sponsorship/sponsorship-packages.component.ts | src/app/shared/sponsorship/sponsorship-packages.component.html | src/app/shared/sponsorship/sponsorship-packages.component.css |  |
| FilePickerComponent | src/app/shared/ui/file-picker.component.ts | src/app/shared/ui/file-picker.component.html | src/app/shared/ui/file-picker.component.css |  |
| ReadMoreComponent | src/app/shared/ui/read-more.component.ts | src/app/shared/ui/read-more.component.html | src/app/shared/ui/read-more.component.css |  |
| SpeechToTextComponent | src/app/shared/ui/speech-to-text.component.ts | src/app/shared/ui/speech-to-text.component.html | src/app/shared/ui/speech-to-text.component.css |  |
| TabSectionHeadingComponent | src/app/shared/ui/tab-section-heading/tab-section-heading.component.ts | src/app/shared/ui/tab-section-heading/tab-section-heading.component.html | src/app/shared/ui/tab-section-heading/tab-section-heading.component.css |  |
| WorkspaceAccountMenuComponent | src/app/shared/ui/workspace-account-menu.component.ts | src/app/shared/ui/workspace-account-menu.component.html | src/app/shared/ui/workspace-account-menu.component.css |  |
