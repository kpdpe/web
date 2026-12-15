export type SmsRecord = Record<string, unknown>;
const yes = (value: unknown) => value === true || value === "true";
export const smsContactId = (contact: SmsRecord) => String(contact["contact_id"] || contact["ContactID"] || contact["id"] || "");
export const smsPhone = (contact: SmsRecord) => String(contact["phone"] || contact["mobile_phone"] || contact["mobile"] || contact["ToPhoneNumber"] || "").trim();
export const smsContactName = (contact: SmsRecord) => `${contact["first_name"] || ""} ${contact["last_name"] || ""}`.trim() || String(contact["email"] || smsPhone(contact) || "Unnamed Contact");
export const smsOptedOut = (contact: SmsRecord) => yes(contact["sms_opted_out"]) || yes(contact["is_suppressed"]);
export function smsHasConsent(contact: SmsRecord): boolean {
  const consentKey = ["sms_optin", "SMSOptIn", "sms_opt_in"].find(key => Object.prototype.hasOwnProperty.call(contact, key));
  if (consentKey) return yes(contact[consentKey]);
  return (yes(contact["text_optin"]) || yes(contact["sms_consent"]) || yes(contact["phone_optin"]) || yes(contact["phoneoptin"]) || yes(contact["PhoneOptIn"]));
}
export function smsExclusion(contact: SmsRecord): string {
  if (contact["is_active"] === false || contact["IsActive"] === false) return "Inactive contact";
  if (yes(contact["is_archived"])) return "Archived contact";
  if (!smsPhone(contact)) return "No mobile number";
  if (smsOptedOut(contact)) return "Opted out of SMS";
  if (!smsHasConsent(contact)) return "Contact is not eligible to receive SMS";
  return "";
}
export function smsAudience(contacts: readonly SmsRecord[]): SmsRecord[] {
  const seen = new Set<string>();
  return contacts.filter((contact) => {
    const key = smsContactId(contact) || smsPhone(contact);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
export function personalizeSms(body: string, contact: SmsRecord, organization: string): string {
  return body
    .replace(/{{\s*first_name\s*}}/gi, () =>
      String(contact["first_name"] || "Supporter"),
    )
    .replace(/{{\s*last_name\s*}}/gi, () => String(contact["last_name"] || ""))
    .replace(/{{\s*organization_name\s*}}/gi, () => organization)
    .replace(/{{\s*phone\s*}}/gi, () => smsPhone(contact));
}
export function appendSmsSignature(body: string, signature: string): string {
  return signature.trim() ? `${body.trim()}\n${signature.trim()}` : body;
}
export function smsPayload(body: string, contact: SmsRecord, organization: string, signature = '', countryCode = 'US') {
  const message = appendSmsSignature(personalizeSms(body, contact, organization), signature);
  return {
    contact_id: smsContactId(contact),
    ContactID: smsContactId(contact),
    to_phone_number: smsPhone(contact),
    ToPhoneNumber: smsPhone(contact),
    country_code: countryCode,
    CountryCode: countryCode,
    body: message,
    Body: message,
  };
}
export function normalizeSmsMessage(value: SmsRecord): SmsRecord {
  const status = String(value["status"] || value["Status"] || "").toLowerCase().trim();
  return {
    ...value,
    id: String(value["MessageID"] || value["message_id"] || value["text_message_id"] || value["id"] || value["ID"] || ""),
    contact_id: value["ContactID"] || value["contact_id"] || "",
    to_phone_number: value["ToPhoneNumber"] || value["to_phone_number"] || value["phone_number"] || "",
    body: value["Body"] || value["body"] || "",
    status,
    direction: String(value["Direction"] || value["direction"] || "outbound").toLowerCase(),
    provider: value["Provider"] || value["provider"] || "",
    error_code: value["ErrorCode"] || value["error_code"] || "",
    error_message: value["ErrorMessage"] || value["error_message"] || "",
    messageDate: smsDate(value["SentAt"] || value["SentAtUtc"] || value["sent_at"] || value["sent_at_utc"] || value["sent_date_utc"] || value["ScheduledAtUtc"] || value["scheduled_at_utc"] || value["scheduled_date_utc"] || value["CreateDate"] || value["create_date"] || value["created_at"] || value["FailedAtUtc"] || value["failed_at_utc"]),
    scheduledDate: smsDate(value["ScheduledAtUtc"] || value["scheduled_at_utc"] || value["scheduled_date_utc"]),
    sentDate: smsDate(value["SentAt"] || value["SentAtUtc"] || value["sent_at"] || value["sent_at_utc"] || value["sent_date_utc"] || value["CreateDate"] || value["create_date"]),
    recipients: value["RecipientCount"] ?? value["recipients"] ?? value["recipient_count"] ?? 1,
    delivered: value["DeliveredCount"] ?? value["delivered_count"] ?? (status === "delivered" ? 1 : 0),
    failed: value["FailedCount"] ?? value["failed_count"] ?? (status === "failed" ? 1 : 0),
  };
}
export function smsDate(value: unknown): Date | null {
  if (!value) return null;
  const text = String(value);
  const utcText = /^\d{4}-\d{2}-\d{2}T/.test(text) && !/(Z|[+-]\d{2}:?\d{2})$/i.test(text)
    ? text + "Z"
    : text;
  const date = value instanceof Date ? value : new Date(utcText);
  return Number.isFinite(date.getTime()) ? date : null;
}
const GSM_7_BASIC =
  "@\u00a3$\u00a5\u00e8\u00e9\u00f9\u00ec\u00f2\u00c7\n\u00d8\u00f8\r\u00c5\u00e5\u0394_\u03a6\u0393\u039b\u03a9\u03a0\u03a8\u03a3\u0398\u039e\u00c6\u00e6\u00df\u00c9" +
  " !\"#\u00a4%&'()*+,-./0123456789:;<=>?" +
  "\u00a1ABCDEFGHIJKLMNOPQRSTUVWXYZ\u00c4\u00d6\u00d1\u00dc\u00a7" +
  "\u00bfabcdefghijklmnopqrstuvwxyz\u00e4\u00f6\u00f1\u00fc\u00e0";
const GSM_7_EXTENDED = "\f^{}\\[~]|\u20ac";

export interface SmsAnalysis {
  encoding: "GSM-7" | "Unicode";
  characterCount: number;
  encodedLength: number;
  segmentsPerRecipient: number;
  singleSegmentLimit: number;
  multipartSegmentLimit: number;
  eligibleRecipients: number;
  estimatedSmsCredits: number;
}

export function analyzeSmsMessage(message: string, eligibleRecipients = 0): SmsAnalysis {
  const text = message || "";
  let isGsm7 = true;
  let gsmSeptets = 0;
  for (const char of text) {
    if (GSM_7_BASIC.includes(char)) {
      gsmSeptets += 1;
    } else if (GSM_7_EXTENDED.includes(char)) {
      gsmSeptets += 2;
    } else {
      isGsm7 = false;
      break;
    }
  }

  let encoding: "GSM-7" | "Unicode";
  let encodedLength: number;
  let singleSegmentLimit: number;
  let multipartSegmentLimit: number;

  if (isGsm7) {
    encoding = "GSM-7";
    encodedLength = gsmSeptets;
    singleSegmentLimit = 160;
    multipartSegmentLimit = 153;
  } else {
    encoding = "Unicode";
    encodedLength = countUtf16Units(text);
    singleSegmentLimit = 70;
    multipartSegmentLimit = 67;
  }

  let segmentsPerRecipient: number;
  if (encodedLength === 0) {
    segmentsPerRecipient = 0;
  } else if (encodedLength <= singleSegmentLimit) {
    segmentsPerRecipient = 1;
  } else {
    // Keep GSM escape sequences and Unicode surrogate pairs in the same segment.
    segmentsPerRecipient = 1;
    let used = 0;
    for (const char of text) {
      const width = isGsm7 ? (GSM_7_EXTENDED.includes(char) ? 2 : 1) : char.length;
      if (used + width > multipartSegmentLimit) {
        segmentsPerRecipient++;
        used = 0;
      }
      used += width;
    }
  }

  return {
    encoding,
    characterCount: [...text].length,
    encodedLength,
    segmentsPerRecipient,
    singleSegmentLimit,
    multipartSegmentLimit,
    eligibleRecipients,
    estimatedSmsCredits: segmentsPerRecipient * eligibleRecipients,
  };
}

function countUtf16Units(text: string): number {
  let units = 0;
  for (const char of text) {
    const codePoint = char.codePointAt(0) ?? 0;
    units += codePoint > 0xffff ? 2 : 1;
  }
  return units;
}

export function smsSegmentInfo(body: string): string {
  const analysis = analyzeSmsMessage(body, 0);
  const { characterCount, segmentsPerRecipient, encoding } = analysis;
  return `${characterCount} characters · ${segmentsPerRecipient} SMS segments (${encoding})`;
}

export interface DonorGroupSummary {
  donorGroupId: string;
  donorGroupName: string;
  totalContacts: number;
  contactsWithEmail: number;
  contactsWithPhone: number;
  emailOptOut: number;
  smsOptOut: number;
  eligibleForEmail: number;
  eligibleForSms: number;
}

export interface CombinedAudienceSummary {
  selectedGroupCount: number;
  totalGroupMemberships: number;
  uniqueContacts: number;
  contactsWithEmail: number;
  contactsWithPhone: number;
  emailOptOut: number;
  smsOptOut: number;
  eligibleForEmail: number;
  eligibleForSms: number;
}

export function computeCombinedSummary(audience: readonly SmsRecord[], selectedGroupCount: number, totalGroupMemberships: number): CombinedAudienceSummary {
  const contactsWithPhone = audience.filter((c) => !!smsPhone(c)).length;
  const smsOptOut = audience.filter((c) => smsOptedOut(c)).length;
  const eligibleForSms = audience.filter((c) => !smsExclusion(c)).length;
  const contactsWithEmail = audience.filter((c) => !!String(c["email"] || "").trim()).length;
  const emailOptOut = audience.filter((c) => c["email_opted_out"] === true || c["email_opted_out"] === "true" || c["emailoptin"] === false || c["emailoptin"] === "false").length;
  const eligibleForEmail = audience.filter((c) => !!String(c["email"] || "").trim() && c["email_opted_out"] !== true && c["email_opted_out"] !== "true").length;
  return {
    selectedGroupCount,
    totalGroupMemberships,
    uniqueContacts: audience.length,
    contactsWithEmail,
    contactsWithPhone,
    emailOptOut,
    smsOptOut,
    eligibleForEmail,
    eligibleForSms,
  };
}

export function computeGroupSummary(groupId: string, groupName: string, contacts: readonly SmsRecord[]): DonorGroupSummary {
  const totalContacts = contacts.length;
  const contactsWithEmail = contacts.filter((c) => !!String(c["email"] || "").trim()).length;
  const contactsWithPhone = contacts.filter((c) => !!smsPhone(c)).length;
  const emailOptOut = contacts.filter((c) => c["email_opted_out"] === true || c["email_opted_out"] === "true" || c["emailoptin"] === false || c["emailoptin"] === "false").length;
  const smsOptOut = contacts.filter((c) => smsOptedOut(c)).length;
  const eligibleForEmail = contacts.filter((c) => !!String(c["email"] || "").trim() && c["email_opted_out"] !== true && c["email_opted_out"] !== "true").length;
  const eligibleForSms = contacts.filter((c) => !smsExclusion(c)).length;
  return {
    donorGroupId: groupId,
    donorGroupName: groupName,
    totalContacts,
    contactsWithEmail,
    contactsWithPhone,
    emailOptOut,
    smsOptOut,
    eligibleForEmail,
    eligibleForSms,
  };
}

export interface SmsSendResult {
  targeted: number;
  sentToProvider: number;
  skipped: number;
  optedOut: number;
  invalidPhone: number;
  suppressed: number;
  smsSegments: number;
  creditsConsumed: number;
}

/** Estimate each personalized message; token expansion can change encoding and segments. */
export function analyzeSmsAudienceMessage(body: string, recipients: readonly SmsRecord[], organization: string, signature = ''): SmsAnalysis {
  const analyses = recipients.map(contact => analyzeSmsMessage(smsPayload(body, contact, organization, signature).body, 1));
  if (!analyses.length) return analyzeSmsMessage(appendSmsSignature(body, signature), 0);
  const largest = analyses.reduce((a, b) => b.segmentsPerRecipient > a.segmentsPerRecipient || (b.segmentsPerRecipient === a.segmentsPerRecipient && b.encodedLength > a.encodedLength) ? b : a);
  return {
    ...largest,
    encoding: analyses.some(value => value.encoding === 'Unicode') ? 'Unicode' : 'GSM-7',
    characterCount: Math.max(...analyses.map(value => value.characterCount)),
    eligibleRecipients: recipients.length,
    estimatedSmsCredits: analyses.reduce((sum, value) => sum + value.estimatedSmsCredits, 0),
  };
}

export interface BulkPreviewInfo {
  estimatedCredits: number;
  eligibleRecipients: number;
  totalContacts: number;
  segmentsPerRecipient: number;
  excludedCount: number;
  optedOutCount: number;
  invalidPhoneCount: number;
  bodyPreview: string;
  campaignId: string;
  trackingStatus: string;
  raw: Record<string, unknown>;
}

export function parseBulkPreviewResponse(response: unknown, fallbackRecipients = 0): BulkPreviewInfo {
  const record = (response && typeof response === 'object' && !Array.isArray(response) ? ((response as Record<string, unknown>)['data'] as Record<string, unknown>) || (response as Record<string, unknown>) : {}) as Record<string, unknown>;

  const summary = record['recipient_summary'] as Record<string, unknown> | undefined;
  const source = { ...summary, ...record };
  const num = (keys: string[]): number | undefined => {
    for (const key of keys) {
      const val = source[key];
      if (typeof val === 'number' && Number.isFinite(val)) return val;
      if (typeof val === 'string' && val.trim() && !Number.isNaN(Number(val))) return Number(val);
    }
    return undefined;
  };

  const eligibleRecipients = num([
    'eligible_recipient_count', 'EligibleRecipientCount',
    'eligible_contacts', 'EligibleContacts',
    'eligible_recipients', 'EligibleRecipients',
    'recipient_count', 'RecipientCount',
    'recipients', 'Recipients',
    'total_recipients', 'TotalRecipients',
    'eligible', 'Eligible',
    'count', 'Count',
  ]) ?? fallbackRecipients;

  const totalContacts = num([
    'selected_contact_count', 'total_contact_count', 'TotalContactCount',
    'total_contacts', 'TotalContacts',
    'total', 'Total',
    'contacts', 'Contacts',
  ]) ?? eligibleRecipients;

  const segmentsPerRecipient = num([
    'credits_per_recipient',
    'segments_per_recipient', 'SegmentsPerRecipient',
    'segments_per_message', 'SegmentsPerMessage',
    'segments', 'Segments',
    'sms_segments', 'SmsSegments',
  ]) ?? 1;

  const estimatedCredits = num([
    'sms_credits', 'SmsCredits',
    'credits', 'Credits',
    'estimated_sms_credits', 'EstimatedSmsCredits',
    'credits_required', 'CreditsRequired',
    'credits_used', 'CreditsUsed',
    'total_credits', 'TotalCredits',
    'estimated_credits', 'EstimatedCredits',
  ]) ?? (eligibleRecipients * segmentsPerRecipient);

  const excludedCount = num([
    'excluded_contact_count', 'ExcludedContactCount',
    'excluded', 'Excluded',
    'excluded_contacts', 'ExcludedContacts',
    'skipped', 'Skipped',
  ]) ?? Math.max(0, totalContacts - eligibleRecipients);

  const optedOutCount = num([
    'opted_out', 'OptedOut',
    'opted_out_count', 'OptedOutCount',
    'sms_opt_out', 'SmsOptOut',
  ]) ?? 0;

  const invalidPhoneCount = num([
    'invalid_phone', 'InvalidPhone',
    'invalid_phone_count', 'InvalidPhoneCount',
  ]) ?? 0;

  return {
    estimatedCredits,
    eligibleRecipients,
    totalContacts,
    segmentsPerRecipient,
    excludedCount,
    optedOutCount,
    invalidPhoneCount,
    bodyPreview: String(record['body_preview'] || ''),
    campaignId: String(record['text_message_campaign_id'] || ''),
    trackingStatus: String(record['tracking_status'] || 'untracked'),
    raw: record,
  };
}
/** Keep General Fund's Offering identity explicit in every send and preview. */
export function smsTrackingResource(selection: string): {resource_id: string; resource_type: 'campaign' | 'offering'} {
  return selection.startsWith('offering:')
    ? {resource_id: selection.slice('offering:'.length), resource_type: 'offering'}
    : {resource_id: selection, resource_type: 'campaign'};
}

/** Resolve only our known SMS routes when replacing a scheduled message. */
export function smsTrackingLinkMessageId(link: string): string | null {
  try {
    const url = new URL(link);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    if (url.hostname === 'api.gogiveanywhere.com') {
      return /^\/(?:dev|prod)\/sms\/l\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(url.pathname)?.[1].toLowerCase() || null;
    }
    if (url.hostname !== 'tinyurl.gogiveanywhere.com') return null;
    const token = /^\/s\/[dp]\/([A-Za-z0-9_-]{21}[AQgw])$/.exec(url.pathname)?.[1];
    if (!token) return null;
    const bytes = atob(token.replaceAll('-', '+').replaceAll('_', '/') + '==');
    const hex = Array.from(bytes, c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
    return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
  } catch { return null; }
}
