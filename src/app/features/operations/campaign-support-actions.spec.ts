import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { Subject, of } from 'rxjs';
import { CampaignSupportActionsComponent } from './campaign-support-actions.component';
import { CampaignService } from '../campaign/campaign.service';
import { DialogUtility } from '@syncfusion/ej2-popups';
let confirmResult = true;
let confirmLater: (() => void) | null = null;
beforeEach(() => {
  confirmResult = true; confirmLater = null;
  vi.spyOn(DialogUtility, 'confirm').mockImplementation((options: any) => {
    const respond = () => (confirmResult ? options.okButton : options.cancelButton).click();
    if (confirmLater) confirmLater = respond; else queueMicrotask(respond);
    return { hide() {}, destroy() {} } as any;
  });
});
afterEach(() => vi.restoreAllMocks());
const context = { operator_id: 'operator', runway: 'dev', organization: { organization_id: 'org' },
  record: { record_id: 'record', record_type: 'campaign', poster_url: 'https://example.com/old.pdf' } };
describe('Support poster refresh', () => {
  function setup() {
    const pending = new Subject<any>();
    const service = { refreshPlatformCampaignPoster: vi.fn().mockReturnValue(pending), getPlatformCampaignOperation: vi.fn().mockReturnValue(of({ result: 'requested' })) };
    TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: CampaignService, useValue: service }] });
    const fixture = TestBed.createComponent(CampaignSupportActionsComponent);
    fixture.componentRef.setInput('context', context); fixture.detectChanges();
    return { fixture, component: fixture.componentInstance, service, pending };
  }
  it('does not submit when confirmation is cancelled', async () => {
    confirmResult = false;
    const { component, service } = setup(); await component.refreshPoster();
    expect(service.refreshPlatformCampaignPoster).not.toHaveBeenCalled();
  });
  it('preserves the old poster on failure and allows retry', async () => {
    confirmResult = true;
    const { component, pending } = setup(); await component.refreshPoster();
    pending.next({ state: 'failed' });
    expect(component.poster()).toBe(context.record.poster_url); expect(component.state()).toBe('failed');
  });
  it('prevents concurrent requests and publishes only a confirmed replacement', async () => {
    confirmResult = true;
    const { component, service, pending } = setup(); await component.refreshPoster(); await component.refreshPoster();
    expect(service.refreshPlatformCampaignPoster).toHaveBeenCalledTimes(1);
    pending.next({ state: 'completed', poster_url: 'https://example.com/new.pdf' });
    expect(component.poster()).toBe('https://example.com/new.pdf'); expect(component.state()).toBe('completed');
  });
  it('does not launch a refresh after the selected context was destroyed', async () => {
    confirmLater = () => {};

    const { component, fixture, service } = setup(); const result = component.refreshPoster();
    fixture.destroy(); confirmLater!(); await result;
    expect(service.refreshPlatformCampaignPoster).not.toHaveBeenCalled();
  });
  it('recovers a lost response using the same operation ID', async () => {
    confirmResult = true;
    const { component, service, pending } = setup(); await component.refreshPoster(); pending.error(new Error('timeout'));
    expect(service.getPlatformCampaignOperation.mock.calls[0][1]).toBe(service.refreshPlatformCampaignPoster.mock.calls[0][1]);
    expect(component.state()).toBe('unknown'); expect(component.poster()).toBe(context.record.poster_url);
  });
});
