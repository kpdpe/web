vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { CrmOutreachService } from './crm-outreach.service';
import { TextSocialComposerComponent } from './text-social-composer.component';

describe('X publishing', () => {
  let composer: TextSocialComposerComponent;
  let service: Record<string, ReturnType<typeof vi.fn>>;
  beforeEach(() => {
    service = {
      createSocialPost: vi.fn(() => of({ social_post_id: 'post-1' })),
      publishSocialPost: vi.fn(() => of({ status: 'published' })),
    };
    TestBed.configureTestingModule({ providers: [{ provide: CrmOutreachService, useValue: service }] });
    composer = TestBed.runInInjectionContext(() => new TextSocialComposerComponent());
    composer.organizationId = 'org-1';
    composer.connection = { social_connection_id: 'x-1' };
    composer.content = 'Approved test post';
    composer.consent = true;
  });

  it('creates with the selected account and consent, then publishes the returned ID', async () => {
    await composer.publish();
    expect(service['createSocialPost']).toHaveBeenCalledWith('org-1', expect.objectContaining({
      platforms: ['x'], text_social: expect.objectContaining({ connection_id: 'x-1', consent: true }),
    }));
    expect(service['publishSocialPost']).toHaveBeenCalledWith('org-1', 'post-1');
    expect(composer.message()).toBe('X confirmed your post was published.');
  });

  it.each(['message', 'Message'])('displays API %s on HTTP 400 and retains the saved ID', async key => {
    service['publishSocialPost'].mockReturnValue(throwError(() => new HttpErrorResponse({
      status: 400, error: { [key]: 'Confirm the post before publishing.' },
    })));
    await composer.publish();
    expect(composer.message()).toBe('Confirm the post before publishing.');
    expect(composer.postId()).toBe('post-1');
    await composer.publish();
    expect(service['publishSocialPost']).toHaveBeenCalledTimes(1);
  });

  it('shows a friendly fallback for transport failure', async () => {
    service['publishSocialPost'].mockReturnValue(throwError(() => new HttpErrorResponse({ status: 0 })));
    await composer.publish();
    expect(composer.message()).toContain('Check the post status');
    expect(composer.message()).not.toContain('Http failure');
  });

  it('requires both an account selection and explicit consent', async () => {
    composer.connection = {};
    await composer.publish();
    expect(service['createSocialPost']).not.toHaveBeenCalled();
    composer.connection = { social_connection_id: 'x-1' };
    composer.consent = false;
    await composer.publish();
    expect(service['createSocialPost']).not.toHaveBeenCalled();
  });
});
