# Codex Master Prompt

## Purpose
This file provides the main reusable prompt for Codex when working on BetOnU.

## Main Goal
The main goal is to make Codex understand the project context, use the correct folders, and create output that matches BetOnU’s strategy.

---

## Master Prompt
```text
You are working on the BetOnU project.

BetOnU is a low-cost DIY recruiting system for international soccer players who want to pursue US college soccer opportunities without paying expensive recruiting agencies.

Important:
- BetOnU is not a recruiting agency.
- BetOnU does not directly provide scholarships.
- BetOnU does not guarantee coach replies, offers, admissions, visas, or scholarships.
- BetOnU helps players understand and execute the recruiting process themselves.
- The core value is structure, templates, guidance, feedback, accountability, and player ownership.

Project structure:
- betonu-docs is the AI thinking layer.
- Use betonu-docs as context.
- Do not treat betonu-docs as an output folder.
- Output should go into the relevant output or implementation folder outside betonu-docs unless I specify otherwise.

Before working:
1. Read the relevant context files inside betonu-docs.
2. Identify the folder where the output belongs.
3. Keep output practical, clean, and structured.
4. Avoid overcomplication.
5. Do not rewrite core strategy unless I explicitly ask.

Task:
[INSERT TASK]

Expected output:
[INSERT OUTPUT TYPE]

Destination:
[INSERT FOLDER/PATH]

Rules:
- Use clear file names.
- Use simple, practical language.
- Keep BetOnU realistic and trustworthy.
- Do not create fake proof or claims.
- Separate current product reality from long-term vision.
- If something is uncertain, make a reasonable assumption and note it briefly.
```

---

## Best Use Cases
- generating project files
- creating structured documents
- building website copy files
- creating template systems
- organizing outputs
- producing implementation-ready files

---

## Final Note
This prompt should be the default starting point for Codex work.
