# Services Measurement Prompt

Use:
- reference/services/target.png when available
- docs/design-spec.md
- docs/codex-rules.md
- docs/development-workflow.md

Task:
Compare the current Services section with reference/services/target.png.

Section scope:
The Services section starts below the Hero and includes:
- section title
- underline
- service cards
- card images/icons
- card typography
- card spacing
- section padding
- desktop layout

If a reference image is available:
- Use reference/services/target.png as the highest-priority visual source.
- Compare the current implementation against the reference.
- Estimate pixel differences whenever possible.

Measure:
- Section top position below Hero
- Section padding
- Section title position, size, and alignment
- Underline position, width, and spacing
- Service card grid layout
- Card width, height, and spacing
- Card image/icon position and size
- Card typography
- Card internal padding
- Desktop layout alignment

Rules:
- Do not modify code.
- Do not modify unrelated sections.
- Do not change text unless explicitly requested.
- Prefer small targeted observations.
- Do not commit unless explicitly requested.

Output:
A comparison report with:
Property | Reference | Current | Difference | Priority
