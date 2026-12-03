import { errorMessage, topLevelErrorMessage, directErrorMessage } from './api-error';
describe('shared API errors', () => {
  it('preserves nested-server priority for channel editors', () => {
    expect(
      errorMessage({ message: 'HTTP failure', error: { message: 'Server message' } }, 'Fallback'),
    ).toBe('Server message');
    expect(errorMessage({ error: { message: 42 } }, 'Fallback')).toBe('42');
    expect(errorMessage(null, 'Fallback')).toBe('Fallback');
  });
  it('preserves CRM top-level priority and blank-message fallback', () => {
    expect(
      topLevelErrorMessage(
        { message: 'HTTP failure', error: { message: 'Server message' } },
        'Fallback',
      ),
    ).toBe('HTTP failure');
    expect(topLevelErrorMessage({ message: '   ' }, 'Fallback')).toBe('Fallback');
    expect(directErrorMessage({ error: { message: 'Nested' } }, 'Fallback')).toBe('Fallback');
  });
});
