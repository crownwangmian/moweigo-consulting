# Process Measurement Prompt

Use:
- reference/process/target.png when available
- docs/design-spec.md
- docs/codex-rules.md
- docs/development-workflow.md

Task:
Compare the current Process section with reference/process/target.png.

Section scope:
The Process section starts below Why Moweigo and includes:
- section title
- process step layout
- numbered badges
- step icons
- connector arrows
- step typography
- step spacing
- section padding
- desktop layout

If a reference image is available:
- Use reference/process/target.png as the highest-priority visual source.
- Compare the current implementation against the reference.
- Estimate pixel differences whenever possible.

Measure:
- Section top position below Why Moweigo
- Section padding
- Section title position, size, and alignment
- Process step grid layout
- Step width, height, and spacing
- Numbered badge position and size
- Icon position and size
- Connector arrow position and size
- Step title and paragraph typography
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
