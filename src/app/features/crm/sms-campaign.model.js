const yes = (value) => value === true || value === "true";
export const smsContactId = (contact) => String(contact["contact_id"] || contact["ContactID"] || contact["id"] || "");
export const smsPhone = (contact) => String(contact["phone"] ||
    contact["mobile_phone"] ||
    contact["mobile"] ||
    contact["ToPhoneNumber"] ||
    "").trim();
export const smsContactName = (contact) => `${contact["first_name"] || ""} ${contact["last_name"] || ""}`.trim() ||
    String(contact["email"] || smsPhone(contact) || "Unnamed Contact");
export const smsOptedOut = (contact) => yes(contact["sms_opted_out"]) || yes(contact["is_suppressed"]);
export function smsHasConsent(contact) {
    const consentKey = ["sms_optin", "SMSOptIn", "sms_opt_in"].find((key) => Object.prototype.hasOwnProperty.call(contact, key));
    if (consentKey)
        return yes(contact[consentKey]);
    return (yes(contact["text_optin"]) || yes(contact["sms_consent"]) || yes(contact["phone_optin"]) || yes(contact["phoneoptin"]) || yes(contact["PhoneOptIn"]));
}
export function smsExclusion(contact) {
    if (contact["is_active"] === false || contact["IsActive"] === false)
        return "Inactive contact";
    if (yes(contact["is_archived"]))
        return "Archived contact";
    if (!smsPhone(contact))
        return "No mobile number";
    if (smsOptedOut(contact))
        return "Opted out of SMS";
    if (!smsHasConsent(contact))
        return "Contact is not eligible to receive SMS";
    return "";
}
export function smsAudience(contacts) {
    const seen = new Set();
    return contacts.filter((contact) => {
        const key = smsContactId(contact) || smsPhone(contact);
        if (!key || seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
}
export function personalizeSms(body, contact, organization) {
    return body
        .replace(/{{\s*first_name\s*}}/gi, () => String(contact["first_name"] || "Supporter"))
        .replace(/{{\s*last_name\s*}}/gi, () => String(contact["last_name"] || ""))
        .replace(/{{\s*organization_name\s*}}/gi, () => organization)
        .replace(/{{\s*phone\s*}}/gi, () => smsPhone(contact));
}
export function smsPayload(body, contact, organization) {
    const message = personalizeSms(body, contact, organization);
    return {
        contact_id: smsContactId(contact),
        ContactID: smsContactId(contact),
        to_phone_number: smsPhone(contact),
        ToPhoneNumber: smsPhone(contact),
        body: message,
        Body: message,
    };
}
export function normalizeSmsMessage(value) {
    const status = String(value["status"] || value["Status"] || "")
        .toLowerCase()
        .trim();
    return {
        ...value,
        id: String(value["MessageID"] ||
            value["message_id"] ||
            value["text_message_id"] ||
            value["id"] ||
            value["ID"] ||
            ""),
        contact_id: value["ContactID"] || value["contact_id"] || "",
        to_phone_number: value["ToPhoneNumber"] ||
            value["to_phone_number"] ||
            value["phone_number"] ||
            "",
        body: value["Body"] || value["body"] || "",
        status,
        direction: String(value["Direction"] || value["direction"] || "outbound").toLowerCase(),
        provider: value["Provider"] || value["provider"] || "",
        error_code: value["ErrorCode"] || value["error_code"] || "",
        error_message: value["ErrorMessage"] || value["error_message"] || "",
        messageDate: smsDate(value["SentAt"] ||
            value["SentAtUtc"] ||
            value["sent_at"] ||
            value["sent_at_utc"] ||
            value["sent_date_utc"] ||
            value["ScheduledAtUtc"] ||
            value["scheduled_at_utc"] ||
            value["scheduled_date_utc"] ||
            value["CreateDate"] ||
            value["create_date"] ||
            value["created_at"] ||
            value["FailedAtUtc"] ||
            value["failed_at_utc"]),
        scheduledDate: smsDate(value["ScheduledAtUtc"] ||
            value["scheduled_at_utc"] ||
            value["scheduled_date_utc"]),
        sentDate: smsDate(value["SentAt"] ||
            value["SentAtUtc"] ||
            value["sent_at"] ||
            value["sent_at_utc"] ||
            value["sent_date_utc"] ||
            value["CreateDate"] ||
            value["create_date"]),
        recipients: value["RecipientCount"] ??
            value["recipients"] ??
            value["recipient_count"] ??
            1,
        delivered: value["DeliveredCount"] ??
            value["delivered_count"] ??
            (status === "delivered" ? 1 : 0),
        failed: value["FailedCount"] ??
            value["failed_count"] ??
            (status === "failed" ? 1 : 0),
    };
}
export function smsDate(value) {
    if (!value)
        return null;
    const text = String(value);
    const utcText = /^\d{4}-\d{2}-\d{2}T/.test(text) && !/(Z|[+-]\d{2}:?\d{2})$/i.test(text)
        ? text + "Z"
        : text;
    const date = value instanceof Date ? value : new Date(utcText);
    return Number.isFinite(date.getTime()) ? date : null;
}
export function smsSegmentInfo(body) {
    // GSM extension characters consume two septets; other characters use UCS-2.
    const gsm = /^[@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&'()*+,\-./0-9:;<=>?¡A-ZÄÖÑÜ§¿a-zäöñüà^{}\\\[\]~|€]*$/;
    const unicode = !gsm.test(body);
    const length = unicode
        ? body.length
        : body.length + (body.match(/[\^{}\\\[\]~|€]/g)?.length || 0);
    const segments = !length
        ? 0
        : length <= (unicode ? 70 : 160)
            ? 1
            : Math.ceil(length / (unicode ? 67 : 153));
    return `${body.length} characters · ${segments} SMS segments (${unicode ? "Unicode" : "GSM-7"})`;
}
