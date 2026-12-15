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
