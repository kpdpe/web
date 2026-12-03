import { Component } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
const _forTrack0 = ($index, $item) => $item.title;
function LegalPage_For_11_Conditional_5_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const item_r1 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r1);
} }
function LegalPage_For_11_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "ul");
    i0.ɵɵrepeaterCreate(1, LegalPage_For_11_Conditional_5_For_2_Template, 2, 1, "li", null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const section_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵrepeater(section_r2.items);
} }
function LegalPage_For_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "article", 5)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵdomElementEnd();
    i0.ɵɵconditionalCreate(5, LegalPage_For_11_Conditional_5_Template, 3, 0, "ul");
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const section_r2 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r2.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r2.text);
    i0.ɵɵadvance();
    i0.ɵɵconditional(section_r2.items?.length ? 5 : -1);
} }
export class LegalPage {
    router;
    get title() {
        if (this.router.url.startsWith('/privacy-policy'))
            return 'Privacy Policy';
        if (this.router.url.startsWith('/data-deletion-policy'))
            return 'Data Deletion Policy';
        return 'Terms of Service';
    }
    get description() {
        if (this.router.url.startsWith('/privacy-policy')) {
            return 'How GiveAnywhere handles privacy, account information, donor data, and related website activity.';
        }
        if (this.router.url.startsWith('/data-deletion-policy')) {
            return 'How account holders and users can request deletion of applicable GiveAnywhere account or personal data.';
        }
        return 'The terms that govern use of GiveAnywhere services, websites, fundraising tools, and related platform experiences.';
    }
    get sections() {
        if (this.router.url.startsWith('/privacy-policy')) {
            return [
                {
                    title: 'Information we collect',
                    text: 'GiveAnywhere collects information needed to operate fundraising, giving, account, support, and website experiences.',
                    items: [
                        'Account and organization information such as names, email addresses, phone numbers, roles, organization details, billing details, and login activity.',
                        'Campaign, event, donor, supporter, transaction, receipt, QR-code, referral, promotion, and fundraising activity submitted or generated through the platform.',
                        'Website and device information such as browser type, approximate location, referring pages, pages viewed, and interaction data used for security, analytics, and service improvement.',
                    ],
                },
                {
                    title: 'How we use information',
                    text: 'We use information to provide, secure, support, and improve GiveAnywhere and related fundraising services.',
                    items: [
                        'Operate campaigns, giving pages, events, supporter management, outreach, reporting, receipts, and account administration.',
                        'Process support requests, communicate service updates, prevent misuse, troubleshoot issues, and maintain platform reliability.',
                        'Understand product usage and fundraising workflows so GiveAnywhere can improve recommendations, onboarding, education, and user experience.',
                    ],
                },
                {
                    title: 'Donor and nonprofit data',
                    text: 'Donor and campaign records are sensitive nonprofit operating data. GiveAnywhere uses this information to support the nonprofit’s fundraising activity and related donor experience.',
                    items: [
                        'Nonprofit account holders are responsible for the campaign content, donor communications, and lawful use of supporter information they collect through the platform.',
                        'Donor information may be visible to the nonprofit organization connected to the campaign or giving experience.',
                        'GiveAnywhere does not sell donor lists. We may share information with service providers only as needed to operate the platform, process transactions, provide support, or comply with applicable obligations.',
                    ],
                },
                {
                    title: 'Payments and service providers',
                    text: 'GiveAnywhere may rely on payment processors, hosting providers, analytics tools, communication providers, security vendors, and other service providers to operate the service.',
                    items: [
                        'Payment-related information may be handled by payment processors under their own terms and privacy practices.',
                        'Service providers are expected to use information only to provide contracted services or meet legal obligations.',
                        'Some services may process information outside the state or country where a user or nonprofit is located.',
                    ],
                },
                {
                    title: 'Cookies, analytics, and communications',
                    text: 'GiveAnywhere may use cookies, local storage, similar technologies, and analytics tools to operate the website, remember preferences, preserve referral or promotion context, and improve the experience.',
                    items: [
                        'Users may be able to limit cookies through browser settings, but some features may not work properly without required cookies or local storage.',
                        'Service emails, receipts, account notices, and security messages may be sent when needed to operate the platform.',
                        'Marketing communications may include unsubscribe or preference options where required.',
                    ],
                },
                {
                    title: 'Security, retention, and choices',
                    text: 'GiveAnywhere uses reasonable administrative, technical, and organizational safeguards designed to protect information. No online service can guarantee absolute security.',
                    items: [
                        'Information may be retained as long as needed to provide the service, support nonprofit records, meet legal or accounting requirements, resolve disputes, and protect the platform.',
                        'Users may request access, correction, or deletion of applicable personal information by contacting support.',
                        'Some records may be retained when deletion is not legally, operationally, or transactionally available.',
                    ],
                },
                {
                    title: 'Children, changes, and contact',
                    text: 'GiveAnywhere is intended for use by organizations, adults, and authorized users. We may update this policy as the platform, laws, or operating practices change.',
                    items: [
                        'If you believe a child has provided personal information without proper authorization, contact us so we can review the request.',
                        'Material updates may be reflected by changing the “Last updated” date or providing another appropriate notice.',
                        'Privacy questions can be directed to support@gogiveanywhere.com or GiveAnywhere, 2512 Chambers Rd, Suite #105, Tustin, CA 92780.',
                    ],
                },
            ];
        }
        if (this.router.url.startsWith('/data-deletion-policy')) {
            return [
                {
                    title: 'Who may request deletion',
                    text: 'Users, donors, and authorized nonprofit account holders may contact GiveAnywhere to request deletion of applicable personal, account, or organization-related information.',
                    items: [
                        'Requests should include enough detail to identify the account, email address, campaign, organization, donor record, or transaction involved.',
                        'GiveAnywhere may need to verify the requester’s identity or authority before acting on a deletion request.',
                        'Requests involving nonprofit-controlled donor records may require coordination with the nonprofit organization connected to the record.',
                    ],
                },
                {
                    title: 'What may be deleted',
                    text: 'Deletion may apply to profile information, account records, saved preferences, certain support records, and other personal information where deletion is legally and operationally available.',
                    items: [
                        'Account deletion may limit or remove access to campaigns, supporter management, reporting, and related platform features.',
                        'Nonprofit administrators should export or preserve records they need before requesting deletion of organization data.',
                        'Deletion of a public campaign or resource may not automatically remove copies already shared by users, search engines, social platforms, or third-party websites.',
                    ],
                },
                {
                    title: 'Records we may retain',
                    text: 'Some records may need to be retained when deletion is not legally, financially, operationally, or security-wise available.',
                    items: [
                        'Transaction, receipt, payout, tax, accounting, chargeback, fraud-prevention, audit, and compliance records.',
                        'Records needed to resolve disputes, enforce agreements, protect users, maintain security, or comply with legal obligations.',
                        'Backup copies for a limited period until they are overwritten through normal backup and retention processes.',
                    ],
                },
                {
                    title: 'Payment processor and third-party records',
                    text: 'GiveAnywhere may not be able to delete information held by independent payment processors, banks, social platforms, analytics providers, email providers, or other third parties.',
                    items: [
                        'Users may need to contact those third parties directly for requests governed by their own policies.',
                        'GiveAnywhere can remove or limit data in systems it controls where the request is verified and deletion is available.',
                        'Donation receipts or transaction confirmations already sent to donors or nonprofit administrators may remain in recipient inboxes or records.',
                    ],
                },
                {
                    title: 'How to submit a request',
                    text: 'Send deletion questions or requests to support@gogiveanywhere.com.',
                    items: [
                        'Use the email address associated with the account when possible.',
                        'Include the organization name, campaign name, donor email, transaction reference, or other details that help locate the record.',
                        'GiveAnywhere will review the request and respond with the next step, confirmation, or explanation when a record cannot be deleted.',
                    ],
                },
            ];
        }
        return [
            {
                title: 'Agreement to these terms',
                text: 'These Terms and Conditions govern access to and use of GiveAnywhere websites, applications, fundraising tools, account features, donation experiences, partner experiences, and related services.',
                items: [
                    'By using GiveAnywhere, users agree to follow these terms and applicable laws.',
                    'If an individual uses GiveAnywhere on behalf of an organization, that individual represents that they are authorized to act for that organization.',
                    'Additional plan, payment, processor, partner, campaign, or service terms may apply to specific features.',
                ],
            },
            {
                title: 'Use of the platform',
                text: 'GiveAnywhere provides fundraising, giving, campaign, event, communication, reporting, supporter-management, and related platform services for nonprofit organizations, donors, partners, and authorized users.',
                items: [
                    'Users must provide accurate account, organization, campaign, payment, and contact information.',
                    'Users are responsible for maintaining account security and for activity that occurs under their login credentials.',
                    'GiveAnywhere may update, suspend, limit, or discontinue features as needed to operate, improve, or protect the service.',
                ],
            },
            {
                title: 'Nonprofit and campaign responsibilities',
                text: 'Organizations and campaign owners are responsible for the accuracy, legality, and appropriateness of their fundraising activity.',
                items: [
                    'Campaign owners must have the rights and authority needed to publish campaign content, collect donations, sell tickets or merchandise, run events, and communicate with supporters.',
                    'Organizations are responsible for fundraising registrations, disclosures, tax treatment, receipts, donor communications, raffle or auction rules, and other obligations that apply to their activities.',
                    'GiveAnywhere may remove or restrict campaigns, content, or accounts that appear misleading, unlawful, harmful, abusive, or inconsistent with platform requirements.',
                ],
            },
            {
                title: 'Donations, payments, fees, and refunds',
                text: 'Transactions may be processed through third-party payment processors and may be subject to processor rules, payment-method requirements, chargebacks, reversals, and applicable fees.',
                items: [
                    'Published pricing and platform fees may vary by plan, feature, campaign type, or add-on.',
                    'Optional donor fee coverage may allow donors to help cover fees where available.',
                    'Refunds, failed payments, disputes, chargebacks, and payout timing may depend on the payment processor, payment method, nonprofit policy, and applicable law.',
                ],
            },
            {
                title: 'Donor and supporter experience',
                text: 'Donors and supporters are responsible for reviewing campaign information before giving, registering, buying, or participating.',
                items: [
                    'GiveAnywhere provides technology that helps organizations present fundraising experiences, but campaign owners are responsible for campaign promises, descriptions, impact statements, and follow-up.',
                    'Donor information may be shared with the nonprofit organization connected to the campaign or giving experience.',
                    'Supporters should contact the nonprofit or GiveAnywhere support if they have questions about a transaction or receipt.',
                ],
            },
            {
                title: 'Acceptable use',
                text: 'Users may not misuse GiveAnywhere or use it in a way that harms donors, nonprofits, partners, other users, or the platform.',
                items: [
                    'Do not submit unlawful, deceptive, infringing, abusive, hateful, harassing, or harmful content.',
                    'Do not attempt unauthorized access, interfere with security controls, scrape the service, distribute malware, or overload platform systems.',
                    'Do not use GiveAnywhere to impersonate others, misrepresent affiliation, evade sanctions, or support prohibited activity.',
                ],
            },
            {
                title: 'Content and intellectual property',
                text: 'Users retain responsibility for campaign, organization, image, logo, text, donor communication, and other content they submit to GiveAnywhere.',
                items: [
                    'Users grant GiveAnywhere the rights needed to host, display, process, transmit, and operate submitted content as part of the service.',
                    'GiveAnywhere names, logos, designs, software, documentation, and platform materials are owned by GiveAnywhere or its licensors.',
                    'Users may not copy, resell, reverse engineer, or misuse platform materials except as allowed by these terms or written permission.',
                ],
            },
            {
                title: 'Third-party services',
                text: 'GiveAnywhere may connect with payment processors, communication providers, analytics tools, hosting services, social platforms, and other third-party services.',
                items: [
                    'Third-party services may have their own terms, privacy policies, fees, limits, and support obligations.',
                    'GiveAnywhere is not responsible for third-party service outages, independent policies, or actions outside GiveAnywhere control.',
                    'Users are responsible for reviewing third-party requirements when using connected services.',
                ],
            },
            {
                title: 'Disclaimers and limitation of liability',
                text: 'GiveAnywhere works to provide a reliable fundraising platform, but the service is provided without promises that every campaign will meet its goal or that every feature will be uninterrupted or error-free.',
                items: [
                    'GiveAnywhere does not guarantee fundraising results, donor participation, campaign performance, tax treatment, legal compliance, or uninterrupted availability.',
                    'To the fullest extent allowed by law, GiveAnywhere is not liable for indirect, incidental, special, consequential, or punitive damages arising from use of the service.',
                    'Some jurisdictions do not allow certain limitations, so some limitations may not apply to every user.',
                ],
            },
            {
                title: 'Termination, changes, and contact',
                text: 'GiveAnywhere may update these terms as the platform, business, or legal requirements change. Continued use after changes means the updated terms apply.',
                items: [
                    'Users may stop using the service or contact support for account help.',
                    'GiveAnywhere may suspend or terminate accounts that violate these terms, create risk, or misuse the platform.',
                    'Questions about these terms can be directed to support@gogiveanywhere.com or GiveAnywhere, 2512 Chambers Rd, Suite #105, Tustin, CA 92780.',
                ],
            },
        ];
    }
    constructor(router) {
        this.router = router;
    }
    static ɵfac = function LegalPage_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || LegalPage)(i0.ɵɵdirectiveInject(i1.Router)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LegalPage, selectors: [["app-legal-page"]], decls: 12, vars: 2, consts: [[1, "page-hero", "compact"], [1, "eyebrow"], [1, "lede"], [1, "legal-updated"], [1, "section-block", "legal-content"], [1, "card"]], template: function LegalPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "Legal");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(3, "h1");
            i0.ɵɵtext(4);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(5, "p", 2);
            i0.ɵɵtext(6);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(7, "p", 3);
            i0.ɵɵtext(8, "Last updated: September 13, 2026");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(9, "section", 4);
            i0.ɵɵrepeaterCreate(10, LegalPage_For_11_Template, 6, 3, "article", 5, _forTrack0);
            i0.ɵɵdomElementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.title);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.description);
            i0.ɵɵadvance(4);
            i0.ɵɵrepeater(ctx.sections);
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LegalPage, [{
        type: Component,
        args: [{ selector: 'app-legal-page', template: "<section class=\"page-hero compact\">\n  <p class=\"eyebrow\">Legal</p>\n  <h1>{{ title }}</h1>\n  <p class=\"lede\">{{ description }}</p>\n  <p class=\"legal-updated\">Last updated: September 13, 2026</p>\n</section>\n\n<section class=\"section-block legal-content\">\n  @for (section of sections; track section.title) {\n    <article class=\"card\">\n      <h2>{{ section.title }}</h2>\n      <p>{{ section.text }}</p>\n      @if (section.items?.length) {\n        <ul>\n          @for (item of section.items; track item) {\n            <li>{{ item }}</li>\n          }\n        </ul>\n      }\n    </article>\n  }\n</section>\n" }]
    }], () => [{ type: i1.Router }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LegalPage, { className: "LegalPage", filePath: "src/app/features/legal/legal.page.ts", lineNumber: 9 }); })();
