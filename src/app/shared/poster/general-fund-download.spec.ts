import { renderGeneralFundDownload } from './general-fund-download';
import { PosterRenderer } from './poster-renderer';
const renderer = { render: vi.fn(), export: vi.fn(), clear: vi.fn() };
describe('Direct General Fund poster generation', () => {
  const record = { qrcode_id: 'fund', owner_id: 'org', give_now_tinyurl_code: 'saved-link' };
  afterEach(() => vi.restoreAllMocks());
  beforeEach(() => { vi.resetAllMocks(); vi.spyOn(PosterRenderer.prototype,'render').mockImplementation(renderer.render); vi.spyOn(PosterRenderer.prototype,'export').mockImplementation(renderer.export); vi.spyOn(PosterRenderer.prototype,'clear').mockImplementation(renderer.clear); renderer.render.mockResolvedValue({canvas: {}}); renderer.export.mockResolvedValue(new Blob(['poster'], {type:'application/pdf'})); });
  it('downloads with a blank mission without inventing text or editing the profile', async () => {
    const profile = {display_name:'Nonprofit', description:' '};
    const result = await renderGeneralFundDownload('fund','org',record,profile);
    expect(result.type).toBe('application/pdf');
    expect(renderer.render.mock.calls[0][0]).toMatchObject({organization:'Nonprofit', description:'',generalFund:{missionOptional:true}});
    expect(profile.description).toBe(' ');
    expect(renderer.clear).toHaveBeenCalledOnce();
  });
  it('keeps an existing mission and the saved organization donation URL', async () => {
    await renderGeneralFundDownload('fund','org',record,{description:'Our existing mission.'});
    expect(renderer.render.mock.calls[0][0]).toMatchObject({description:'Our existing mission.',url:'https://tinyurl.gogiveanywhere.com/saved-link'});
  });
  it('refuses another organization or a missing donation destination', async () => {
    await expect(renderGeneralFundDownload('fund','other',record,{})).rejects.toThrow('another organization');
    await expect(renderGeneralFundDownload('fund','org',{...record,give_now_tinyurl_code:''},{})).rejects.toThrow('saved General Fund');
    expect(renderer.render).not.toHaveBeenCalled();
  });
});
