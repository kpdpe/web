import { describe, expect, it } from 'vitest';
import { smsAudience, smsExclusion, smsPayload, normalizeSmsMessage, smsSegmentInfo, analyzeSmsMessage, computeGroupSummary, computeCombinedSummary, } from './sms-campaign.model';

describe('SMS donor engagement source contracts', () => {
  it('prioritizes explicit SMS consent over legacy phone opt-in', () => {
    expect(smsExclusion({ phone: '9493785274', phone_optin: true })).toBe('');
    expect(smsExclusion({ phone: '9493785274', sms_optin: true })).toBe('');
    expect(smsExclusion({ phone: '9493785274', sms_optin: null, text_optin: true })).toBe('Contact is not eligible to receive SMS');
    expect(smsExclusion({ phone: '9493785274', sms_optin: false, text_optin: true, phone_optin: true })).toBe('Contact is not eligible to receive SMS');
    expect(smsExclusion({ phone: '9493785274', SMSOptIn: true, is_active: false })).toBe('Inactive contact');
  });
  it('requires explicit consent and excludes opted-out and archived contacts', () => {
    expect(smsExclusion({ phone: '123' })).toBe('Contact is not eligible to receive SMS');
    expect(smsExclusion({ phone: '123', text_optin: 'true' })).toBe('');
    expect(smsExclusion({ phone: '123', text_optin: true, sms_opted_out: 'true' })).toBe('Opted out of SMS');
    expect(smsExclusion({ phone: '123', text_optin: true, is_archived: true })).toBe('Archived contact');
    expect(smsExclusion({ text_optin: true })).toBe('No mobile number');
  });
  it('deduplicates group and directly selected contacts', () => {
    expect(smsAudience([{ contact_id: 'a' }, { ContactID: 'a' }, { id: 'b' }, {}])).toHaveLength(2);
  });
  it('personalizes tokens and preserves both source payload casings', () => {
    const payload = smsPayload('Hi {{first_name}} {{last_name}}, {{organization_name}}: {{phone}}', { contact_id: 'a', first_name: '$&', last_name: 'Smith', phone: '123' }, 'Our Org');
    expect(payload.body).toBe('Hi $& Smith, Our Org: 123');
    expect(payload.Body).toBe(payload.body);
    expect(payload.ContactID).toBe('a');
    expect(payload.ToPhoneNumber).toBe('123');
  });
  it('normalizes source message aliases and parses timestamp dates', () => {
    const row = normalizeSmsMessage({ MessageID: 'm', Status: 'SENT', Body: 'Hello', ScheduledAtUtc: '2026-10-01T13:00:00Z', SentAt: '2026-09-01T12:00:00Z', DeliveredCount: 0 });
    expect(row['id']).toBe('m');
    expect(row['status']).toBe('sent');
    expect(row['sentDate']).toEqual(new Date('2026-09-01T12:00:00Z'));
    expect(row['delivered']).toBe(0);
    expect(normalizeSmsMessage({})['sentDate']).toBeNull();
  });
  it('handles standard, extension and Unicode segment lengths', () => {
    expect(smsSegmentInfo('a'.repeat(160))).toContain('1 SMS segments');
    expect(smsSegmentInfo('a'.repeat(161))).toContain('2 SMS segments');
    expect(smsSegmentInfo('^'.repeat(81))).toContain('2 SMS segments');
    expect(smsSegmentInfo('你'.repeat(71))).toContain('2 SMS segments (Unicode)');
  });

  it('accurately analyzes GSM-7, extended characters, and Unicode credits', () => {
    const gsm1 = analyzeSmsMessage('Hello world', 10);
    expect(gsm1.encoding).toBe('GSM-7');
    expect(gsm1.segmentsPerRecipient).toBe(1);
    expect(gsm1.estimatedSmsCredits).toBe(10);
    const gsmExt = analyzeSmsMessage('Price: €100', 5);
    expect(gsmExt.encoding).toBe('GSM-7');
    expect(gsmExt.encodedLength).toBe(12);
    const ucs = analyzeSmsMessage('Special announcement 🎉', 100);
    expect(ucs.encoding).toBe('Unicode');
    expect(ucs.segmentsPerRecipient).toBe(1);
    expect(ucs.estimatedSmsCredits).toBe(100);
    const longUnicode = analyzeSmsMessage('🎉'.repeat(40), 10);
    expect(longUnicode.segmentsPerRecipient).toBe(2);
    expect(longUnicode.estimatedSmsCredits).toBe(20);
  });

  it('computes group summaries and combined audience summaries correctly', () => {
    const contacts = [
      { contact_id: '1', phone: '123', email: 'a@test.com', text_optin: true },
      { contact_id: '2', phone: '456', email: 'b@test.com', text_optin: true, sms_opted_out: true },
      { contact_id: '3', phone: '', email: 'c@test.com', text_optin: true },
      { contact_id: '4', phone: '789', email: '', text_optin: true },
    ];

    const groupSummary = computeGroupSummary('g1', 'Group 1', contacts);
    expect(groupSummary.totalContacts).toBe(4);
    expect(groupSummary.contactsWithPhone).toBe(3);
    expect(groupSummary.contactsWithEmail).toBe(3);
    expect(groupSummary.smsOptOut).toBe(1);
    expect(groupSummary.eligibleForSms).toBe(2); // contacts 1 and 4

    const combined = computeCombinedSummary(contacts, 1, 4);
    expect(combined.uniqueContacts).toBe(4);
    expect(combined.eligibleForSms).toBe(2);
    expect(combined.contactsWithPhone).toBe(3);
    expect(combined.smsOptOut).toBe(1);
  });
});


describe('SMS multipart boundary parity', () => {
  it('keeps GSM escape sequences and surrogate pairs within segments', () => {
    expect(analyzeSmsMessage('ÆæßÉ\f').encoding).toBe('GSM-7');
    expect(analyzeSmsMessage('^'.repeat(153)).segmentsPerRecipient).toBe(3);
    expect(analyzeSmsMessage('😀'.repeat(67)).segmentsPerRecipient).toBe(3);
  });
});
