import { FormControl } from '@angular/forms';
import { aiPurposeMinWords, isPurposeField, purposeWordCount } from './ai-purpose-settings';

describe('Purpose word minimum', () => {
  it('rejects nine words and accepts ten words', () => {
    expect(aiPurposeMinWords(new FormControl('one two three four five six seven eight nine'))).not.toBeNull();
    expect(aiPurposeMinWords(new FormControl('one two three four five six seven eight nine ten'))).toBeNull();
  });
  it('does not mistake a long word or punctuation for ten words', () => {
    expect(aiPurposeMinWords(new FormControl('x'.repeat(100)))).not.toBeNull();
    expect(purposeWordCount('  one\t two\nthree   -- !!! ')).toBe(3);
    expect(purposeWordCount('   ')).toBe(0);
  });
  it('counts apostrophes and hyphenated words as single words', () => {
    expect(purposeWordCount("We're hosting a family-friendly event")).toBe(5);
  });
  it('applies to all channel purposes without changing unrelated fields', () => {
    for (const name of ['purpose', 'event_purpose', 'fundraising_purpose', 'raffle_purpose', 'auction_purpose', 'workshop_purpose']) {
      expect(isPurposeField(name)).toBe(true);
    }
    expect(isPurposeField('target_audience')).toBe(false);
  });
});
