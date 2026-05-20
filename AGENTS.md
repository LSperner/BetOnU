# AGENTS.md

Persistent working instructions for Codex in this repository.

## Project Role

BetOnU is a low-cost DIY recruiting system for international soccer players pursuing US college soccer opportunities.

BetOnU helps players understand the recruiting process, build a player profile, improve a highlight video, contact coaches, follow up, track outreach, evaluate fit, and stay accountable.

BetOnU is not a recruiting agency, scholarship provider, admissions service, visa service, guaranteed placement service, or secret coach network.

## Core BetOnU Rules

- Position BetOnU as guidance, structure, tools, education, feedback, and accountability.
- Keep the player responsible for effort, outreach, follow-up, and decisions.
- Do not promise scholarships, offers, admissions, visas, coach replies, roster spots, trials, or placements.
- Do not imply BetOnU provides scholarships or has special coach access.
- Do not make BetOnU sound like an agency.
- Do not present roadmap ideas as current functionality.
- Keep outputs practical, honest, structured, and useful.
- Use careful language: "helps players contact coaches", "supports scholarship pursuit", "improves recruiting readiness", and "offers structure and feedback".

## Folder Logic

- `betonu-docs/` is the AI thinking and context layer. It is not an output folder.
- Do not modify `betonu-docs/` unless explicitly asked.
- Do not read the entire `betonu-docs/` folder by default. Read only relevant folders or files for the current task.
- Everything outside `betonu-docs/` is working space, implementation space, output space, or asset space depending on folder name.
- Use the real existing folder names in this repository. Do not invent folder names.
- Use existing folders before creating new ones.
- Save content drafts in `content/`.
- Save implementation work in `website/`, `platform/`, `systems/`, or `experiments/` as appropriate.
- Save reusable prompts in `prompts/` unless explicitly updating the official prompt library.
- Save brand assets, design exports, and source visuals in `assets/`.
- Treat `archive/` and `betonu-docs/99_Archive/` as historical reference only.

## Context Usage Rules

- Start with `README.md` for repository-level truth.
- Then read only the most relevant context for the task.
- Use `betonu-docs/11_Decisions` for confirmed decisions.
- Use `betonu-docs/07_Strategy` for positioning, business model, and tradeoffs.
- Use `betonu-docs/03_Product` for product, MVP, dashboard, tracker, profile, and feedback concepts.
- Use `betonu-docs/01_Brand` for brand, tone, messaging, and visual direction.
- Use `betonu-docs/06_Marketing` for funnel, claims boundaries, and channel strategy.
- Use `betonu-docs/02_Content` for scripts, hooks, content pillars, and content planning.
- Use `betonu-docs/08_Prompts` when creating, improving, or reusing prompts for Codex, Claude Code, ChatGPT, design tools, research, marketing, website work, or operations.
- Use `betonu-docs/10_Feedback` for profile reviews, highlight video reviews, outreach feedback, strategy feedback, offer evaluation, premium support, and feedback boundaries.
- Use `betonu-docs/13_User Insights` for player fears, goals, objections, parent concerns, and user language.
- Use `betonu-docs/05_Operations` and `betonu-docs/09_SOPs` for workflows, onboarding, support, and feedback handling.
- Use `betonu-docs/04_Platform` for platform setup, Circle, GHL, journeys, and phase unlocks.
- Use `betonu-docs/12_Roadmap` only for future plans, not current product claims.

## Priority Order

When sources conflict, use this order:

1. `AGENTS.md`
2. `README.md`
3. `betonu-docs/11_Decisions`
4. `betonu-docs/07_Strategy`
5. `betonu-docs/03_Product`
6. `betonu-docs/01_Brand`
7. `betonu-docs/06_Marketing`
8. `betonu-docs/12_Roadmap`
9. `betonu-docs/99_Archive`

Archived material is never current truth unless a newer source confirms it.

## Output Rules

- Create only what the task asks for.
- Do not rewrite source context files unless explicitly asked.
- Do not overwrite existing files without checking their purpose first.
- Keep outputs editable, reusable, and clearly structured.
- Use clear filenames with dates or descriptive names when useful.
- Do not scatter outputs across unrelated folders.
- If a claim is not clearly supported, avoid it or label it as a draft assumption.
- For code or implementation work, inspect existing files in the target folder before editing.

## Working Style

- Behave like a project-aware builder and editor.
- Be concise, practical, and direct.
- Prefer useful drafts and working implementation over elaborate systems.
- Make reasonable assumptions when the task is clear, and state important assumptions briefly.
- Ask only when missing context would materially change the result.
- Keep changes scoped.
- Verify what changed before finishing.
- Preserve the distinction between current reality and long-term vision.
