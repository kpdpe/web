import { ValidatorFn } from '@angular/forms';

/** Shared minimum for purpose statements used to request AI recommendations. */
export const AI_PURPOSE_MIN_WORDS = 10;

export function purposeWordCount(value: unknown): number {
  return String(value ?? '').trim().split(/\s+/u).filter(word => /[\p{L}\p{N}]/u.test(word)).length;
}

export function isPurposeField(name: string): boolean {
  return name === 'purpose' || name.endsWith('_purpose');
}

export const aiPurposeMinWords: ValidatorFn = control => {
  if (control.value == null || control.value === '') return null;
  const actualWords = purposeWordCount(control.value);
  return actualWords >= AI_PURPOSE_MIN_WORDS
    ? null
    : { minwords: { requiredWords: AI_PURPOSE_MIN_WORDS, actualWords } };
};
