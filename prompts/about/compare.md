# About Compare Reference Prompt

Use:
- reference/about/target.png when available
- docs/design-spec.md
- docs/codex-rules.md
- docs/development-workflow.md

Task:
Compare the current About section against the available reference.

Focus only on:
- section title
- underline
- founder card
- founder initials or image area
- founder name and title
- company description text
- key facts or supporting content
- section padding
- desktop layout

Rules:
- Do not modify code.
- Do not modify unrelated sections.
- Do not change text unless explicitly requested.
- Use reference/about/target.png as the highest-priority visual source when available.
- Compare the current implementation against the reference.
- Prefer small targeted observations.
- Do not commit unless explicitly requested.

Output:
- Matching areas
- Visual differences
- Priority of each difference
- Items that should be manually checked in the browser
