vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxComponent: class {}, TextBoxModule: class {}, UploaderComponent: class {}, UploaderModule: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListComponent: class {}, DropDownListModule: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogComponent: class {}, DialogModule: class {} }));
import { TestBed } from '@angular/core/testing';
import { describe, it, expect, vi } from 'vitest';
import { CampaignPublishedComponent } from './campaign-published.component';
import { CampaignService } from '../campaign/campaign.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
vi.mock('qrcode', () => ({ toDataURL: vi.fn((...args: any[]) => { const callback = args[args.length - 1]; if (typeof callback === 'function') { callback(null, 'data:image/png;base64,cXI='); return; } return Promise.resolve('data:image/png;base64,cXI='); }) }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonComponent: class {}, ButtonModule: class {}, CheckBoxComponent: class {}, CheckBoxModule: class {} }));
function setup() {
  const saveHtml = vi.fn();
  const save = vi.fn();
  TestBed.configureTestingModule({ providers: [
    { provide: CampaignService, useValue: {} },
    { provide: AssetDownloadService, useValue: { saveHtml, save } },
  ] });
  const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
  card.resourceType = 'event';
  card.data = { result: { event_id: 'event-1', event_url: 'https://example.org/event', event_name: 'Research & Care' } };
  return { card, saveHtml, save };
}

describe('Universal poster journey handoff', () => {
  for (const channel of ['campaign', 'event', 'store', 'raffle', 'auction', 'workshop'] as const) {
    it(channel + ' opens the local editor without dispatching a journey action', async () => {
      const { card, saveHtml } = setup();
      card.resourceType = channel;
      const open = vi.fn(async () => {});
      card.posterEditor = { open } as any;
      const emit = vi.spyOn(card.action, 'emit');
      card.runAction({ action_type: 'download_' + channel + '_poster' });
      expect(open).toHaveBeenCalledOnce();
      expect(emit).not.toHaveBeenCalled();
      expect(saveHtml).not.toHaveBeenCalled();
      card.busy = true;
      await card.downloadPoster();
      expect(open).toHaveBeenCalledOnce();
    });
  }
});
