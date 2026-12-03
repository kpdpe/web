# Router migration map

Every discovered source router is listed, including unmounted modules. URL presence does not establish guard equivalence or workflow parity. Target authGuard has URL-based organization checks; differing guard names require semantic review.

| web router | Mounted leaves | web2.0 route owners | Guards / parameters / deep links | Action |
|---|---|---|---|---|
| src/app/app-routing.module.ts | 3 | src/app/app.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/components/individual-dashboard/newui-pledge-donation/newui-pledge-donation-routing.module.ts | 4 | src/app/features/individual/legacy-pledge.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/components/white-label-pledge-signup-signin/white-label-pledge-signup-signin-routing.module.ts | 2 | src/app/features/auth/white-label-signup.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/components/white-label-recurring-signup-signin/white-label-recurring-signup-signin-routing.module.ts | 2 | src/app/features/auth/white-label-signup.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/account/account-routing.module.ts | 9 | src/app/features/my-account/account.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/ai-assistant/ai-assistant-routing.module.ts | 3 | src/app/features/ai-assistant/ai-assistant.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/auction/auction-routing.module.ts | 7 | src/app/features/auction/auction.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/auth/auth-routing.module.ts | 6 | src/app/features/auth/auth.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/campaign/campaign-routing.module.ts | 7 | src/app/features/campaign/campaign.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/class/class-routing.module.ts | 16 | src/app/features/class/class.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/community/community-routing.module.ts | 2 | src/app/features/community/community.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/crm/crm-routing.module.ts | 28 | src/app/features/crm/crm.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/events/events-routing.module.ts | 20 | src/app/features/event/event.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/feature/backoffice/backoffice-routing.module.ts | 4 | src/app/features/feature/backoffice/backoffice.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/feature/donationandpromotion/donationandpromotion-routing.module.ts | 11 | src/app/features/feature/donationandpromotion/donationandpromotion.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/feature/feature-routing.module.ts | 0 |  | See per-route evidence below; browser refresh/history pending | Inspect mount/reachability before porting |
| src/app/pages/components/feature/revenuechannel/revenuechannel-routing.module.ts | 6 | src/app/features/feature/revenuechannel/revenuechannel.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/incentives/incentives-routing.module.ts | 4 | src/app/features/incentives/incentives.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/individual/individual-routing.module.ts | 11 | src/app/features/individual/individualdashboard.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/individual/white-label-support/white-label-support-routing.module.ts | 4 | src/app/features/individual/individual.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/newui-individual-pledge-donate-add/newui-individual-pledge-donate-add-routing.module.ts | 2 | src/app/features/individual/legacy-pledge-add.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/newui-individual-pledge-donation-history/newui-individual-pledge-donation-history-module/newui-individual-pledge-donation-history-routing.module.ts | 2 | src/app/app.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/newui-signup/newui-signup-routing.module.ts | 9 | src/app/app.routes.ts, src/app/features/auth/signup.routes.ts, unmatched | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/operations/operations-routing.module.ts | 5 | src/app/features/operations/operations.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/partners/partners-routing.modules.ts | 4 | src/app/features/partners/partners.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/personalization/personalization-routing.module.ts | 1 | src/app/features/personalization/personalization.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/raffle/raffle-routing.module.ts | 11 | src/app/features/raffle/raffle.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/reports/reports-routing.module.ts | 4 | src/app/features/reporting/reports.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/solutions/backoffice/backoffice-routing.module.ts | 4 | src/app/features/solutions/backoffice/backoffice.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/solutions/donationpages/donationpages-routing.module.ts | 2 | src/app/features/solutions/donationpages/donationpages.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/solutions/individualdonor/individualdonor-routing.module.ts | 1 | src/app/features/solutions/individualdonor/individualdonor.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/solutions/revenuechannel/revenuechannel-routing.module.ts | 5 | src/app/features/solutions/revenuechannel/revenuechannel.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/solutions/solutions-routing.module.ts | 0 |  | See per-route evidence below; browser refresh/history pending | Inspect mount/reachability before porting |
| src/app/pages/components/staff-member/staff-member-routing.module.ts | 3 | src/app/features/staff-member/staffmember.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/pages/components/store/store-routing.module.ts | 13 | src/app/features/store/store.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |
| src/app/root/root-routing.module.ts | 28 | src/app/app.routes.ts, src/app/features/sponsor/sponsor.routes.ts | See per-route evidence below; browser refresh/history pending | Preserve module ownership; trace unmatched routes |

| URL | web guards | web2.0 guards | web2.0 URL | Action |
|---|---|---|---|---|
|  |  |  |  | Redirect: workflow verification required |
| home |  |  | home | URL present: workflow verification required |
| social/connections/callback | authGuard | authGuard | social/connections/callback | URL present: workflow verification required |
| billing | organizationAuthGuard | organizationAuthGuard | billing | URL present: workflow verification required |
| confirmpayment/:intentid/:intentsecretkey |  |  | confirmpayment/:intentid/:intentsecretkey | URL present: workflow verification required |
| paymentsources | organizationAuthGuard | authGuard | paymentsources | URL present: workflow verification required |
| addcard | authGuard | authGuard | addcard | URL present: workflow verification required |
| addbank | authGuard | authGuard | addbank | URL present: workflow verification required |
| verifybankaccount/:paymethodId | authGuard | authGuard | verifybankaccount/:paymethodId | URL present: workflow verification required |
| sponsor |  |  | sponsor | URL present: workflow verification required |
| sponsor/:ownerId/:campaignId |  |  | sponsor/:ownerId/:campaignId | URL present: workflow verification required |
| sponsornonprofit | individualAuthGuard | individualAuthGuard | sponsornonprofit | URL present: workflow verification required |
| onboarded | individualAuthGuard |  | onboarded | Redirect: workflow verification required |
| pricing |  |  | pricing | URL present: workflow verification required |
| aboutus |  |  | aboutus | Redirect: workflow verification required |
| contactus |  |  | contactus | Redirect: workflow verification required |
| termsofservice |  |  | termsofservice | URL present: workflow verification required |
| recurringdonation |  |  | recurringdonation | URL present: workflow verification required |
| privacypolicy |  |  | privacypolicy | Redirect: workflow verification required |
| dashboard | organizationAuthGuard | organizationAuthGuard | dashboard | URL present: workflow verification required |
| organization-dashboard | organizationAuthGuard | authGuard | organization-dashboard | URL present: workflow verification required |
| unsubscribe |  |  | unsubscribe | URL present: workflow verification required |
| redirect |  |  | redirect | URL present: workflow verification required |
| spotlight |  |  | spotlight | Redirect: workflow verification required |
| ticket |  |  | ticket | URL present: workflow verification required |
| admission |  |  | admission | URL present: workflow verification required |
| schedulepayment |  |  | schedulepayment | URL present: workflow verification required |
| solutions/donationpages/campaignscreate |  |  | solutions/donationpages/campaignscreate | URL present: workflow verification required |
| solutions/donationpages/homepagesolution |  |  | solutions/donationpages/homepagesolution | URL present: workflow verification required |
| solutions/individualdonor/individualsolution |  |  | solutions/individualdonor/individualsolution | URL present: workflow verification required |
| solutions/revenuechannel/storecreate |  |  | solutions/revenuechannel/storecreate | URL present: workflow verification required |
| solutions/revenuechannel/eventcreate |  |  | solutions/revenuechannel/eventcreate | URL present: workflow verification required |
| solutions/revenuechannel/classcreate |  |  | solutions/revenuechannel/classcreate | URL present: workflow verification required |
| solutions/revenuechannel/rafflecreate |  |  | solutions/revenuechannel/rafflecreate | URL present: workflow verification required |
| solutions/revenuechannel/auctioncreate |  |  | solutions/revenuechannel/auctioncreate | URL present: workflow verification required |
| solutions/backoffice/crmsolution |  |  | solutions/backoffice/crmsolution | URL present: workflow verification required |
| solutions/backoffice/usingreport |  |  | solutions/backoffice/usingreport | URL present: workflow verification required |
| solutions/backoffice/orgaccountfeatures |  |  | solutions/backoffice/orgaccountfeatures | URL present: workflow verification required |
| solutions/backoffice/download |  |  | solutions/backoffice/download | URL present: workflow verification required |
| feature/backoffice |  |  | feature/backoffice | URL present: workflow verification required |
| feature/backoffice/realtime |  |  | feature/backoffice/realtime | URL present: workflow verification required |
| feature/backoffice/crm |  |  | feature/backoffice/crm | URL present: workflow verification required |
| feature/backoffice/staff-member-management |  |  | feature/backoffice/staff-member-management | URL present: workflow verification required |
| feature/revenuechannel |  |  | feature/revenuechannel | URL present: workflow verification required |
| feature/revenuechannel/donationstore |  |  | feature/revenuechannel/donationstore | URL present: workflow verification required |
| feature/revenuechannel/raffles |  |  | feature/revenuechannel/raffles | URL present: workflow verification required |
| feature/revenuechannel/auctions |  |  | feature/revenuechannel/auctions | URL present: workflow verification required |
| feature/revenuechannel/events |  |  | feature/revenuechannel/events | URL present: workflow verification required |
| feature/revenuechannel/class |  |  | feature/revenuechannel/class | URL present: workflow verification required |
| feature/donationandpromotion |  |  | feature/donationandpromotion | URL present: workflow verification required |
| feature/donationandpromotion/whitelabel |  |  | feature/donationandpromotion/whitelabel | URL present: workflow verification required |
| feature/donationandpromotion/campaignmanagement |  |  | feature/donationandpromotion/campaignmanagement | URL present: workflow verification required |
| feature/donationandpromotion/donoremprowerment |  |  | feature/donationandpromotion/donoremprowerment | URL present: workflow verification required |
| feature/donationandpromotion/pledgedonation |  |  | feature/donationandpromotion/pledgedonation | URL present: workflow verification required |
| feature/donationandpromotion/scantodonate |  |  | feature/donationandpromotion/scantodonate | URL present: workflow verification required |
| feature/donationandpromotion/webdonatefeature |  |  | feature/donationandpromotion/webdonatefeature | URL present: workflow verification required |
| feature/donationandpromotion/donorposter |  |  | feature/donationandpromotion/donorposter | URL present: workflow verification required |
| feature/donationandpromotion/downloadqrcode |  |  | feature/donationandpromotion/downloadqrcode | URL present: workflow verification required |
| feature/donationandpromotion/sponsordonation |  |  | feature/donationandpromotion/sponsordonation | URL present: workflow verification required |
| feature/donationandpromotion/socialmedia |  |  | feature/donationandpromotion/socialmedia | URL present: workflow verification required |
| partners |  |  | partners | URL present: workflow verification required |
| partners/partnership-program |  |  | partners/partnership-program | URL present: workflow verification required |
| partners/whypartner |  |  | partners/whypartner | URL present: workflow verification required |
| partners/become-partner |  |  | partners/become-partner | URL present: workflow verification required |
| auth/login |  |  | auth/login | URL present: workflow verification required |
| auth/forgotpassword |  |  | auth/forgotpassword | URL present: workflow verification required |
| auth/forgotusername |  |  | auth/forgotusername | URL present: workflow verification required |
| auth/emailverification |  |  | auth/emailverification | URL present: workflow verification required |
| auth/eincheck |  |  | auth/eincheck | URL present: workflow verification required |
| auth/updatepassword |  |  | auth/updatepassword | URL present: workflow verification required |
| signup |  |  | signup | Redirect: workflow verification required |
| signup/account-onboarding | authGuard | authGuard | signup/account-onboarding | URL present: workflow verification required |
| signup/stripe-privacy |  | — | — | No direct URL match: inspect aliases/workflow |
| signup/stripe-verification |  | authGuard | signup/stripe-verification | URL present: workflow verification required |
| signup/individualsignup |  |  | signup/individualsignup | URL present: workflow verification required |
| signup/organizationsignup |  |  | signup/organizationsignup | URL present: workflow verification required |
| signup/individual-stripe-privacy |  | — | — | No direct URL match: inspect aliases/workflow |
| signup/uploaddeterminationletter |  | organizationAuthGuard | signup/uploaddeterminationletter | URL present: workflow verification required |
| signup/nonprofitinfo |  | organizationAuthGuard | signup/nonprofitinfo | URL present: workflow verification required |
| downloads | organizationAuthGuard |  | downloads | Redirect: workflow verification required |
| whitelabelrecurringsignup |  |  | whitelabelrecurringsignup | URL present: workflow verification required |
| whitelabelrecurringsignup/:name |  |  | whitelabelrecurringsignup/:name | URL present: workflow verification required |
| individualdashboard | individualAuthGuard | individualAuthGuard | individualdashboard | URL present: workflow verification required |
| individualdashboard/recurringdonations | individualAuthGuard | individualAuthGuard | individualdashboard/recurringdonations | URL present: workflow verification required |
| individualdashboard/rewardeligibility |  | individualAuthGuard | individualdashboard/rewardeligibility | URL present: workflow verification required |
| individualdashboard/referrals |  | individualAuthGuard | individualdashboard/referrals | URL present: workflow verification required |
| individualdashboard/sponsortracking | individualAuthGuard | individualAuthGuard | individualdashboard/sponsortracking | URL present: workflow verification required |
| individualdashboard/pledgedonation | individualAuthGuard | individualAuthGuard | individualdashboard/pledgedonation | URL present: workflow verification required |
| individualdashboard/pledgedonation/:campaignId | individualAuthGuard | individualAuthGuard | individualdashboard/pledgedonation/:campaignId | URL present: workflow verification required |
| individualdashboard/pledgedonation/:campaignId/:schedulePaymentId | individualAuthGuard | individualAuthGuard | individualdashboard/pledgedonation/:campaignId/:schedulePaymentId | URL present: workflow verification required |
| individualdashboard/individualdonor | individualAuthGuard | individualAuthGuard | individualdashboard/individualdonor | URL present: workflow verification required |
| individualdashboard/settings | individualAuthGuard | individualAuthGuard | individualdashboard/settings | URL present: workflow verification required |
| individualdashboard/individualtrackdonation | individualAuthGuard | individualAuthGuard | individualdashboard/individualtrackdonation | URL present: workflow verification required |
| individual/recuringsetup/:campaignId | individualAuthGuard | individualAuthGuard | individual/recuringsetup/:campaignId | URL present: workflow verification required |
| individual/recuringsetup/:campaignId/:schedulePaymentId | individualAuthGuard | individualAuthGuard | individual/recuringsetup/:campaignId/:schedulePaymentId | URL present: workflow verification required |
| individual/pledgedonation/:campaignId | individualAuthGuard | individualAuthGuard | individual/pledgedonation/:campaignId | URL present: workflow verification required |
| individual/pledgedonation/:campaignId/:schedulePaymentId | individualAuthGuard | individualAuthGuard | individual/pledgedonation/:campaignId/:schedulePaymentId | URL present: workflow verification required |
| event | organizationAuthGuard | authGuard | event | URL present: workflow verification required |
| event/add | organizationAuthGuard | authGuard | event/add | URL present: workflow verification required |
| event/edit/:eventid | organizationAuthGuard | authGuard | event/edit/:eventid | URL present: workflow verification required |
| event/attributes | organizationAuthGuard | authGuard | event/attributes | URL present: workflow verification required |
| event/attributes/add | organizationAuthGuard | authGuard | event/attributes/add | URL present: workflow verification required |
| event/attributes/edit/:attributeid | organizationAuthGuard | authGuard | event/attributes/edit/:attributeid | URL present: workflow verification required |
| event/:eventid/tickettypes | organizationAuthGuard | authGuard | event/:eventid/tickettypes | URL present: workflow verification required |
| event/:eventid/tickettypes/add | organizationAuthGuard | authGuard | event/:eventid/tickettypes/add | URL present: workflow verification required |
| event/:eventid/tickettypes/edit/:tickettypeid | organizationAuthGuard | authGuard | event/:eventid/tickettypes/edit/:tickettypeid | URL present: workflow verification required |
| event/orders | organizationAuthGuard | authGuard | event/orders | URL present: workflow verification required |
| event/orderedit/:orderid | organizationAuthGuard | authGuard | event/orderedit/:orderid | URL present: workflow verification required |
| event/pricecategory | organizationAuthGuard | authGuard | event/pricecategory | URL present: workflow verification required |
| event/pricecategory/add | organizationAuthGuard | authGuard | event/pricecategory/add | URL present: workflow verification required |
| event/pricecategory/edit/:price_category_id | organizationAuthGuard | authGuard | event/pricecategory/edit/:price_category_id | URL present: workflow verification required |
| event/promocodes | organizationAuthGuard | authGuard | event/promocodes | URL present: workflow verification required |
| event/promocodes/add | organizationAuthGuard | authGuard | event/promocodes/add | URL present: workflow verification required |
| event/promocodes/edit/:promo_code_id | organizationAuthGuard | authGuard | event/promocodes/edit/:promo_code_id | URL present: workflow verification required |
| event/sponsorshippackages | organizationAuthGuard | authGuard, organizationAuthGuard | event/sponsorshippackages | URL present: workflow verification required |
| event/sponsorshippackages/add | organizationAuthGuard | authGuard, organizationAuthGuard | event/sponsorshippackages/add | URL present: workflow verification required |
| event/sponsorshippackages/edit/:package_id | organizationAuthGuard | authGuard, organizationAuthGuard | event/sponsorshippackages/edit/:package_id | URL present: workflow verification required |
| staffmember | organizationAuthGuard | authGuard, staffManagementGuard | staffmember | URL present: workflow verification required |
| staffmember/add | organizationAuthGuard | authGuard, staffManagementGuard | staffmember/add | URL present: workflow verification required |
| staffmember/edit/:staffid | organizationAuthGuard | authGuard, staffManagementGuard | staffmember/edit/:staffid | URL present: workflow verification required |
| raffle | organizationAuthGuard | authGuard | raffle | URL present: workflow verification required |
| raffle/add | organizationAuthGuard | authGuard | raffle/add | URL present: workflow verification required |
| raffle/edit/:raffleid | organizationAuthGuard | authGuard | raffle/edit/:raffleid | URL present: workflow verification required |
| raffle/:raffleid/prizes/add | organizationAuthGuard | authGuard | raffle/:raffleid/prizes/add | URL present: workflow verification required |
| raffle/:raffleid/prizes/edit/:raffleprizeid | organizationAuthGuard | authGuard | raffle/:raffleid/prizes/edit/:raffleprizeid | URL present: workflow verification required |
| raffle/drawing/:raffleid | organizationAuthGuard | authGuard | raffle/drawing/:raffleid | URL present: workflow verification required |
| raffle/winners/:raffleid | organizationAuthGuard | authGuard | raffle/winners/:raffleid | URL present: workflow verification required |
| raffle/winners/:raffleid/detail/:drawingid | organizationAuthGuard | authGuard | raffle/winners/:raffleid/detail/:drawingid | URL present: workflow verification required |
| raffle/promocodes | organizationAuthGuard | authGuard | raffle/promocodes | URL present: workflow verification required |
| raffle/promocodes/add | organizationAuthGuard | authGuard | raffle/promocodes/add | URL present: workflow verification required |
| raffle/promocodes/edit/:promo_code_id | organizationAuthGuard | authGuard | raffle/promocodes/edit/:promo_code_id | URL present: workflow verification required |
| crm |  | authGuard | crm | URL present: workflow verification required |
| crm/socialplatforms | organizationAuthGuard | authGuard | crm/socialplatforms | URL present: workflow verification required |
| crm/contacts | organizationAuthGuard | authGuard | crm/contacts | URL present: workflow verification required |
| crm/contacts/add | organizationAuthGuard | authGuard | crm/contacts/add | URL present: workflow verification required |
| crm/contacts/edit/:contactid | organizationAuthGuard | authGuard | crm/contacts/edit/:contactid | URL present: workflow verification required |
| crm/contact-groups | organizationAuthGuard | authGuard | crm/contact-groups | URL present: workflow verification required |
| crm/contact-group/add | organizationAuthGuard | authGuard | crm/contact-group/add | URL present: workflow verification required |
| crm/contact-group/edit/:contact_group_id | organizationAuthGuard | authGuard | crm/contact-group/edit/:contact_group_id | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-notes | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-notes | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-note/add | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-note/add | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-note/edit/:donor_contact_note_id | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-note/edit/:donor_contact_note_id | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-pledges | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-pledges | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-pledge/add | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-pledge/add | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-pledge/edit/:donor_pledge_id | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-pledge/edit/:donor_pledge_id | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-documents | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-documents | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-document/add | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-document/add | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-document/edit/:donor_contact_document_id | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-document/edit/:donor_contact_document_id | URL present: workflow verification required |
| crm/email-marketing | organizationAuthGuard | authGuard | crm/email-marketing | URL present: workflow verification required |
| crm/email-marketing/from-emails | organizationAuthGuard | authGuard | crm/email-marketing/from-emails | URL present: workflow verification required |
| crm/email-marketing/from-emails/add | organizationAuthGuard | authGuard | crm/email-marketing/from-emails/add | URL present: workflow verification required |
| crm/email-marketing/from-emails/edit/:address_id | organizationAuthGuard | authGuard | crm/email-marketing/from-emails/edit/:address_id | URL present: workflow verification required |
| crm/email-templates | organizationAuthGuard | authGuard | crm/email-templates | URL present: workflow verification required |
| crm/email-templates/add | organizationAuthGuard | authGuard | crm/email-templates/add | URL present: workflow verification required |
| crm/email-templates/edit/:emailtemplateid | organizationAuthGuard | authGuard | crm/email-templates/edit/:emailtemplateid | URL present: workflow verification required |
| crm/email/create | organizationAuthGuard | authGuard | crm/email/create | URL present: workflow verification required |
| crm/email/edit/:id/:type | organizationAuthGuard | authGuard | crm/email/edit/:id/:type | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-pledge/donate/:donor_pledge_id | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-pledge/donate/:donor_pledge_id | URL present: workflow verification required |
| crm/contacts/:contact_id/contact-pledge/donate/:donor_pledge_id/pledge-donation/add | organizationAuthGuard | authGuard | crm/contacts/:contact_id/contact-pledge/donate/:donor_pledge_id/pledge-donation/add | URL present: workflow verification required |
| store | organizationAuthGuard | authGuard | store | URL present: workflow verification required |
| store/orders | organizationAuthGuard | authGuard | store/orders | URL present: workflow verification required |
| store/orderedit/:orderid | organizationAuthGuard | authGuard | store/orderedit/:orderid | URL present: workflow verification required |
| store/add | organizationAuthGuard | authGuard | store/add | URL present: workflow verification required |
| store/edit/:storeid | organizationAuthGuard | authGuard | store/edit/:storeid | URL present: workflow verification required |
| store/:storeid/item/add | organizationAuthGuard | authGuard | store/:storeid/item/add | URL present: workflow verification required |
| store/:storeid/item/edit/:storeitemid | organizationAuthGuard | authGuard | store/:storeid/item/edit/:storeitemid | URL present: workflow verification required |
| store/attributes | organizationAuthGuard | authGuard | store/attributes | URL present: workflow verification required |
| store/attributes/add | organizationAuthGuard | authGuard | store/attributes/add | URL present: workflow verification required |
| store/attributes/edit/:attributeid | organizationAuthGuard | authGuard | store/attributes/edit/:attributeid | URL present: workflow verification required |
| store/promocodes | organizationAuthGuard | authGuard | store/promocodes | URL present: workflow verification required |
| store/promocodes/add | organizationAuthGuard | authGuard | store/promocodes/add | URL present: workflow verification required |
| store/promocodes/edit/:promo_code_id | organizationAuthGuard | authGuard | store/promocodes/edit/:promo_code_id | URL present: workflow verification required |
| auction | organizationAuthGuard | authGuard | auction | URL present: workflow verification required |
| auction/add | organizationAuthGuard | authGuard | auction/add | URL present: workflow verification required |
| auction/edit/:auctionid | organizationAuthGuard | authGuard | auction/edit/:auctionid | URL present: workflow verification required |
| auction/:auctionid/auctionitem/add | organizationAuthGuard | authGuard | auction/:auctionid/auctionitem/add | URL present: workflow verification required |
| auction/:auctionid/auctionitem/edit/:auctionitemid | organizationAuthGuard | authGuard | auction/:auctionid/auctionitem/edit/:auctionitemid | URL present: workflow verification required |
| auction/auctionitem | organizationAuthGuard | authGuard | auction/auctionitem | URL present: workflow verification required |
| auction/winners/:auctionid | organizationAuthGuard | authGuard | auction/winners/:auctionid | URL present: workflow verification required |
| campaign | organizationAuthGuard | authGuard | campaign | URL present: workflow verification required |
| campaign/add | authGuard | authGuard | campaign/add | URL present: workflow verification required |
| campaign/edit/:campaignId | authGuard | authGuard | campaign/edit/:campaignId | URL present: workflow verification required |
| campaign/managecampaignupdates/:campaignId |  | authGuard | campaign/managecampaignupdates/:campaignId | URL present: workflow verification required |
| campaign/managecampaignupdates/:campaignId/add |  | authGuard | campaign/managecampaignupdates/:campaignId/add | URL present: workflow verification required |
| campaign/managecampaignupdates/:campaignId/edit/:id |  | authGuard | campaign/managecampaignupdates/:campaignId/edit/:updateId | Parameter names differ: inspect consumer |
| campaign/:campaignId/setupintake | authGuard | authGuard | campaign/:campaignId/setupintake | URL present: workflow verification required |
| reports | organizationAuthGuard | authGuard | reports | URL present: workflow verification required |
| reports/campaignsummary | organizationAuthGuard | authGuard | reports/campaignsummary | URL present: workflow verification required |
| reports/donorsummary | organizationAuthGuard | authGuard | reports/donorsummary | URL present: workflow verification required |
| reports/newdonorlist | organizationAuthGuard | authGuard | reports/newdonorlist | URL present: workflow verification required |
| class | organizationAuthGuard | authGuard | class | URL present: workflow verification required |
| class/add | organizationAuthGuard | authGuard | class/add | URL present: workflow verification required |
| class/edit/:classid | organizationAuthGuard | authGuard | class/edit/:classid | URL present: workflow verification required |
| class/orders | organizationAuthGuard | authGuard | class/orders | URL present: workflow verification required |
| class/orderedit/:orderid | organizationAuthGuard | authGuard | class/orderedit/:orderid | URL present: workflow verification required |
| class/promocodes | organizationAuthGuard | authGuard | class/promocodes | URL present: workflow verification required |
| class/promocodes/add | organizationAuthGuard | authGuard | class/promocodes/add | URL present: workflow verification required |
| class/promocodes/edit/:promo_code_id | organizationAuthGuard | authGuard | class/promocodes/edit/:promo_code_id | URL present: workflow verification required |
| class/enrollment | organizationAuthGuard | authGuard | class/enrollment | URL present: workflow verification required |
| class/transportation-service | organizationAuthGuard | authGuard | class/transportation-service | URL present: workflow verification required |
| class/transportation-service/add | organizationAuthGuard | authGuard | class/transportation-service/add | URL present: workflow verification required |
| class/transportation-service/edit/:id | organizationAuthGuard | authGuard | class/transportation-service/edit/:id | URL present: workflow verification required |
| class/scheduled-pickups/:organizationid/:classid/:sessionid |  |  | class/scheduled-pickups/:organizationid/:classid/:sessionid | URL present: workflow verification required |
| class/scheduled-pickups | organizationAuthGuard | authGuard | class/scheduled-pickups | URL present: workflow verification required |
| class/scheduled-pickups/details/:organizationid/:classid/:sessionid/:pickupid |  |  | class/scheduled-pickups/details/:organizationid/:classid/:sessionid/:pickupid | URL present: workflow verification required |
| class/scheduled-pickups/details/:classid/:sessionid/:pickupid | organizationAuthGuard | authGuard | class/scheduled-pickups/details/:classid/:sessionid/:pickupid | URL present: workflow verification required |
| whitelabelpledgesignup |  |  | whitelabelpledgesignup | URL present: workflow verification required |
| whitelabelpledgesignup/:name |  |  | whitelabelpledgesignup/:name | URL present: workflow verification required |
| individualpledgedonationhistory |  | individualAuthGuard | individualpledgedonationhistory | URL present: workflow verification required |
| individualpledgedonationhistory/:organizaitonId/:contactId/:donor_pledge_id |  | individualAuthGuard | individualpledgedonationhistory/:organization_id/:donor_contact_id/:donor_pledge_id | Parameter names differ: inspect consumer |
| newindividualpledgedonation | individualAuthGuard | individualAuthGuard | newindividualpledgedonation | URL present: workflow verification required |
| newindividualpledgedonation/individual/recuringsetup/newindividualpledgedonation/:campaignId/:schedulePaymentId | individualAuthGuard | individualAuthGuard | newindividualpledgedonation/individual/recuringsetup/newindividualpledgedonation/:campaignId/:schedulePaymentId | URL present: workflow verification required |
| newindividualpledgedonation/newindividualaddnewpledgedonation | individualAuthGuard | individualAuthGuard | newindividualpledgedonation/newindividualaddnewpledgedonation | URL present: workflow verification required |
| newindividualpledgedonation/individual/recuringsetup/newindividualpledgedonation/:campaignId/:schedulePaymentId/edit | individualAuthGuard | individualAuthGuard | newindividualpledgedonation/individual/recuringsetup/newindividualpledgedonation/:campaignId/:schedulePaymentId/edit | URL present: workflow verification required |
| newuiindividualpledgedonation | individualAuthGuard | individualAuthGuard | newuiindividualpledgedonation | URL present: workflow verification required |
| newuiindividualpledgedonation/add | individualAuthGuard | individualAuthGuard | newuiindividualpledgedonation/add | URL present: workflow verification required |
| account/profile | authGuard | authGuard | account/profile | URL present: workflow verification required |
| account/organizationprofile | organizationAuthGuard | authGuard | account/organizationprofile | URL present: workflow verification required |
| account/subscription | organizationAuthGuard | authGuard | account/subscription | URL present: workflow verification required |
| account/bankingactivities | authGuard | authGuard | account/bankingactivities | URL present: workflow verification required |
| account/changepassword |  | authGuard | account/changepassword | URL present: workflow verification required |
| account/messages | authGuard | authGuard | account/messages | URL present: workflow verification required |
| account/referrals | organizationAuthGuard | authGuard | account/referrals | URL present: workflow verification required |
| account/socialplatforms |  |  | account/socialplatforms | Redirect: workflow verification required |
| account/socialplatforms/callback | authGuard | authGuard, organizationAuthGuard | account/socialplatforms/callback | URL present: workflow verification required |
| incentives |  |  | incentives | Redirect: workflow verification required |
| incentives/referrals | authGuard | authGuard | incentives/referrals | URL present: workflow verification required |
| incentives/rewards | authGuard | authGuard | incentives/rewards | URL present: workflow verification required |
| incentives/rewardeligibility |  |  | incentives/rewardeligibility | Redirect: workflow verification required |
| operations | operationsGuard | authGuard, operationsAccessGuard | operations | URL present: workflow verification required |
| operations/add | operationsGuard, organizationAuthGuard | authGuard, operationsAccessGuard | operations/add | URL present: workflow verification required |
| operations/edit/:programId | operationsGuard, organizationAuthGuard | authGuard, operationsAccessGuard | operations/edit/:programId | URL present: workflow verification required |
| operations/spotlight/add | operationsGuard, organizationAuthGuard | authGuard, operationsAccessGuard | operations/spotlight/add | URL present: workflow verification required |
| operations/spotlight/edit/:spotlightId | operationsGuard, organizationAuthGuard | authGuard, operationsAccessGuard | operations/spotlight/edit/:spotlightId | URL present: workflow verification required |
| community | organizationAuthGuard | authGuard | community | URL present: workflow verification required |
| community/accept |  |  | community/accept | URL present: workflow verification required |
| team/member/invite |  |  | team/member/invite | URL present: workflow verification required |
| team/captain/:teamid/:campaignid |  |  | team/captain/:teamid/:campaignid | URL present: workflow verification required |
| ai-assistant | organizationAuthGuard | authGuard | ai-assistant | URL present: workflow verification required |
| ai-assistant/:chatid | organizationAuthGuard | authGuard | ai-assistant/:chatid | URL present: workflow verification required |
| ai-assistant/:chatid/scheduled/:assetid/completed | organizationAuthGuard | authGuard | ai-assistant/:chatid/scheduled/:assetid/completed | URL present: workflow verification required |
| personalization | organizationAuthGuard | authGuard | personalization | URL present: workflow verification required |
| ** |  |  | ** | Redirect: workflow verification required |
