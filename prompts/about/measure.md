# About Measurement Prompt

Use:
- reference/about/target.png when available
- docs/design-spec.md
- docs/codex-rules.md
- docs/development-workflow.md

Task:
Compare the current About section with reference/about/target.png.

Section scope:
The About section includes:
- section title
- underline
- founder card
- founder initials or image area
- founder name and title
- company description text
- key facts or supporting content
- section padding
- desktop layout

If a reference image is available:
- Use reference/about/target.png as the highest-priority visual source.
- Compare the current implementation against the reference.
- Estimate pixel differences whenever possible.

Measure:
- Section dimensions
- Top and bottom padding
- Title position, size, and alignment
- Underline size and position
- Founder card position and size
- Founder visual size and placement
- Text block position and width
- Typography sizes and line heights
- Column spacing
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
