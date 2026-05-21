# Platform Decisions

## Purpose
This file stores current platform decisions for BetOnU.

It should guide AI when making recommendations about Skool, Circle, GoHighLevel, Notion, Framer, Stripe, Codex, Claude Code, and future platform builds.

## Main Goal
The main goal is to keep the platform strategy practical and aligned with the current stage of BetOnU.

---

## Current Decisions
- BetOnU does not need a custom SaaS platform at the beginning.
- The platform should support a structured recruiting process, not just host content.
- The platform must make phases, templates, feedback, and accountability easy to access.
- betonu-docs is the AI thinking layer.
- Output and implementation files should live outside betonu-docs.
- Framer can be used for the public website or landing page.
- Stripe can be used for payments.
- **Confirmed MVP Platform**: The MVP will launch on **Skool** to minimize upfront software costs while providing a gamified community, standard course player, and discussion categories.
- **Circle Migration Roadmap**: A migration to **Circle** is planned once the product is validated and budget permits, to leverage Circle's superior brand isolation, custom spaces, and structured gating.
- **GoHighLevel (GHL)**: Relegated strictly to back-end marketing funnels, landing pages, CRM pipeline management, and initial email automation.
- Notion is the primary tool for custom templates and player outreach trackers, shared directly with members as templates rather than fully integrated software.

---

## Current Platform Logic
The platform should be chosen based on:

- speed of launch
- user experience
- access control
- phase-based progression
- feedback workflow
- community/accountability
- payment handling
- automation needs
- professional appearance

---

## Important Tradeoff
Simple launch is better than overbuilding.

BetOnU should validate the offer, user behavior, pricing, and feedback demand before building a custom platform.

---

## Avoid
- Do not recommend a custom SaaS build too early.
- Do not choose a platform only because it looks advanced.
- Do not make the platform more important than the recruiting system.
- Do not make betonu-docs an output folder.
- Do not ignore the need for clear user progression.

---

## Future Features
- custom recruiting dashboard
- player progress tracker
- AI fit report
- profile builder
- outreach tracker
- parent view
- mobile app
- white-label academy portal

---

## Final Note
The platform is not the product.

The product is the guided recruiting process.
