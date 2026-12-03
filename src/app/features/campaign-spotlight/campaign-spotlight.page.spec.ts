vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { CampaignSpotlightPage } from './campaign-spotlight.page';
import { OperationsService } from '../operations/operations.service';
import { SpotlightTileComponent } from '../../shared/spotlight/spotlight-tile.component';

describe('Campaign spotlight', () => {
  const getSpotlights = vi.fn();
  beforeEach(() => {
    getSpotlights.mockReset();
    TestBed.configureTestingModule({ providers: [{ provide: OperationsService, useValue: { getSpotlights } }] });
  });

  it('loads the existing API into all three shared-tile sections without inventing figures', () => {
    const campaign = { campaign_name: 'School fund', received_amount: 0, has_target_goal: false };
    getSpotlights.mockReturnValue(of({ headlines: [campaign], causes: [campaign], organizations: [campaign] }));
    const page = TestBed.runInInjectionContext(() => new CampaignSpotlightPage());
    page.load();
    expect(page.sections().map(section => section.category)).toEqual(['headline', 'cause', 'organization']);
    expect(page.sections()[0].items[0]).toBe(campaign);
    expect(page.loading()).toBe(false);
  });

  it('allows retry after failure and omits empty sections', () => {
    getSpotlights.mockReturnValueOnce(throwError(() => new Error('Unavailable'))).mockReturnValueOnce(of({ causes: [] }));
    const page = TestBed.runInInjectionContext(() => new CampaignSpotlightPage());
    page.load();
    expect(page.error()).toContain('Unable to load');
    page.load();
    expect(page.error()).toBe('');
    expect(page.sections()).toEqual([]);
  });

  it('prevents duplicate reads while the first request is pending', () => {
    getSpotlights.mockReturnValue(new Subject());
    const page = TestBed.runInInjectionContext(() => new CampaignSpotlightPage());
    page.load();
    page.load();
    expect(getSpotlights).toHaveBeenCalledTimes(1);
  });

  it('uses trusted video handling and bounds the visual goal percentage', () => {
    TestBed.overrideComponent(SpotlightTileComponent, { set: { template: '', imports: [] } });
    const fixture = TestBed.createComponent(SpotlightTileComponent);
    fixture.componentRef.setInput('item', { campaign_name: 'School fund', percent_goal: 130, video_url: 'javascript:alert(1)' });
    expect(fixture.componentInstance.progress()).toBe(100);
    expect(fixture.componentInstance.videoUrl()).toBe('about:blank');
    fixture.componentRef.setInput('item', { video_url: 'https://youtu.be/abc123', percent_goal: -2 });
    expect(fixture.componentInstance.videoUrl()).toBe('https://www.youtube.com/embed/abc123');
    expect(fixture.componentInstance.progress()).toBe(0);
    fixture.componentInstance.toggleMedia();
    expect(fixture.componentInstance.showVideo()).toBe(true);
  });
});


