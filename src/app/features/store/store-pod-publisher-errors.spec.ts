import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { podErrorMessage } from './store-pod-errors';

const source = ts.createSourceFile('publisher.ts', readFileSync('src/app/features/store/store-pod-publisher.component.ts', 'utf8'), ts.ScriptTarget.Latest, true);
const component = source.statements.find(ts.isClassDeclaration)!;
function action(name: string) {
  const method = component.members.find(member => member.name?.getText(source) === name) as ts.MethodDeclaration;
  return new Function('podErrorMessage', `return async function() ${method.body!.getText(source)}`)(podErrorMessage);
}
function signal(initial: unknown) {
  let value = initial;
  return Object.assign(() => value, { set: (next: unknown) => { value = next; } });
}
function publisher() {
  return {
    canPublish: () => true, current: () => true,
    feedbackAt: signal('general'), busy: signal(false), locked: signal(false), error: signal(''), message: signal('Print logo saved.'),
    lockedChange: { emit: vi.fn() }, prepareItem: () => 'draft-request',
    request: vi.fn().mockRejectedValue({ status: 404, error: { error: 'Store not found.' } }),
    publicationItemId: '', artworkBase64: 'artwork', service: { uploadPodArtwork: vi.fn() },
    templateId: () => 'template', variantId: () => 'variant', publishRequest: vi.fn(() => ({ artwork_id: 'artwork' })), sendPublication: vi.fn(),
  };
}

describe('Publishing failure handling', () => {
  it('shows the draft rejection, clears stale success, and unlocks editing', async () => {
    const state = publisher();
    await action('publish').call(state);
    expect(state.error()).toBe('Store not found.');
    expect(state.message()).toBe('');
    expect(state.busy()).toBe(false);
    expect(state.lockedChange.emit).toHaveBeenLastCalledWith(false);
    expect(state.service.uploadPodArtwork).not.toHaveBeenCalled();
  });
  it('shows an artwork rejection while retaining the saved draft for retry', async () => {
    const state = publisher();
    state.request.mockResolvedValueOnce('saved-draft');
    state.sendPublication.mockRejectedValueOnce({status:400,error:{error:'Incomplete PNG file.'}});
    await action('publish').call(state);
    expect(state.error()).toBe('Incomplete PNG file.');
    expect(state.publicationItemId).toBe('saved-draft');
    expect(state.locked()).toBe(true);
  });
  it('shows the rejection on retry without creating another draft', async () => {
    const state = publisher();
    state.publicationItemId = 'saved-draft';
    state.request.mockRejectedValue({status:409,error:{error:'Publication inputs have changed.'}});
    await action('retry').call(state);
    expect(state.error()).toBe('Publication inputs have changed.');
    expect(state.publicationItemId).toBe('saved-draft');
    expect(state.busy()).toBe(false);
  });
});
