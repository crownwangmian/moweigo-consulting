# Industries Measurement Prompt

Use:
- reference/industries/target.png when available
- docs/design-spec.md
- docs/codex-rules.md
- docs/development-workflow.md

Task:
Compare the current Industries section with reference/industries/target.png.

Section scope:
The Industries section includes:
- section title
- underline
- industry cards or content blocks
- icons or images
- card typography
- card spacing
- section padding
- desktop layout

If a reference image is available:
- Use reference/industries/target.png as the highest-priority visual source.
- Compare the current implementation against the reference.
- Estimate pixel differences whenever possible.

Measure:
- Section dimensions
- Section top and bottom padding
- Title position, size, and alignment
- Underline size and position
- Industry card or content block positions
- Card width, height, and spacing
- Icon or image size and placement
- Heading and description typography
- Overall desktop alignment

Rules:
- Do not modify code.
- Do not modify unrelated sections.
- Do not change text unless explicitly requested.
- Prefer small targeted observations.
- Do not commit unless explicitly requested.

Output:
A comparison report with:
Property | Reference | Current | Difference | Priority
