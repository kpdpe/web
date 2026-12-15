import { afterEach, describe, expect, it } from 'vitest';
import { appEnvironment, emailBuilderEnabledForOrganization } from './app-environment';

describe('email builder organization rollout', () => {
  const originalEnabled = appEnvironment.emailBuilderEnabled;
  const originalOrganizations = appEnvironment.emailBuilderOrganizations;
  const settings = appEnvironment as { emailBuilderEnabled?: boolean; emailBuilderOrganizations?: readonly string[] };
  afterEach(() => {
    settings.emailBuilderEnabled = originalEnabled;
    settings.emailBuilderOrganizations = originalOrganizations;
  });
  it('allows different nonprofit organizations when the environment rollout is enabled', () => {
    settings.emailBuilderEnabled = true;
    settings.emailBuilderOrganizations = [];
    expect(emailBuilderEnabledForOrganization('nonprofit-a')).toBe(true);
    expect(emailBuilderEnabledForOrganization('nonprofit-b')).toBe(true);
    expect(emailBuilderEnabledForOrganization('')).toBe(false);
  });
  it('preserves scoped rollout in environments without the global setting', () => {
    settings.emailBuilderEnabled = false;
    settings.emailBuilderOrganizations = ['pilot'];
    expect(emailBuilderEnabledForOrganization('pilot')).toBe(true);
    expect(emailBuilderEnabledForOrganization('nonprofit-b')).toBe(false);
  });
});
