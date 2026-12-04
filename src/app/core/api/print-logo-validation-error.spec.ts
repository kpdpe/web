import { validationErrorMessage } from './api-error';
import { assertApiSuccess } from './api-response';

describe('print-logo validation messages', () => {
  const fallback = 'The print logo could not be saved.';

  it('shows the PNG rejection from a legacy Lambda response', () => {
    const response = { errorMessage: JSON.stringify({ Status: 400, Message: 'Incomplete PNG file.' }) };
    try {
      assertApiSuccess(response);
      throw new Error('Expected rejection');
    } catch (error) {
      expect(validationErrorMessage(error, fallback)).toBe('Incomplete PNG file.');
    }
  });

  it('shows validation errors returned through HTTP', () => {
    expect(validationErrorMessage({ status: 400, error: { Message: 'PNG checksum is invalid.' } }, fallback))
      .toBe('PNG checksum is invalid.');
  });

  it.each([
    new Error('Internal diagnostics'),
    { status: 0, message: 'Network failure' },
    { status: 500, error: { Message: 'Internal diagnostics' } },
  ])('keeps the fallback for unexpected failures', error => {
    expect(validationErrorMessage(error, fallback)).toBe(fallback);
  });
});
