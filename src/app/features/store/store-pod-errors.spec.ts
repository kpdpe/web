import { podErrorMessage } from './store-pod-errors';

describe('POD publishing errors', () => {
  const fallback = 'Publishing could not complete.';
  it.each([
    [400, 'An item image is required.'],
    [404, 'Store not found.'],
    [409, 'Draft details changed. Start a new draft.'],
    [503, 'Publishing is temporarily unavailable. Check publication status and retry the same request.'],
  ])('shows the public proxy error for HTTP %s', (status, reason) => {
    expect(podErrorMessage({ status, message: 'HTTP failure', error: { error: reason } }, fallback)).toBe(reason);
  });
  it('retains local validation and legacy Lambda errors', () => {
    expect(podErrorMessage(new Error('Store ID is missing. Reopen the Store.'), fallback)).toBe('Store ID is missing. Reopen the Store.');
    expect(podErrorMessage({ errorMessage: JSON.stringify({ Status: 400, Message: 'Incomplete PNG file.' }) }, fallback)).toBe('Incomplete PNG file.');
  });
  it.each([
    { status: 0, message: 'HTTP failure' },
    { status: 500, error: { error: 'private diagnostics' } },
    { status: 400, error: { error: 'private diagnostics', errorType: 'Exception' } },
    { status: 408, error: { error: 'unknown outcome' } },
    { status: 400, error: { error: ' ' } },
  ])('keeps the fallback for unexpected or ambiguous errors', error => {
    expect(podErrorMessage(error, fallback)).toBe(fallback);
  });
});
