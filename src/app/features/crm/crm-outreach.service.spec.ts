import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { ApiClientService } from '../../core/api/api-client.service';
import { CrmOutreachService } from './crm-outreach.service';

describe('SMS API business failures', () => {
  const failures = [
    { Status: 400, Message: 'Contact is not eligible for SMS at this destination.' },
    { errorType: 'Exception', errorMessage: '{"Status":400,"Message":"Contact is not eligible"}' },
    { data: { status: 'Failed' } },
  ];
  for (const failure of failures) {
    it(`rejects failure response ${JSON.stringify(failure)} for every SMS mutation`, async () => {
      const client = { post: () => of(failure), requestWithBody: () => of(failure) } as unknown as ApiClientService;
      const service = new CrmOutreachService(client);
      const requests = [
        service.sendTextMessage('org', {}),
        service.sendBulkTextMessages('org', [{}]),
        service.scheduleTextMessage('org', {}),
        service.updateTextConsent('org', true, {}),
        service.cancelTextMessage('org', 'message'),
      ];
      for (const request of requests) await expect(firstValueFrom(request)).rejects.toThrow();
    });
  }
  it('preserves a successful response', async () => {
    const response = { MessageID: 'message', Status: 'Sent', ProviderMessageID: 'provider' };
    const service = new CrmOutreachService({ post: () => of(response) } as unknown as ApiClientService);
    expect(await firstValueFrom(service.sendTextMessage('org', {}))).toBe(response);
  });
});

describe('SMS Lambda rejection details', () => {
  it.each([
    [400, 'Invalid phone number'],
    [400, 'Monthly limit exceeded'],
    [429, 'You do not have enough SMS credits to send these text messages. This send requires 12 SMS credits, but only 3 are available. Add SMS credits, reduce the number of recipients, or shorten your message and try again.'],
  ])('preserves status %s and message for single, bulk, and scheduled SMS', async (status, message) => {
    const response = { errorType: 'Exception', errorMessage: JSON.stringify({ Status: status, Message: message }), stackTrace: ['internal'] };
    const service = new CrmOutreachService({ post: () => of(response) } as unknown as ApiClientService);
    for (const request of [service.sendTextMessage('org', {}), service.sendBulkTextMessages('org', [{}]), service.scheduleTextMessage('org', {})]) {
      await expect(firstValueFrom(request)).rejects.toMatchObject({ status, message });
    }
  });
});

describe('SMS preview isolation', () => {
  it('never sends a recipient or nested send request during a preview', async () => {
    let submitted: any;
    const service = new CrmOutreachService({post: (_url: string, payload: unknown) => {
      submitted=payload; return of({preview_only:true});
    }} as unknown as ApiClientService);
    await firstValueFrom(service.previewTextMessage('org', {
      body:'Give {{donation_link}}',resource_id:'campaign',to_phone_number:'+15551234567',
      contact_id:'contact',send_message:{to_phone_number:'+15551234567'},
    }));
    expect(submitted.preview_only).toBe(true);
    expect(submitted.resource_id).toBe('campaign');
    expect(submitted).not.toHaveProperty('to_phone_number');
    expect(submitted).not.toHaveProperty('contact_id');
    expect(submitted).not.toHaveProperty('send_message');
  });
});
