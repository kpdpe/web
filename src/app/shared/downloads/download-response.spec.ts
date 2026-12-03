import { downloadValue, safeDownloadUrl } from './download-response';
import { teamDetails } from '../teams/team-response';

describe('Download and team response compatibility', () => {
  it.each([
    'https://assets.example/qr.png',
    { qrcode_url: 'https://assets.example/qr.png' },
    { data: { download_url: 'https://assets.example/qr.png' } },
    { result: { url: 'https://assets.example/qr.png' } },
    JSON.stringify({ data: { url: 'https://assets.example/qr.png' } }),
  ])('extracts an asset from supported source response shapes', (response) => {
    expect(downloadValue(response, 'qrcode')).toBe('https://assets.example/qr.png');
  });
  it('preserves exact embedded HTML', () => {
    expect(
      downloadValue(
        { data: { html: '<iframe src="https://example.org?a=1&b=2"></iframe>' } },
        'html',
      ),
    ).toBe('<iframe src="https://example.org?a=1&b=2"></iframe>');
  });
  it.each([
    { success: false, url: 'https://example.org' },
    JSON.stringify({ success: false, url: 'https://example.org' }),
  ])('rejects business errors', (response) => {
    expect(() => downloadValue(response, 'poster')).toThrow();
  });
  it.each(['javascript:alert(1)', 'https://user:password@example.org', '', 'data:text/html,test'])(
    'rejects unsafe recovery links',
    (url) => {
      expect(safeDownloadUrl(url)).toBe('');
    },
  );
  it.each([
    { team: { id: 'team', name: 'Saved' } },
    { data: { team: { id: 'team', name: 'Saved' } } },
    [{ id: 'team', name: 'Saved' }],
  ])('unwraps team details and legacy identifiers', (response) => {
    expect(teamDetails(response)).toMatchObject({ team_id: 'team', name: 'Saved' });
  });
});
