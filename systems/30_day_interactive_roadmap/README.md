# BetOnU 30-Day Interactive Roadmap

This is a standalone internal execution roadmap for moving BetOnU from project foundation to launch preparation over 30 days.

It is designed as a local, polished dashboard-style HTML/CSS/JS tool. It does not use a backend, build system, framework, or external dependencies.

## How to open and use it

Open `index.html` in a browser.

Use the page to:

- review the current day focus
- check off roadmap tasks
- filter tasks by all, open, completed, or high priority
- track overall and weekly progress
- jump to the next recommended action
- reset saved progress when starting over

## Files included

- `index.html` - page structure and dashboard shell
- `styles.css` - responsive premium UI styling
- `script.js` - roadmap data, rendering, filters, checkbox state, and local progress saving
- `README.md` - usage notes and assumptions

## Assumptions made

- This is an internal execution tool, so it belongs in `systems/` rather than the public `website/` folder.
- The roadmap is about preparing BetOnU for launch, not promising player outcomes.
- The first 30 days should focus on offer clarity, product materials, landing page copy, content, onboarding, soft launch, and early user learning.
- BetOnU remains a low-cost DIY recruiting system with structure, templates, feedback, education, and accountability.
- Future platform ideas are not presented as current functionality.

## How progress saving works

Checkbox progress is saved in the browser using `localStorage` under this key:

```text
betonu-30-day-roadmap-progress-v1
```

Progress is local to the browser and device. There is no account, sync, backend, database, or analytics.

The reset button clears the saved checklist state for this roadmap in the current browser.

## How to edit roadmap tasks later

Edit the `roadmap` array near the top of `script.js`.

Each week contains:

- `week`
- `theme`
- `goal`
- `days`

Each day contains:

- `day`
- `title`
- `summary`
- `tasks`

Each task uses:

```js
task("Task title", "High", "Short note")
```

Supported priorities are `High`, `Medium`, and `Low`.

If you change existing day/task order after progress has already been saved, old checkbox state may no longer match the intended tasks. Use the reset button after major edits.
