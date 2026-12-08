import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { Injectable, inject } from '@angular/core';
import { Observable, exhaustMap, filter, map, switchMap, take, timeout, timer } from 'rxjs';
import { AiAssistantService, AiSessionResponse } from '../../features/ai-assistant/ai-assistant.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSession, organizationIdFor } from '../../core/auth/auth-session.service';
import { EmailDocument, validateEmail } from './email-document';

export interface EmailAiProposal { mode: string; text: string; subject: string; document: EmailDocument; alternatives?: string[]; }
export function readEmailProposal(response: AiSessionResponse): EmailAiProposal | null {
  let result = response;
  if (!result.blocks && result.output) {
    if (result.output.length > 100000) throw new Error('AI response exceeds the size limit.');
    try { result = JSON.parse(result.output) as AiSessionResponse; } catch { throw new Error('AI returned an unreadable response.'); }
  }
  if (['failed', 'error', 'cancelled'].includes(String(result.state || result.session_state || '').toLowerCase()) || result.blocks?.some(block => block.type === 'error'))
    throw new Error('AI could not prepare this proposal. Your email is unchanged.');
  const data = result.blocks?.find(block => block.type === 'email_editor_proposal')?.data;
  if (!data) {
    if (['completed', 'complete', 'succeeded', 'success'].includes(String(result.state || result.session_state || '').toLowerCase())) {
      throw new Error('AI completed without a usable email proposal. Please try again.');
    }
    return null;
  }
  const mode = String(data['mode']);
  if (!['generate', 'rewrite', 'shorten', 'expand', 'tone', 'cta', 'subject', 'refine'].includes(mode)) throw new Error('Unsupported AI proposal.');
  const document = JSON.parse(String(data['editor_json'])) as EmailDocument;
  const validation = validateEmail(document);
  if (validation) throw new Error(validation);
  const text = String(data[mode === 'generate' ? 'body' : 'text'] || '');
  const subject = String(data['subject'] || '');
  if (!text || text.length > 10000 || subject.length > 500 || /<[A-Za-z!/][^>]*>/.test(text)) throw new Error('Invalid AI proposal content.');
  const alternatives = data['alternatives'];
  if (alternatives !== undefined && (!Array.isArray(alternatives) || alternatives.length > 3 || alternatives.some(value => typeof value !== 'string' || value.length > 500 || /<[A-Za-z!/][^>]*>/.test(value)))) throw new Error('Invalid alternatives.');
  return { mode, text, subject, document, ...(alternatives ? { alternatives: alternatives as string[] } : {}) };
}

@Injectable({ providedIn: 'root' })
export class EmailAiProposalService {
  private readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  private readonly api = inject(ApiClientService);
  private readonly ai = inject(AiAssistantService);
  generate(session: AuthSession, input: Record<string, string>): Observable<EmailAiProposal> {
    const payload = { action_type: 'email_editor_proposal', message: 'Prepare an email editing proposal',
      chat_type: 'chat', channel: '', action_payload: input };
    const organization = this.support ? this.support.organizationId : organizationIdFor(session);
    const route = this.support ? "/crm/email-editor/proposals" : appEnvironment.emailProposalPath;
    const request = route === '/crm/email-editor/proposals'
      ? this.api.post<AiSessionResponse, object>('/organization/' + encodeURIComponent(organization) + route, { ...payload, account_id: organization })
      : this.ai.createSession(session, payload);
    return this.poll(request, id => this.support ? this.api.get<AiSessionResponse>(`/organization/${encodeURIComponent(organization)}/crm/email-editor/proposals/${encodeURIComponent(id)}`) : this.ai.getSessionStatus(session, id));
  }
  generateMarketing(input: Record<string, string>): Observable<EmailAiProposal> {
    const request = this.api.post<AiSessionResponse, object>('/operations/marketing/ai', {
      action_type: 'marketing_email_proposal', message: 'Prepare a marketing email proposal', chat_type: 'chat', channel: '', action_payload: input,
    });
    return this.poll(request, id => this.api.get<AiSessionResponse>('/operations/marketing/ai/' + encodeURIComponent(id)));
  }
  private poll(request: Observable<AiSessionResponse>, status: (id: string) => Observable<AiSessionResponse>): Observable<EmailAiProposal> {
    return request.pipe(
      switchMap(created => {
        if (!created.session_id) throw new Error('AI did not start a proposal session.');
        return timer(0, 2000).pipe(exhaustMap(() => status(created.session_id!)), map(readEmailProposal),
          filter((proposal): proposal is EmailAiProposal => proposal !== null), take(1));
      }),
      timeout({ first: 120000 }),
    );
  }
}
