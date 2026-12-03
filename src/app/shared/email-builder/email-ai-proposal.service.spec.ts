import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';
import { CRM_SUPPORT_CONTEXT, CrmSupportContext } from '../../core/auth/crm-support-context';
import { AiAssistantService } from '../../features/ai-assistant/ai-assistant.service';
import { blankEmail, newEmailBlock } from './email-document';
import { EmailAiProposalService } from './email-ai-proposal.service';

describe('Operator template AI scope', () => {
  for (const organization of ['selected-nonprofit', '00000000-0000-0000-0000-000000000000']) {
    it(`uses the verified destination for submission and polling: ${organization}`, async () => {
      const paths: string[] = [];
      const context = new CrmSupportContext({ operator_id: 'operator', organization: { organization_id: organization, name: '', time_zone: 'UTC', currency: 'USD' }, capabilities: { edit: true, sensitive: false, create_templates: true } });
      const document = blankEmail();
      document.blocks = [{ ...newEmailBlock('heading'), text: 'Welcome' }];
      TestBed.configureTestingModule({ providers: [
        EmailAiProposalService,
        { provide: CRM_SUPPORT_CONTEXT, useValue: context },
        { provide: ApiClientService, useValue: {
          post: (path: string, body: Record<string, unknown>) => { paths.push(path); expect(body['account_id']).toBe(organization); return of({ session_id: 'proposal' }); },
          get: (path: string) => { paths.push(path); return of({ blocks: [{ type: 'email_editor_proposal', data: { mode: 'generate', body: 'Welcome', subject: 'Hello', editor_json: JSON.stringify(document) } }] }); },
        } },
        { provide: AiAssistantService, useValue: {
          createSession: () => { throw Error('Must not use operator login context'); },
          getSessionStatus: () => { throw Error('Must not poll outside delegated context'); },
        } },
      ] });
      const result = await firstValueFrom(TestBed.inject(EmailAiProposalService).generate({ accountId: 'operator' } as AuthSession, { mode: 'generate' }));
      expect(result.subject).toBe('Hello');
      expect(paths).toEqual([`/organization/${organization}/crm/email-editor/proposals`, `/organization/${organization}/crm/email-editor/proposals/proposal`]);
      context.close();
      expect(context.canCreateTemplates).toBe(false);
      expect(context.organizationId).toBe('');
    });
  }
});
