# Why Moweigo Refine by Measurement Prompt

Use:
- reference/why-moweigo/target.png when available
- the latest Why Moweigo measurement report
- docs/design-spec.md
- docs/codex-rules.md
- docs/development-workflow.md

Task:
Modify ONLY the Why Moweigo section based on the latest measurement report.

Rules:
1. Fix only the top 3 highest-priority visual differences.
2. Do not modify unrelated sections.
3. Do not change text unless explicitly requested.
4. Do not redesign.
5. Do not replace images or background graphics unless explicitly requested.
6. Do not change responsive/mobile behavior unless explicitly requested.
7. Prefer small pixel-level adjustments.
8. If a difference is under 5px, do not change it.
9. After editing, run npm run lint and npm run build.
10. Do not commit unless explicitly requested.

Output:
- Differences fixed
- Files changed
- Lint result
- Build result
- What should be manually checked in the browser
