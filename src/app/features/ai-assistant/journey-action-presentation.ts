type Action = Record<string, unknown>;

export function isCreateDraftAction(action: Action): boolean {
  const type = String(action['action_type'] ?? action['actionType'] ?? action['type'] ?? action['id'] ?? '');
  return /^(?:generate|create)_(?:campaign|event|raffle|auction|workshop|class|store)_draft$/.test(type)
    || type === 'generate_outreach_assets';
}

export function draftActionLabel(action: Action, fallback: unknown): string {
  return isCreateDraftAction(action) ? 'Create Draft' : String(fallback ?? '');
}

export function isSecondaryJourneyAction(action: Action): boolean {
  const type = String(action['action_type'] ?? action['actionType'] ?? action['type'] ?? '');
  return /^(?:modify_|edit_|undo_)/.test(type) || action['style'] === 'secondary';
}

export function isForwardJourneyAction(action: Action): boolean {
  const type = String(action['action_type'] ?? action['actionType'] ?? action['type'] ?? action['id'] ?? '');
  return /^(?:generate|create|publish|approve|start|continue|schedule|confirm|launch|save)_/.test(type);
}
