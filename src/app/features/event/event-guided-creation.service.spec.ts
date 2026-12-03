import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';
import { EventGuidedCreationService } from './event-guided-creation.service';
import { AiAssistantService } from '../ai-assistant/ai-assistant.service';
import { AuthSession } from '../../core/auth/auth-session.service';

describe('Event two-step recommendation and direct publish', () => {
  const session = {
    organizationId: 'org-1',
    accountId: 'staff-1',
    accountType: 'staff',
  } as AuthSession;
  const create = vi.fn();
  const status = vi.fn();
  let flow: EventGuidedCreationService;
  beforeEach(() => {
    vi.useFakeTimers();
    create.mockReset();
    status.mockReset();
    TestBed.configureTestingModule({
      providers: [
        EventGuidedCreationService,
        {
          provide: AiAssistantService,
          useValue: { createSession: create, getSessionStatus: status },
        },
      ],
    });
    flow = TestBed.inject(EventGuidedCreationService);
    create.mockImplementation((_session, payload) =>
      of({
        session_id: payload.action_type || payload.ui_action,
        conversation_id: 'conversation-1',
      }),
    );
    status.mockImplementation((_session, id) =>
      of({
        session_state: 'completed',
        conversation_id: 'conversation-1',
        blocks: [
          id === 'start_journey'
            ? {
                type: 'journey_intake',
                data: { journey_instance_id: 'journey-1', ui: { fields: [{ name: 'purpose' }] } },
              }
            : id === 'submit_journey_intake'
              ? { type: 'event_recommendation', data: { recommended_values: { name: 'Dinner' } } }
              : id === 'publish_event'
                ? { type: 'event_publish_success', data: { event_id: 'event-1' } }
                : {
                    type: 'event_recommendation',
                    data: { recommended_values: { name: 'Edited dinner' } },
                  },
        ],
      }),
    );
  });
  afterEach(() => vi.useRealTimers());
  async function generate() {
    const result = firstValueFrom(
      flow.recommend(session, 'Host a community dinner to raise funds for local families in need.'),
    );
    await vi.runAllTimersAsync();
    return result;
  }
  it('sends purpose once, applies edits, and publishes without generating a draft', async () => {
    expect(await generate()).toMatchObject({ recommended_values: { name: 'Dinner' } });
    const edits = { name: 'Edited dinner', tickets: [{ name: 'VIP', price: 50 }] };
    const published = firstValueFrom(flow.publish(session, edits));
    await vi.runAllTimersAsync();
    expect(await published).toEqual({ event_id: 'event-1' });
    expect(create.mock.calls.map((call) => call[1].action_type || call[1].ui_action)).toEqual([
      'start_journey',
      'submit_journey_intake',
      'modify_event_recommendation',
      'publish_event',
    ]);
    expect(create.mock.calls[1][1].ui_submission.data.purpose).toContain('community dinner');
    expect(create.mock.calls[2][1].action_payload['channel-data-updates']).toEqual(edits);
    expect(create.mock.calls[3][1].action_payload).toEqual({ guided_make_available: true });
  });
  it('explicitly keeps Guided Save closed when Publish defaults to open', async () => {
    await generate();
    const saved = firstValueFrom(flow.save(session, { name: 'Dinner' }));
    await vi.runAllTimersAsync();
    await saved;
    const request = create.mock.calls.find(call => call[1].action_type === 'publish_event');
    expect(request?.[1].action_payload).toEqual({ guided_make_available: false });
  });
  it('resumes the pending publish status without sending another mutation', async () => {
    await generate();
    const originalStatus = status.getMockImplementation()!;
    status.mockImplementation((owner, id) =>
      id === 'publish_event'
        ? throwError(() => new Error('Network interrupted'))
        : originalStatus(owner, id),
    );
    const edits = { name: 'Dinner' };
    const attempt = firstValueFrom(flow.publish(session, edits)).catch((error) => error.message);
    await vi.runAllTimersAsync();
    expect(await attempt).toBe('Network interrupted');
    status.mockImplementation(originalStatus);
    const retry = firstValueFrom(flow.publish(session, edits));
    await vi.runAllTimersAsync();
    expect(await retry).toEqual({ event_id: 'event-1' });
    expect(
      create.mock.calls.filter((call) => call[1].action_type === 'publish_event'),
    ).toHaveLength(1);
  });
  it('Save uses the existing closed event creation contract and resumes an interrupted request', async () => {
    await generate();
    const normal = status.getMockImplementation()!;
    status.mockImplementation((owner, id) =>
      id === 'publish_event' ? throwError(() => new Error('Offline')) : normal(owner, id),
    );
    const attempt = firstValueFrom(flow.save(session, { name: 'Dinner' })).catch(
      (error) => error.message,
    );
    await vi.runAllTimersAsync();
    expect(await attempt).toBe('Offline');
    await expect(firstValueFrom(flow.publish(session, { name: 'Dinner' }))).rejects.toThrow(
      'switching actions',
    );
    status.mockImplementation(normal);
    const retry = firstValueFrom(flow.save(session, { name: 'Dinner' }));
    await vi.runAllTimersAsync();
    expect(await retry).toEqual({ event_id: 'event-1' });
    const requests = create.mock.calls.filter((call) => call[1].action_type === 'publish_event');
    expect(requests).toHaveLength(1);
    expect(requests[0][1].action_payload).toEqual({ guided_make_available: false });
  });
  it('continues polling a slow publish beyond five minutes without creating again', async () => {
    await generate();
    const normal = status.getMockImplementation()!;
    let ready = false;
    status.mockImplementation((owner, id) => id === 'publish_event' && !ready
      ? of({ session_state: 'processing' }) : normal(owner, id));
    let completed = false;
    const task = firstValueFrom(flow.publish(session, { name: 'Dinner' })).then(value => { completed = true; return value; });
    await vi.advanceTimersByTimeAsync(338000);
    expect(completed).toBe(false);
    ready = true;
    await vi.advanceTimersByTimeAsync(2000);
    expect(await task).toEqual({ event_id: 'event-1' });
    expect(create.mock.calls.filter(call => call[1].action_type === 'publish_event')).toHaveLength(1);
  });
  it('does not reuse a journey under another organization', async () => {
    await generate();
    await expect(
      firstValueFrom(flow.publish({ ...session, organizationId: 'org-2' }, { name: 'Dinner' })),
    ).rejects.toThrow('organization changed');
    expect(create).toHaveBeenCalledTimes(2);
  });
});
