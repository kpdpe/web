vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_, name) => name === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { CampaignService } from '../../features/campaign/campaign.service';
import { IntakePreviewComponent } from './intake-preview.component';

describe('Intake donation preview', () => {
  const getQRCodeURL = vi.fn();
  beforeEach(() => {
    getQRCodeURL.mockReset();
    TestBed.configureTestingModule({
      providers: [{ provide: CampaignService, useValue: { getQRCodeURL } }],
    });
    TestBed.overrideComponent(IntakePreviewComponent, { set: { template: '', imports: [] } });
  });

  it('loads the selected campaign and reloads after a successful-save revision', () => {
    getQRCodeURL.mockReturnValue(of('https://give.gogiveanywhere.com/donate?id=abc'));
    const fixture = TestBed.createComponent(IntakePreviewComponent);
    fixture.componentRef.setInput('campaignId', 'abc');
    fixture.detectChanges();
    expect(getQRCodeURL).toHaveBeenCalledWith('abc');
    expect(fixture.componentInstance.previewUrl()).not.toBeNull();
    fixture.componentRef.setInput('revision', 1);
    fixture.detectChanges();
    expect(getQRCodeURL).toHaveBeenCalledTimes(2);
  });

  it('cancels a stale campaign request and rejects untrusted preview destinations', () => {
    const oldRequest = new Subject<string>();
    getQRCodeURL
      .mockReturnValueOnce(oldRequest)
      .mockReturnValueOnce(of('https://untrusted.example/donate'));
    const fixture = TestBed.createComponent(IntakePreviewComponent);
    fixture.componentRef.setInput('campaignId', 'old');
    fixture.detectChanges();
    fixture.componentRef.setInput('campaignId', 'new');
    fixture.detectChanges();
    oldRequest.next('https://give.gogiveanywhere.com/old');
    expect(fixture.componentInstance.previewUrl()).toBeNull();
    expect(fixture.componentInstance.message()).toContain('unavailable');
  });

  it('shows a recoverable error without rendering a mock donation form', () => {
    getQRCodeURL.mockReturnValue(throwError(() => new Error('offline')));
    const fixture = TestBed.createComponent(IntakePreviewComponent);
    fixture.componentRef.setInput('campaignId', 'abc');
    fixture.detectChanges();
    expect(fixture.componentInstance.message()).toContain('Please retry');
    expect(fixture.componentInstance.previewUrl()).toBeNull();
    getQRCodeURL.mockReturnValue(of('https://give.gogiveanywhere.com/donate'));
    fixture.componentInstance.retry.update((value) => value + 1);
    fixture.detectChanges();
    expect(fixture.componentInstance.previewUrl()).not.toBeNull();
  });
});


