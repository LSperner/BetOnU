# Codex Prompts Index

## Purpose
This file stores prompt frameworks for using Codex with the BetOnU project folder.

## Main Goal
The main goal is to make Codex work inside the project structure without misunderstanding the difference between AI context files and output folders.

---

## Core Instructions
When using Codex for BetOnU, always explain:

- betonu-docs is the AI thinking layer
- files outside betonu-docs are output or implementation folders
- Codex should read relevant context before generating output
- Codex should not rewrite strategy unless asked
- Codex should create practical files in the correct folder
- Codex should keep naming clean and structured
- Codex should ask fewer questions and make reasonable implementation decisions

---

## Core Codex Prompt Template
Use this structure:

```text
You are working inside the BetOnU project folder.

Before creating anything, read the relevant files inside betonu-docs. Treat betonu-docs as the AI thinking layer, not as an output folder.

Task:
[describe task]

Output:
[describe exact output]

Destination:
[folder/path]

Rules:
- Keep BetOnU positioned as a DIY recruiting system.
- Do not make BetOnU sound like an agency or scholarship provider.
- Do not promise guaranteed outcomes.
- Use clear, practical structure.
- If there are conflicts, prioritize README.md, Decisions, Strategy, Product, Brand, then Archive.
- Do not overwrite existing files unless explicitly asked.
```

---

## Example Use Cases
- create website copy files
- create landing page sections
- create README files
- create folder structures
- generate content scripts
- create template files
- organize output folders
- clean naming conventions
- create project documentation

---

## Future Features
- Codex prompt for website build
- Codex prompt for Framer copy export
- Codex prompt for PDF guide structure
- Codex prompt for content calendar generation
- Codex prompt for folder cleanup
- Codex prompt for README updates

---

## Final Note
Codex should be used for structured execution.

It should turn BetOnU strategy into files, systems, copy, and organized outputs.
