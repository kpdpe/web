/** Shared minimum for purpose statements used to request AI recommendations. */
export const AI_PURPOSE_MIN_CHARACTERS = 30;
export const aiPurposeMinLength = control => {
    const value = String(control.value ?? '').trim();
    if (control.value == null || control.value === '' || value.length >= AI_PURPOSE_MIN_CHARACTERS)
        return null;
    return { minlength: { requiredLength: AI_PURPOSE_MIN_CHARACTERS, actualLength: value.length } };
};
