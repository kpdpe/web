# SMS rejection investigation and local fixes

The DEV send Lambda rejected the test request at 2026-10-05T12:01:51Z with HTTP business status 400: Contact is not eligible for SMS at this destination. Request ID: f1d107fc-e73d-48e7-acef-247fc7d15e41. No provider delivery occurred for this request.

The CRM cached view showed 9493785274, whereas the authoritative DonorContact record contained (245) 342-6632 and no SMSOptIn attribute. PhoneOptIn was true. Phone opt-in does not establish SMS consent.

Local frontend fixes: read canonical sms_optin, reject phone_optin as SMS consent, honor explicit false/null SMS consent, preserve inactive exclusions; run every SMS service response through shared assertApiSuccess; do not change PhoneOptIn when recording SMS consent; label accepted requests and estimated credits without asserting provider delivery or locally deducting an estimated charge.

Local backend fixes: CRMAPIGetContact and CRMAPIGetContacts call existing CRMOperation readers with useCache:false, so contact displays and edits match the current records used by SMS eligibility. Deployment is required for these two changes to affect DEV: scanpay_get_donor_contact and scanpay_get_donor_contacts. These reads now incur database reads instead of contact-list cache hits.

No contact phone or consent was modified, no additional SMS was sent, and no deployment was performed. Explicit SMS consent and correction of the saved destination remain required for this contact before a retry.
