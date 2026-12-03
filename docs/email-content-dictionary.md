# Extending email authoring tokens

The runtime registry is `json/token_glossary.json` in the content bucket configured for the Lambda. Add entries to the existing array; do not replace the file with only the new entry.

```json
{
  "token": "[CONTENT_IMPACT_STATEMENT]",
  "definition": "The impact to describe in the generated email.",
  "personalize": {
    "label": "Impact statement",
    "input_type": "multiline",
    "target": "facts",
    "help_text": "Use confirmed facts or goals.",
    "max_length": 1500,
    "required": false,
    "order": 70,
    "goals": ["donate", "update"]
  }
}
```

After this release is deployed, the same entry appears in the glossary and automatically creates a Personalize control. No UI edit or frontend deployment is needed for another supported field. The glossary cache expires after five minutes; reopen the assistant after that interval.

## Metadata

- `input_type`: `text`, `multiline`, or `select`. A select requires an `options` array of strings.
- `target`: `facts`, `instruction`, or `tone` (how the AI uses the value).
- `default_value`: optional initial text or valid select option.
- `max_length`: 1–3000 characters, or at most 500 for tone. Total submitted values are limited to 16,000 characters and 50 fields.
- `required`: validated in frontend and backend for dictionary-backed generation.
- `advanced`: makes the field visible when More options is expanded.
- `goals`: optional list of `donate`, `event`, `update`, `thanks`, `welcome`, `other`; empty means all goals. Hidden values from a previous goal are excluded.
- `goal_labels`: optional goal-to-label map.
- `order`: display order.

Default fields live in `PlatformLibrary/DataModel/Data/EmailPersonalizeDefaults.json`. S3 entries with the same token override them; legacy token/definition entries do not erase default metadata. Legacy glossary responses without metadata retain the previous UI during rollout. Invalid metadata prevents generation and asks the user to reload rather than silently omitting required fields.

## Meaning and limits

Only `[CONTENT_*]` authoring tokens can declare Personalize metadata. Validated values are sent as `request.content_tokens`, with labels and targets. The AI is instructed to use their values as drafting context, not leave the CONTENT placeholders in generated copy. Existing recipient/payment/system tokens such as `[FIRST_NAME]` keep their delivery-time resolution. A new automatic delivery-time data source still needs a backend resolver; adding glossary metadata alone does not implement one.

Organization/channel and Audience selectors continue to pass record IDs. Their facts are authorized and loaded by the backend; they cannot be replaced through author-entered dictionary values. Open forms retain their metadata snapshot, and the backend validates submissions against its current dictionary.

## Required release order (stage/DEV)

Build the changed PlatformLibrary dependencies into these existing Lambda projects, then deploy to `gany_dev`:

1. `AIAPIAppChat` → `scanpay_app_chat:gany_dev`
2. `AIAPIProcessChat` → `scanpay_process_chat:gany_dev`
3. `CRMAPITokenGlossary` → `scanpay_token_glossary:gany_dev`
4. Deploy the frontend; then publish additional glossary entries as needed.

Deploy the AI consumers before the glossary producer so new fields are not advertised before the backend can accept them. No new Lambda or API route is required. No config publication or deployment is performed by this implementation.

The builder AI Assistant also opens the existing wide modal, retaining selected text, proposal application, and discard confirmation.
