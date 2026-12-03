import { describe, expect, it, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { of, Subject, NEVER, throwError } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AiAssistantService } from '../../features/ai-assistant/ai-assistant.service';
import { appEnvironment } from '../../core/config/app-environment';
import { EmailAiProposalService } from './email-ai-proposal.service';
import { readEmailProposal } from './email-ai-proposal.service';
import { blankEmail, newEmailBlock } from './email-document';
import { emailResourceImage } from './email-resource-catalog.service';

describe('email proposal response contract', () => {
  const document = { ...blankEmail(), blocks: [newEmailBlock('text')] };
  const data = { mode: 'rewrite', text: 'Proposed copy', editor_json: JSON.stringify(document) };
  it('accepts direct and serialized existing chat polling envelopes', () => {
    expect(readEmailProposal({ blocks: [{ type: 'email_editor_proposal', data }] })?.text).toBe('Proposed copy');
    expect(readEmailProposal({ output: JSON.stringify({ blocks: [{ type: 'email_editor_proposal', data }] }) })?.mode).toBe('rewrite');
  });
  it('waits for the proposal block and surfaces worker errors', () => {
    expect(readEmailProposal({ state: 'processing' })).toBeNull();
    expect(() => readEmailProposal({ blocks: [{ type: 'error' }] })).toThrow('unchanged');
  });
  it('rejects malformed or unsupported structured content', () => {
    expect(() => readEmailProposal({ blocks: [{ type: 'email_editor_proposal', data: { ...data, editor_json: '{"schemaVersion":99,"blocks":[]}' } }] })).toThrow();
    expect(() => readEmailProposal({ blocks: [{ type: 'email_editor_proposal', data: { ...data, text: '<script>bad</script>' } }] })).toThrow();
  });
  it('uses hosted resource images and excludes unsafe or private URI formats', () => {
    expect(emailResourceImage({ image_url: 'https://cdn.example/image.png' })).toBe('https://cdn.example/image.png');
    expect(emailResourceImage({ image_url: 's3://private/key' })).toBeUndefined();
    expect(emailResourceImage({ image_url: 'https://user:password@cdn.example/image.png' })).toBeUndefined();
  });
});

describe('optional DEV proposal route', () => {
  it('uses the dedicated route only when configured and leaves existing chat service unchanged', () => {
    const post = vi.fn(() => of({ session_id: 'test-session' }));
    const createSession = vi.fn(() => of({ session_id: 'legacy-session' }));
    TestBed.configureTestingModule({ providers: [
      { provide: ApiClientService, useValue: { post } },
      { provide: AiAssistantService, useValue: { createSession, getSessionStatus: vi.fn() } },
    ] });
    const original = appEnvironment.emailProposalPath;
    const session = { accountId: 'actor', organizationId: 'org-a', accountType: 'staff' } as any;
    try {
      (appEnvironment as any).emailProposalPath = '/crm/email-editor/proposals';
      const service = TestBed.inject(EmailAiProposalService);
      service.generate(session, { mode: 'rewrite', text: 'Hello' }).subscribe().unsubscribe();
      expect(post).toHaveBeenCalledWith('/organization/org-a/crm/email-editor/proposals', expect.objectContaining({ action_type: 'email_editor_proposal', account_id: 'org-a' }));
      expect(createSession).not.toHaveBeenCalled();
      (appEnvironment as any).emailProposalPath = undefined;
      service.generate(session, { mode: 'rewrite', text: 'Hello' }).subscribe().unsubscribe();
      expect(createSession).toHaveBeenCalledTimes(1);
      expect(createSession).toHaveBeenCalledWith(session, expect.not.objectContaining({ account_id: expect.anything() }));
    } finally { (appEnvironment as any).emailProposalPath = original; TestBed.resetTestingModule(); }
  });
});

describe('AI generation operation lifecycle', () => {
  const session = { accountId: 'actor', organizationId: 'org-a', accountType: 'staff' } as any;
  function setup(start: any, poll: any) {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [
      { provide: ApiClientService, useValue: { post: start } },
      { provide: AiAssistantService, useValue: { createSession: start, getSessionStatus: poll } },
    ] });
    return TestBed.inject(EmailAiProposalService);
  }
  it('does not complete on acceptance and waits for the final proposal', async () => {
    vi.useFakeTimers();
    try {
      const creation = new Subject<any>();
      const document = { ...blankEmail(), blocks: [newEmailBlock('text')] };
      const poll = vi.fn().mockReturnValueOnce(of({ state: 'processing' })).mockReturnValueOnce(of({ state: 'completed', blocks: [{ type: 'email_editor_proposal', data: { mode: 'generate', body: 'Welcome', subject: 'Hello', editor_json: JSON.stringify(document) } }] }));
      const next = vi.fn(); const complete = vi.fn();
      setup(() => creation, poll).generate(session, { mode: 'generate' }).subscribe({ next, complete });
      expect(poll).not.toHaveBeenCalled();
      creation.next({ session_id: 'session' }); creation.complete();
      await vi.advanceTimersByTimeAsync(0);
      expect(next).not.toHaveBeenCalled(); expect(complete).not.toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(2000);
      expect(next).toHaveBeenCalledTimes(1); expect(complete).toHaveBeenCalledTimes(1);
    } finally { TestBed.resetTestingModule(); vi.useRealTimers(); }
  });
  it('times out even when the initial API call never returns', async () => {
    vi.useFakeTimers();
    try {
      const error = vi.fn();
      setup(() => NEVER, vi.fn()).generate(session, { mode: 'generate' }).subscribe({ error });
      await vi.advanceTimersByTimeAsync(120001);
      expect(error).toHaveBeenCalledWith(expect.objectContaining({ name: 'TimeoutError' }));
    } finally { TestBed.resetTestingModule(); vi.useRealTimers(); }
  });
  it('stops polling on transport failure and on unsubscribe', async () => {
    vi.useFakeTimers();
    try {
      const poll = vi.fn(() => throwError(() => new Error('Polling failed')));
      const error = vi.fn();
      const service = setup(() => of({ session_id: 'session' }), poll);
      service.generate(session, { mode: 'generate' }).subscribe({ error });
      await vi.advanceTimersByTimeAsync(5000);
      expect(poll).toHaveBeenCalledTimes(1); expect(error).toHaveBeenCalledTimes(1);
      poll.mockReturnValue(NEVER as never);
      const subscription = service.generate(session, { mode: 'generate' }).subscribe();
      await vi.advanceTimersByTimeAsync(0); subscription.unsubscribe();
      await vi.advanceTimersByTimeAsync(5000);
      expect(poll).toHaveBeenCalledTimes(2);
    } finally { TestBed.resetTestingModule(); vi.useRealTimers(); }
  });
  it('rejects terminal success without usable content instead of polling forever', () => {
    expect(() => readEmailProposal({ state: 'completed' })).toThrow('usable email');
  });
});
