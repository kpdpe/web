# Channel guided creation pattern

Requested pattern: Create Event remains in its channel page. Step 1 collects purpose; Step 2 presents an editable recommendation and Publish. Expert Mode exposes the existing manual form. There is no Create Draft step or automatic AI Assistant navigation. This is a justified, explicitly requested deviation from the legacy manual-only Event entry page.

## Reuse boundaries

- `shared/ui/creation-start.component` owns Expert Mode, purpose, voice input, word-count display, and the animated start action. Campaign and Event use it.
- `features/event/event-recommendation.component` owns the existing Event card and staged edit dialogs. Update applies validated changes; Cancel discards them. Both Event creation and AI Assistant render this card.
- The channel page owns step state, errors, publication, success, organization context, and cancellation on destruction.
- `event-guided-creation.service` is page-scoped and uses the existing authenticated `AiAssistantService`. It starts intake, submits purpose, applies the reviewed values, and publishes. It never calls `generate_event_draft` and never navigates to AI Assistant.
- Known in-flight sessions are polled again on retry. The organization cannot change under a workflow. After publication starts, edits are locked until publication is confirmed to avoid publishing different values during recovery.

Future channels should reuse the entry component and their existing recommendation/editor components while retaining their own validated payloads and publication contracts. Do not copy entire chat pages, change AI Assistant journey stages, or introduce hidden draft steps. Successful publication is an outcome of Step 2, not a third input step.

## AI Assistant compatibility

AI Assistant keeps its action footer, Create Draft action, undo state, existing routes, and request handlers. Only Event card presentation is shared. Other channel journeys are not changed. The previous landing-page navigation handoff is no longer used by Create Event.

## Validation

Focused tests cover direct publishing, request retry without duplicate submission, organization isolation, staged editor updates/cancel, existing Event manual creation, and existing AI Assistant/Campaign regression cases. Browser verification requires an authenticated local session; the available isolated browser did not expose the post-login Event screen.

The superseded parent Event editor copies were removed with explicit user approval. Both callers now share Event card rendering, staged editor behavior, and response normalization; AI Assistant retains its existing journey action handlers and undo state.
