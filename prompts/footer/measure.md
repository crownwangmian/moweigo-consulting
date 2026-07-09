# Footer Measurement Prompt

Use:
- reference/footer/target.png when available
- docs/design-spec.md
- docs/codex-rules.md
- docs/development-workflow.md

Task:
Compare the current Footer section with reference/footer/target.png.

Section scope:
The Footer section includes:
- footer background
- logo or company name
- navigation links
- contact information
- social links or icons
- copyright line
- spacing
- desktop layout

If a reference image is available:
- Use reference/footer/target.png as the highest-priority visual source.
- Compare the current implementation against the reference.
- Estimate pixel differences whenever possible.

Measure:
- Footer dimensions
- Top and bottom padding
- Logo or company name position and size
- Link group position and spacing
- Contact information position and spacing
- Icon size and spacing
- Typography sizes and line heights
- Colors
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
