import { describe, expect, it } from 'vitest';
import { createTemplateAction, selectTemplateAction } from './crm-template-action';

describe('shared classic action properties', () => {
  it('retains the catalog action ID and token URL without rewriting tracking', () => {
    const action = createTemplateAction({ trackable: true });
    selectTemplateAction(action, [{ action_id: 'give', name: 'Give', description: 'Support us', action_label: 'Donate', action_url: '[LEARN_MORE_URL]' }], 'give');
    expect(action.valid).toBe(true);
    expect(action.getRawValue()).toMatchObject({ action_id: 'give', action_url: '[LEARN_MORE_URL]', trackable: true });
  });
});
