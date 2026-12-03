import { assertApiSuccess, arrayFromApi, objectFromApi, isApiRejection } from './api-response';
describe('API response contracts', () => {
  it.each([
    { success: false },
    { errorType: 'Error' },
    { statusCode: 401 },
    { data: { status: 'failed' } },
  ])('rejects HTTP-success business failures: %o', (response) => {
    expect(() => assertApiSuccess(response)).toThrow();
  });
  it('preserves valid raw data and existing response normalization', () => {
    const data = { name: 'Team', status: 'active' };
    expect(assertApiSuccess(data)).toBe(data);
    expect(assertApiSuccess(null)).toBeNull();
    expect(arrayFromApi({ data: [data] })).toEqual([data]);
    expect(objectFromApi({ data })).toEqual(data);
  });
});

describe('structured API rejections', () => {
  it.each([
    { Status: 400, Message: 'Invalid phone number' },
    { status: 429, message: 'Monthly limit exceeded' },
    { data: { Status: 429, Message: 'Monthly limit exceeded' } },
  ])('preserves the reason and rejection status: %o', (response) => {
    try {
      assertApiSuccess(response);
      throw new Error('Expected rejection');
    } catch (error) {
      expect(isApiRejection(error)).toBe(true);
      expect((error as Error).message).toMatch(/Invalid phone number|Monthly limit exceeded/);
    }
  });
  it.each([
    { Status: 500, Message: 'private stack trace' },
    { status: 400, errorType: 'Exception', Message: 'private stack trace' },
    { success: false, message: 'private stack trace' },
  ])('does not expose unexpected diagnostic text: %o', (response) => {
    expect(() => assertApiSuccess(response)).toThrow('The server could not complete this operation.');
  });
  it.each([0, 408, 500, 502, 504])('keeps status %s outcomes uncertain', (status) => {
    expect(isApiRejection({ status })).toBe(false);
  });
});

describe('legacy Lambda validation envelopes', () => {
  it.each([
    { errorType: 'Exception', errorMessage: JSON.stringify({ Status: 400, Message: 'Invalid phone number' }) },
    { errorType: 'Exception', errorMessage: JSON.stringify({ Status: 429, Message: 'Monthly limit exceeded' }) },
    { data: { errorType: 'Exception', errorMessage: JSON.stringify({ Status: 400, Message: 'Monthly limit exceeded' }) } },
  ])('retains rejection details in an HTTP 200 response: %o', response => {
    expect(() => assertApiSuccess(response)).toThrow(/Invalid phone number|Monthly limit exceeded/);
    try { assertApiSuccess(response); } catch (error) { expect(isApiRejection(error)).toBe(true); }
  });
  it.each(['private stack trace', '{invalid json', JSON.stringify({ Status: 500, Message: 'private stack trace' }), JSON.stringify({ Status: 408, Message: 'timeout' })])('keeps unexpected Lambda failures generic: %s', errorMessage => {
    const response = { errorType: 'Exception', errorMessage };
    expect(() => assertApiSuccess(response)).toThrow('The server could not complete this operation.');
    expect(isApiRejection(response)).toBe(false);
  });
});
