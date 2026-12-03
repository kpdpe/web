/** New pledges require an explicit opt-in from the campaign. */
export function acceptsNewPledges(campaign: Record<string, unknown>): boolean {
  const buttons = campaign?.['call_to_action_buttons'] as Record<string, unknown> | undefined;
  return buttons?.['pledge_future_donation'] === true;
}
