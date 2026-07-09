# Hero Measurement Prompt

Use:
- reference/hero/target.png
- docs/design-spec.md
- docs/codex-rules.md
- docs/development-workflow.md

Task:
Compare the current desktop Hero section with reference/hero/target.png.

Important:
The target image is a desktop hero reference, even if its file width is around 860px.
Do NOT compare against mobile or tablet layout.

Viewport rule:
Use a desktop-equivalent viewport:
- width: 1030px
- height: 426px

Do not use any viewport below the desktop breakpoint.

Measure:
- Hero height
- Header height
- Logo position and size
- Navigation position and spacing
- Header CTA position and size
- Hero title position, size, line-height
- Subtitle position, width, line-height
- CTA row position, button size, button gap
- Feature bar position, width, height, card spacing
- Background image position and scale
- World map alignment
- Skyline alignment
- Light arc position

Output:
A comparison report with:
Property | Reference | Current | Difference | Priority

Do not modify code.
