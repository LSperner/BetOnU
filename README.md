# BetOnU Project README

BetOnU is a low-cost DIY recruiting system for international soccer players who want to pursue US college soccer opportunities without paying expensive recruiting agencies.

BetOnU helps players understand the US college recruiting process, build their player profile, improve their highlight video, contact coaches, follow up, track outreach, evaluate opportunities, and move through the process with structure, feedback, and accountability.

BetOnU is not a recruiting agency, scholarship provider, guaranteed placement service, admissions service, visa service, or secret coach network.

## What this project folder is for

This folder is the working home for BetOnU strategy, brand, product, marketing, operations, prompts, design assets, platform work, experiments, and generated outputs.

The most important rule:

AI tools should read `betonu-docs` for context before creating outputs.

Everything outside `betonu-docs` should be treated as working, output, implementation, or asset space depending on the folder name.

## Folder structure overview

```text
.
|-- README.md
|-- archive/
|-- assets/
|   `-- Logo/
|-- automations/
|-- betonu-docs/
|   |-- 01_Brand/
|   |-- 02_Content/
|   |-- 03_Product/
|   |   `-- MVP/
|   |-- 04_Platform/
|   |-- 05_Operations/
|   |-- 06_Marketing/
|   |-- 07_Strategy/
|   |-- 08_Prompts/
|   |   |-- 01_Codex Prompts/
|   |   |-- 02_Claude Code Prompts/
|   |   |-- 03_Content Prompts/
|   |   |-- 04_Design Prompts/
|   |   |-- 05_Research Prompts/
|   |   |-- 06_Marketing Prompts/
|   |   |-- 07_Website Promps/
|   |   `-- 08_Operations Prompt/
|   |-- 09_SOPs/
|   |-- 10_Feedback/
|   |-- 11_Decisions/
|   |-- 12_Roadmap/
|   |-- 13_User Insights/
|   `-- 99_Archive/
|-- content/
|-- experiments/
|-- platform/
|-- prompts/
|-- systems/
`-- website/
```

## `betonu-docs` vs other folders

`betonu-docs` is the AI thinking layer and context layer. It contains strategic, brand, product, marketing, platform, SOP, roadmap, prompt, decision, feedback, and user insight documents.

Use `betonu-docs` to understand what BetOnU is, what it is not, what has already been decided, how the product should be positioned, what users need, and how outputs should sound.

Use the other root folders as working or output spaces:

- `assets/`: Brand files, logos, images, and visual source material.
- `archive/`: Old or inactive project material.
- `automations/`: Automation-related work and recurring process material.
- `content/`: Generated or working content outputs.
- `experiments/`: Drafts, tests, prototypes, and exploratory work.
- `platform/`: Platform implementation, product build files, or platform-specific output.
- `prompts/`: Reusable prompts outside the main documentation layer.
- `systems/`: Operational systems, trackers, workflows, or structured process files.
- `website/`: Website implementation, copy, pages, prototypes, and related output.

## Context priority order

If documents conflict, use this priority order:

1. `README.md`
2. `betonu-docs/11_Decisions`
3. `betonu-docs/07_Strategy`
4. `betonu-docs/03_Product`
5. `betonu-docs/01_Brand`
6. `betonu-docs/06_Marketing`
7. `betonu-docs/12_Roadmap`
8. `betonu-docs/99_Archive`

Only use `99_Archive` as historical reference. Do not treat archived ideas as current decisions unless a newer source confirms them.

## What to read before creating outputs

Always start with this `README.md`.

Then read the most relevant docs for the task:

- Brand, tone, positioning, or design: `betonu-docs/01_Brand`
- Content strategy, content pillars, viral analysis, hooks, scripts, and content planning: `betonu-docs/02_Content`
- Product features, MVP, dashboard, tracker, profile, feedback system: `betonu-docs/03_Product`
- Platform setup, Circle, GHL, user journey, phase unlocks: `betonu-docs/04_Platform`
- Operations, support, onboarding, feedback handling: `betonu-docs/05_Operations` and `betonu-docs/09_SOPs`
- Marketing, funnel, content channels, claims boundaries: `betonu-docs/06_Marketing`
- Strategy, business model, positioning, tradeoffs: `betonu-docs/07_Strategy`
- Prompts for specific tools or workflows: `betonu-docs/08_Prompts`
- Feedback rules and review standards: `betonu-docs/10_Feedback`
- Confirmed decisions: `betonu-docs/11_Decisions`
- Future plans: `betonu-docs/12_Roadmap`
- User fears, goals, objections, language, myths, parent concerns: `betonu-docs/13_User Insights`

When possible, read index files first, then the specific detailed files needed for the task.

## Current Reality vs Long-Term Vision

Current reality is that BetOnU is a DIY recruiting system that helps international soccer players pursue US college soccer opportunities through structure, templates, feedback, accountability, and education.

Long-term vision may include a broader digital recruiting platform, AI tools, dashboards, or international athlete expansion. Do not present long-term vision as current product functionality unless explicitly requested.

## Core BetOnU Rules

- Do not make BetOnU sound like a recruiting agency.
- Do not claim BetOnU directly provides scholarships.
- Do not promise scholarships, offers, admissions, visas, coach replies, roster spots, trials, or placements.
- Do not imply BetOnU has a secret network of coaches.
- Do not describe expensive agencies as always bad; position BetOnU as a practical DIY alternative for players who want structure at a lower cost.
- Do not treat long-term roadmap ideas as current product functionality.
- Keep outputs practical, structured, realistic, and honest.
- Make the player responsible for effort, outreach, follow-up, and decision-making.
- Position BetOnU as guidance, structure, tools, education, feedback, and accountability.

## Avoiding wrong claims

Use careful language:

- Say "helps players contact coaches", not "gets players recruited."
- Say "supports scholarship pursuit", not "provides scholarships."
- Say "improves recruiting readiness", not "guarantees offers."
- Say "offers structure and feedback", not "acts as your recruiting agent."
- Say "opportunities may depend on level, academics, timing, fit, communication, and coach needs", not "players will receive opportunities."

If a claim is not clearly supported by current documents, either avoid it or label it as a draft assumption.

## Default AI Behavior

- If the task is unclear, inspect relevant folders first.
- Do not invent new folders if an existing folder fits.
- Do not modify `betonu-docs` unless explicitly asked.
- Prefer practical, editable output over overcomplicated systems.
- Make reasonable assumptions, but note them briefly.

## Output Rules

- Save outputs in the folder that matches the work.
- Do not save generated output inside `betonu-docs` unless the task is explicitly to update documentation.
- Do not modify source context files unless asked.
- Do not overwrite existing files without checking their purpose first.
- Use clear filenames with dates or descriptive names when useful.
- Keep generated outputs structured, editable, and easy to reuse.
- For implementation work, keep source files in the appropriate implementation folder, usually `website/`, `platform/`, `systems/`, or `experiments/`.
- For content drafts, use `content/`.
- For prompt drafts, use `prompts/` unless the prompt belongs in the official prompt library under `betonu-docs/08_Prompts`.
- For design exports or source assets, use `assets/` or a clearly named design/output folder.

## When creating new folders

Before creating a new folder, check whether an existing folder already fits the task.

Only create a new folder if:

- the output does not clearly belong in an existing folder
- the new folder will be reused
- the folder name is clear and practical
- the folder does not duplicate an existing purpose

Do not create unnecessary nested folder structures. Keep the project simple and easy to navigate.

## How to use this project with Codex

Codex should behave like a project-aware builder and editor.

Recommended workflow:

1. Inspect the folder structure before making changes.
2. Read this `README.md`.
3. Read the relevant `betonu-docs` sections for the task.
4. Check existing files in the target output folder.
5. Make only the requested changes.
6. Save outputs in the correct non-doc folder unless documentation changes were requested.
7. Verify what changed before finishing.

Codex should not casually rewrite strategy, brand, product, or decision documents. When creating code, website files, content, systems, or prompts, it should use `betonu-docs` as context and write the result to the appropriate workspace folder.

Example Codex tasks:

- Build a landing page in `website/` using brand and marketing context.
- Create a coach outreach tracker in `systems/` using product and operations context.
- Draft content scripts in `content/` using user insights and content strategy.
- Prototype a dashboard in `experiments/` using MVP product docs.

## How to use this project with Claude Code

Claude Code should treat the repository as a structured project workspace.

Before writing code or files, it should read:

1. `README.md`
2. `betonu-docs/11_Decisions`
3. The most relevant product, platform, brand, marketing, or operations docs
4. Any existing files in the target implementation folder

Claude Code should keep implementation outputs outside `betonu-docs` unless explicitly updating project documentation. It should avoid broad rewrites, preserve existing files, and clearly explain what it changed.

## How to use this project with ChatGPT

ChatGPT should use this project as a context library and output generator.

Recommended workflow:

1. Read this README.
2. Ask which output is needed if the task is unclear.
3. Pull context from the relevant `betonu-docs` folders.
4. Draft practical, realistic output.
5. Follow the Core BetOnU Rules and Output Rules.

Good ChatGPT outputs include landing page copy, email scripts, coach outreach templates, content ideas, SOP drafts, player worksheets, profile checklists, and review frameworks.

## How to use this project with design tools

Design tools like Canva, OpenDesign, Figma-style tools, and visual AI tools should use BetOnU brand and design context before creating assets.

Read first:

1. `README.md`
2. `betonu-docs/01_Brand`
3. `betonu-docs/01_Brand/04_Visual_Direction.md`
4. `betonu-docs/01_Brand/05_Brand_Rules_and_Boundaries.md`
5. Relevant marketing, content, or product docs for the asset
6. `assets/Logo/` for existing logo material

Design outputs should feel practical, trustworthy, sports-focused, and clear. Avoid making BetOnU look like a luxury agency, a scholarship marketplace, a university, or a guaranteed placement program.

## Example workflows

Create website copy:

1. Read `README.md`.
2. Read `betonu-docs/01_Brand`, `betonu-docs/06_Marketing`, and `betonu-docs/07_Strategy`.
3. Check `website/` for existing files.
4. Save copy or implementation in `website/`.

Create a player worksheet:

1. Read `README.md`.
2. Read `betonu-docs/03_Product`, `betonu-docs/10_Feedback`, and `betonu-docs/13_User Insights`.
3. Save the worksheet in `systems/` or `content/`, depending on use.

Create social content:

1. Read `README.md`.
2. Read `betonu-docs/02_Content`, `betonu-docs/06_Marketing`, and `betonu-docs/13_User Insights`.
3. Save drafts in `content/`.

Create a design asset:

1. Read `README.md`.
2. Read `betonu-docs/01_Brand` and the relevant design prompt in `betonu-docs/08_Prompts/04_Design Prompts`.
3. Use existing files in `assets/Logo/`.
4. Save exports or editable design notes in `assets/` or the requested output folder.

## What not to do

- Do not ignore `betonu-docs` and invent strategy from scratch.
- Do not use archived files as current truth.
- Do not make unsupported claims about scholarships, offers, admissions, visas, placements, or coach access.
- Do not create agency-style messaging.
- Do not present future roadmap ideas as already available.
- Do not scatter outputs randomly across the project.
- Do not overwrite source context files unless specifically asked.
- Do not make vague motivational content when the task calls for practical recruiting structure.
