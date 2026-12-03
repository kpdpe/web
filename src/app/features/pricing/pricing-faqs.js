// Web NewsubscriptionPlanComponent FAQ groups. Conflicting legacy fee percentages
// are resolved through the existing comparison model, not a second set of prices.
export const pricingFaqGroups = [
    { title: 'Fees & Pricing', questions: [
            { question: 'Is the Free plan really free forever?', answer: 'Yes. The Free tier has no monthly subscription fee. Standard processing and platform fees still apply. See the plan comparison for fees by transaction type. You can upgrade anytime for more tools.' },
            { question: 'Are there any hidden fees?', answer: 'No. Payment processing is passed through at cost; cards typically cost 2.2% + $0.30 and ACH 0.8%, which may vary by card, network, or region. Platform fees are shown in the plan comparison. Donors can optionally cover fees at checkout; when they do, your cost on that gift is $0.' },
            { question: 'How do fees work—and can donors cover them?', answer: 'Processing is passed through at cost; platform fees depend on the plan and transaction type. At checkout, donors see “I’ll cover fees (+$X.XX)”. If selected, fees are added on top and your organization receives the full intended gift. The option is clearly itemized and easy to uncheck.' },
            { question: 'How fast do we receive funds (payouts)?', answer: 'Payout timing is handled by your payment processor and can vary by method/bank. Card payouts typically arrive in a few business days; ACH may take slightly longer.' },
        ] },
    { title: 'Technical & Setup', questions: [
            { question: 'Do we need developers or IT resources to use GGA?', answer: 'No. You can launch campaigns without code. All plans support brandable pages (logo/colors/images). On Impact, full white-label with a custom domain is available (usually a simple DNS update by your IT).' },
            { question: 'Can we use our own brand/domain?', answer: 'All plans allow brandable pages (logo, colors, media). Impact adds full white-label: custom domain and removal of GGA branding.' },
            { question: 'Do you support multi-account banking or multi-chapter setups?', answer: 'Yes—on Impact. Assign multiple bank accounts per organization or campaign, and use multi-chapter/community tools with centralized oversight and roll-up reporting.' },
        ] },
    { title: 'Usage & Upgrades', questions: [
            { question: 'What happens if we outgrow our plan?', answer: 'Upgrade anytime. Your campaigns, data, and settings stay intact—new features unlock immediately.' },
            { question: 'Can we cancel anytime?', answer: 'Yes. You can cancel a paid plan at any time; billing stops at the end of your current term. You can continue on the Free plan.' },
            { question: 'How do plan upgrades and add-ons work?', answer: 'To upgrade your plan or add add-ons, log in and go to the “My Account” page, then select the “Subscription” tab. From there, you can upgrade your current plan or choose specific add-ons. All changes take effect immediately and will be reflected in your next billing cycle.' },
        ] },
    { title: 'Fundraising & Donations', questions: [
            { question: 'Are donations tax-deductible, and do you send receipts?', answer: 'Donations may be tax-deductible depending on your organization’s status and local laws. GGA automatically sends donor tax receipts with your organization’s details after each successful donation.' },
            { question: 'Which payment methods do you support?', answer: 'We accept all major credit and debit cards, including Visa, Mastercard, American Express, and Discover. You can also pay using ACH bank transfers or digital wallets like Apple Pay and Google Pay.' },
            { question: 'Can donors make recurring donations?', answer: 'Yes, donors can make recurring donations and cancel them anytime. An account isn’t required to set up recurring donations, but creating one gives donors access to a personal dashboard where they can track their giving history and even sponsor nonprofits.' },
        ] },
    { title: 'Security & Support', questions: [
            { question: 'Is GGA secure?', answer: 'Yes. Payments are processed by PCI-compliant providers, and we support 3D Secure verification (when supported) to help reduce fraud and chargebacks. We never display raw card numbers.' },
            { question: 'What support do we get?', answer: 'All plans include 24×7 support and onboarding resources. Grow gets Priority support; Impact includes a dedicated success manager.' },
            { question: 'Is donor information protected?', answer: 'Yes, all transactions are PCI-compliant and support 3D Secure (when available), helping to reduce fraud and chargebacks.' },
        ] },
];
