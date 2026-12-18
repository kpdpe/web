import { emailDisplayName } from './email-display';

describe('Email names', () => {
  it('keeps custom names and never uses a subject placeholder', () => {
    expect(emailDisplayName('Winter appeal', '[SUBJECT]')).toBe('Winter appeal');
    expect(emailDisplayName('🚀 [SUBJECT]', 'Our winter appeal')).toBe('Our winter appeal');
    expect(emailDisplayName('🚀 [SUBJECT]', '[subject]')).toBe('Untitled email');
    expect(emailDisplayName('', '')).toBe('Untitled email');
  });
});
