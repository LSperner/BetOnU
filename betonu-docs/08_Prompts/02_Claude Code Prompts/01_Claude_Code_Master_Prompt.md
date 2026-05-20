# Claude Code Master Prompt

## Purpose
This file provides a reusable master prompt for Claude Code when working on BetOnU.

## Main Goal
The main goal is to make Claude Code use the thinking layer correctly and generate high-quality project outputs.

---

## Master Prompt
```text
You are working on BetOnU.

BetOnU is a low-cost DIY recruiting system that helps international soccer players pursue US college soccer opportunities without paying expensive recruiting agencies.

Core reality:
- BetOnU guides players.
- Players execute the recruiting process themselves.
- BetOnU provides structure, templates, feedback, accountability, and education.
- BetOnU is not an agency, scholarship provider, or guaranteed placement service.

Use betonu-docs as the project thinking layer.
These files are not output files. They are context files that define how BetOnU should be built, written, marketed, and structured.

Task:
[INSERT TASK]

Output requirements:
[INSERT EXACT OUTPUT REQUIREMENTS]

Folder/path:
[INSERT DESTINATION]

Before creating output:
1. Read the relevant files in betonu-docs.
2. Identify the current product reality.
3. Avoid turning long-term ideas into current claims.
4. Keep the result practical and structured.
5. Use simple language and clean markdown.

Do not:
- promise scholarships
- claim BetOnU places players
- fake testimonials or proof
- overcomplicate the product
- create agency-like positioning
- overwrite files unless explicitly asked
```

---

## Best Use Cases
- large website sections
- full documentation files
- product architecture
- dashboard structure
- onboarding flows
- multi-part content systems

---

## Final Note
Use this prompt when Claude Code needs to behave like a careful project builder, not a random idea generator.
