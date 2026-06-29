# Development Workflow

## 1. Purpose

This workflow keeps Codex changes controlled, measurable, and easy to review. It helps ensure every update is based on the current project state, follows the agreed design direction, and avoids accidental changes outside the requested scope.

## 2. Standard Workflow

Every task must follow this process:

- Inspect current project files.
- Read `docs/design-spec.md`.
- Read `docs/codex-rules.md`.
- Understand the requested section or feature.
- If a reference image or spec exists, compare against it.
- Propose a short implementation plan.
- Wait for approval when requested.
- Make small targeted changes.
- Run lint/build when relevant.
- Report exactly which files changed.

## 3. Task Types

### Visual refinement

- Inspect the current implementation.
- Read the design spec and Codex rules.
- Compare the current UI against the reference image or visual goal.
- Identify only the visual differences in the requested area.
- Adjust layout, spacing, typography, sizing, colors, or positioning only within the requested scope.
- Verify visually when possible.

### Content update

- Inspect where the requested content appears.
- Update only the requested text or data.
- Do not change layout, styling, or unrelated content unless explicitly requested.
- Confirm that business information remains accurate and consistent.

### New page

- Review the planned structure in `docs/website-plan.md`.
- Confirm the requested page goal and content scope.
- Reuse existing visual patterns where possible.
- Build the page in small sections.
- Avoid changing existing pages unless required for navigation or routing.

### Bug fix

- Reproduce or inspect the issue first.
- Identify the smallest safe fix.
- Avoid unrelated refactoring.
- Run relevant checks after the change.
- Explain the cause and the fix clearly.

### Asset replacement

- Confirm the asset being replaced and where it is used.
- Preserve existing layout and sizing unless explicitly requested.
- Replace only the requested asset.
- Verify that the new asset displays correctly.

## 4. Safety Rules

- Never redesign without approval.
- Never modify unrelated sections.
- Never delete existing sections unless explicitly requested.
- Never change business content unless explicitly requested.
- Prefer small commits.

## 5. Review Checklist

After each task, confirm:

- Files changed.
- Visual impact.
- Build/lint status.
- What should be manually checked in browser.
