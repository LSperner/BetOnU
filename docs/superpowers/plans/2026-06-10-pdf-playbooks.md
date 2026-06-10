# PDF-Playbooks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build 6 print-ready HTML playbooks plus one shared `playbooks.css`, so a soccer player can open each file in a browser and "Print → Save as PDF" to get a branded A4 recruiting playbook.

**Architecture:** Static HTML/CSS, no backend, no build step, no libraries except Google Fonts (matches the existing `website/` pattern). One shared `playbooks.css` carries all styling. Each playbook is a standalone `.html` file made of `.page` sections (one per A4 sheet). Author paginates manually by adding `.page` divs so every printed sheet keeps its footer.

**Tech Stack:** HTML5, CSS3 (CSS custom properties, `@page`, `break-*`), Google Fonts (Playfair Display, Inter, Sora). macOS `open` for browser verification.

---

## Conventions for this project (read first)

- **No test framework.** Verification = open the file in a browser and visually check, then Cmd+P → "Als PDF sichern" and confirm the PDF. The plan's "verify" steps are visual, not automated.
- **Content source:** `systems/recruiting_materials/0X_*.md`. Content may be rewritten, tightened, or expanded — not bound verbatim.
- **Language:** All player-facing copy in German, address as "du".
- **Tone:** Dream → Reality → Execution. Short sentences, concrete examples, active voice.
- **Compliance (hard, from CLAUDE.md):** Never promise scholarships, offers, admissions, visas, coach replies, or placement. No agency framing. Use "hilft kontaktieren" not "vermittelt"; "verbessert Readiness" not "garantiert Angebote".
- **Commits:** This project commits only on instruction, BUT for plan execution each task ends with a commit step — run them. Use `docs:`/`feat:` prefixes per CLAUDE.md.
- **`build_betonu_starter_playbook.py` is off-limits** — do not modify or delete it.

## File structure

```text
systems/pdf_playbooks/
├─ playbooks.css                      ← Task 1 (the shared system)
├─ 02_profil-video.html               ← Task 2 (reference playbook)
├─ 01_onboarding.html                 ← Task 3
├─ 03_coach-research.html             ← Task 4
├─ 04_outreach-followup.html          ← Task 5
├─ 05_tracker-angebote.html           ← Task 6
├─ 06_akademik-gpa.html               ← Task 7
└─ build_betonu_starter_playbook.py   ← UNCHANGED
```

## CSS class contract (used by every playbook)

| Class | Purpose |
|-------|---------|
| `.page` | One A4 sheet. `.page.cover` for the cover. |
| `.eyebrow` | Sora uppercase tracked label. `.version` modifier = gold. |
| `.dot` | Gold cover dot. |
| `.cover-numeral` / `.cover-rule` / `.cover-title` / `.cover-standfirst` / `.cover-foot` | Cover hero parts. |
| `.section-head` + `.section-num` + `.section-title` | Numbered section header. |
| `.section-intro` | One-line section lead-in. |
| `.sublabel` | Sora uppercase sub-block label (e.g. "A · Persönliche Informationen"). |
| `.check-item` > `.check-box` + `<p>` | Pen-tickable checklist row. |
| `.callout` > `.callout-label` + `<p>` | Gold-rule example/warning box. |
| `.template` > `.template-label` + `<pre>` | Email/DM copy block. |
| `.data-table` | Tracker / GPA-conversion table. |
| `.prose` | Body paragraph. |
| `.foot` | Running footer on content pages. |

---

### Task 1: Shared print stylesheet

**Files:**
- Create: `systems/pdf_playbooks/playbooks.css`

- [ ] **Step 1: Write `playbooks.css` with the full content below**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700;900&family=Sora:wght@400;600;700&display=swap');

:root{
  --paper:#F6F3EF;
  --surface:#FFFFFF;
  --navy:#0B1220;
  --gold:#C79D3E;
  --muted:#6B7280;
  --line:rgba(11,18,32,0.15);
  --gold-tint:rgba(199,157,62,0.08);
  --font-display:'Playfair Display',Georgia,serif;
  --font-body:'Inter',system-ui,sans-serif;
  --font-label:'Sora',sans-serif;
}

*{box-sizing:border-box}
html,body{margin:0;padding:0}

body{
  background:#e9e6e0;
  font-family:var(--font-body);
  color:var(--navy);
  -webkit-print-color-adjust:exact;
  print-color-adjust:exact;
}

.page{
  width:210mm;
  min-height:297mm;
  background:var(--paper);
  margin:10mm auto;
  padding:18mm 16mm;
  position:relative;
  box-shadow:0 4px 24px rgba(11,18,32,0.12);
  display:flex;
  flex-direction:column;
}

.eyebrow{
  font-family:var(--font-label);
  font-size:8.5pt;
  letter-spacing:0.18em;
  text-transform:uppercase;
  color:var(--muted);
  font-weight:600;
  margin:0;
}
.dot{width:7px;height:7px;border-radius:50%;background:var(--gold);display:inline-block}

/* Cover */
.cover-top{display:flex;justify-content:space-between;align-items:center}
.cover .cover-body{margin-top:auto;margin-bottom:auto}
.cover-numeral{font-family:var(--font-display);font-weight:900;font-size:150pt;line-height:0.8;color:var(--navy);margin:0}
.cover-rule{width:54px;height:4px;background:var(--gold);margin:18px 0 22px}
.cover-title{font-family:var(--font-display);font-weight:600;font-size:34pt;line-height:1.1;margin:0}
.cover-standfirst{font-size:12pt;line-height:1.6;color:var(--muted);margin:16px 0 0;max-width:130mm}
.cover-foot{display:flex;justify-content:space-between;border-top:0.75px solid var(--line);padding-top:12px}
.cover-foot .version{color:var(--gold)}

/* Section header */
.section-head{display:flex;align-items:baseline;gap:10px;margin-bottom:6px;break-inside:avoid}
.section-num{font-family:var(--font-display);font-weight:700;font-size:15pt;color:var(--gold)}
.section-title{font-family:var(--font-display);font-weight:600;font-size:15pt;margin:0}
.section-intro{font-size:10.5pt;color:var(--muted);line-height:1.55;margin:0 0 14px}

.sublabel{
  font-family:var(--font-label);
  font-size:8.5pt;letter-spacing:0.14em;text-transform:uppercase;
  color:var(--muted);font-weight:600;margin:16px 0 10px;
}

/* Checklist */
.check-item{display:flex;gap:10px;align-items:flex-start;margin-bottom:10px;break-inside:avoid}
.check-box{width:13px;height:13px;border:1.5px solid var(--navy);border-radius:2px;flex-shrink:0;margin-top:2px}
.check-item p{font-size:10.5pt;line-height:1.4;margin:0}
.check-item strong{font-weight:600}

/* Callout */
.callout{
  border-left:3px solid var(--gold);
  background:var(--gold-tint);
  padding:12px 14px;margin:16px 0;border-radius:0 2px 2px 0;
  break-inside:avoid;
}
.callout-label{
  font-family:var(--font-label);font-size:8pt;letter-spacing:0.12em;
  text-transform:uppercase;color:var(--gold);font-weight:700;margin:0 0 5px;
}
.callout p{font-size:10pt;line-height:1.5;margin:0;color:var(--navy)}

/* Template block (emails/DMs) */
.template{
  border:0.75px solid var(--line);background:var(--surface);
  padding:14px 16px;margin:14px 0;border-radius:4px;break-inside:avoid;
}
.template-label{
  font-family:var(--font-label);font-size:8pt;letter-spacing:0.12em;text-transform:uppercase;
  color:var(--muted);font-weight:700;margin:0 0 8px;
}
.template pre{
  font-family:var(--font-body);font-size:10pt;line-height:1.55;white-space:pre-wrap;margin:0;color:var(--navy);
}

/* Data table */
.data-table{width:100%;border-collapse:collapse;margin:14px 0;font-size:9.5pt;break-inside:avoid}
.data-table th{
  font-family:var(--font-label);font-size:8pt;letter-spacing:0.08em;text-transform:uppercase;
  color:var(--muted);font-weight:700;text-align:left;padding:8px 10px;border-bottom:1.5px solid var(--navy);
}
.data-table td{padding:8px 10px;border-bottom:0.75px solid var(--line);line-height:1.4;vertical-align:top}
.data-table tr:last-child td{border-bottom:none}

/* Prose + footer */
.prose{font-size:10.5pt;line-height:1.6;margin:0 0 12px}
.foot{margin-top:auto;display:flex;justify-content:space-between;border-top:0.75px solid var(--line);padding-top:10px}

/* Print */
@page{size:A4;margin:0}
@media print{
  body{background:none}
  .page{margin:0;box-shadow:none;break-after:page}
  .page:last-child{break-after:auto}
}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
```

- [ ] **Step 2: Commit**

```bash
git add systems/pdf_playbooks/playbooks.css
git commit -m "feat: shared print stylesheet for PDF playbooks"
```

(No standalone verification — the stylesheet is exercised visually in Task 2.)

---

### Task 2: Playbook 02 — Profil & Highlight-Video (reference)

This is the reference playbook. Tasks 3–7 copy its structure exactly, changing only cover values and content.

**Files:**
- Create: `systems/pdf_playbooks/02_profil-video.html`
- Read for content: `systems/recruiting_materials/02_profile_and_video_checklists.md`

**Cover values:** numeral `02` · title `Profil &amp;<br>Highlight-Video` · phase `Phase 1` · footer label `BetOnU · 02 Profil &amp; Video` · standfirst: one sentence (Dream→Execution) about profile + video being the first thing a coach sees.

**Sections (from source, expand freely):**
1. Spielerprofil-Checkliste → sub-blocks A Persönliches · B Sportliches · C Akademisches · D Medien & Links
2. Highlight-Video-Checkliste (der „No-Hype"-Leitfaden)

- [ ] **Step 1: Write `02_profil-video.html` using this exact skeleton, filling all sections from the source**

```html
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BetOnU Playbook 02 — Profil &amp; Highlight-Video</title>
<link rel="stylesheet" href="playbooks.css">
</head>
<body>

<section class="page cover">
  <div class="cover-top">
    <p class="eyebrow">BetOnU · Recruiting Playbook</p>
    <span class="dot"></span>
  </div>
  <div class="cover-body">
    <p class="cover-numeral">02</p>
    <div class="cover-rule"></div>
    <h1 class="cover-title">Profil &amp;<br>Highlight-Video</h1>
    <p class="cover-standfirst">Dein Profil und dein Video sind das Erste, was ein Trainer von dir sieht. Hier baust du beide so, dass sie für dich arbeiten.</p>
  </div>
  <div class="cover-foot">
    <span class="eyebrow">Phase 1</span>
    <span class="eyebrow version">Version 1.0</span>
  </div>
</section>

<section class="page">
  <div class="section-head">
    <span class="section-num">1</span>
    <h2 class="section-title">Spielerprofil-Checkliste</h2>
  </div>
  <p class="section-intro">Dein Profil liefert alle Fakten auf einen Blick. Geh jedes Feld durch, bevor du es teilst.</p>

  <p class="sublabel">A · Persönliche Informationen</p>

  <div class="check-item">
    <span class="check-box"></span>
    <p><strong>Vollständiger Name</strong> — Vor- und Nachname, keine Spitznamen.</p>
  </div>
  <div class="check-item">
    <span class="check-box"></span>
    <p><strong>Geburtsdatum &amp; Alter</strong> — Trainer brauchen dein genaues Alter für die Eligibility.</p>
  </div>
  <div class="check-item">
    <span class="check-box"></span>
    <p><strong>Herkunftsland &amp; Wohnort</strong> — z. B. „Deutschland, Hamburg".</p>
  </div>
  <div class="check-item">
    <span class="check-box"></span>
    <p><strong>Körpergröße &amp; Gewicht</strong> — metrisch und in US-Einheiten.</p>
  </div>

  <div class="callout">
    <p class="callout-label">Beispiel</p>
    <p>185 cm = 6'1" · 80 kg = 176 lbs. Rechne deine Werte einmal um und schreib beide hin.</p>
  </div>

  <div class="foot">
    <span class="eyebrow">BetOnU · 02 Profil &amp; Video</span>
    <span class="eyebrow">Seite 1</span>
  </div>
</section>

<!-- Continue with .page sections for sub-blocks B/C/D and Section 2 (video).
     Start a NEW <section class="page"> whenever content would exceed one A4 sheet,
     and give each its own .foot with an incremented "Seite N". -->

</body>
</html>
```

- [ ] **Step 2: Fill sub-blocks B, C, D and Section 2 (Highlight-Video) from the source**

Transcribe and expand `02_profile_and_video_checklists.md`:
- B · Sportliche Informationen (Position, starker Fuß, Verein/Liga, bisherige Vereine, Erfolge)
- C · Akademische Informationen (Graduation Year, GPA-Äquivalent, Sprachtest-Status, SAT/ACT, Major)
- D · Medien & Links (Highlight-Video-Link, Full-Match-Link, Transfermarkt, CV-PDF)
- Section 2 · Highlight-Video-Checkliste: length, first 30 seconds, jersey visibility, no music-hype, quality, intro card. Use a `.callout` for the "No-Hype"-Regel.

Use only `.check-item`, `.callout`, `.sublabel`, `.prose` from the contract. Add `.page` breaks + footers as needed.

- [ ] **Step 3: Open in browser and verify visually**

Run: `open systems/pdf_playbooks/02_profil-video.html`
Expected: cream pages on a neutral backdrop; giant Playfair "02" on the cover; gold rule; checklist boxes are crisp navy squares; gold callout renders. Fonts are Playfair/Inter/Sora (not fallback serif/sans).

- [ ] **Step 4: Verify print output**

In the browser: Cmd+P. Confirm: page size A4, cream background prints (enable "Hintergrundgrafiken"/"Background graphics" if off), no checklist row or callout split across a page break, cover is its own page. Save as PDF to confirm.

- [ ] **Step 5: Commit**

```bash
git add systems/pdf_playbooks/02_profil-video.html
git commit -m "feat: playbook 02 — Profil & Highlight-Video"
```

---

### Task 3: Playbook 01 — Onboarding & Ablaufplan

**Files:**
- Create: `systems/pdf_playbooks/01_onboarding.html`
- Read for content: `systems/recruiting_materials/01_onboarding_and_execution_plan.md`

**Cover values:** numeral `01` · title `Onboarding &amp;<br>Ablaufplan` · phase `Phase 1` · footer label `BetOnU · 01 Onboarding` · standfirst: one sentence about starting structured in the first 7 days.

**Sections:**
1. Onboarding-Checkliste (Die ersten 7 Tage) — `.check-item` rows.
2. Wöchentlicher Ablaufplan (Outreach-Routine) — use a `.data-table` with columns "Tag" / "Fokus" / "Aufgabe", or `.sublabel` per weekday with `.check-item` tasks.
3. Kriterien für den Phasen-Abschluss (Phase 1–5) — `.sublabel` per phase + `.check-item` exit criteria.

- [ ] **Step 1: Copy the Task 2 skeleton into `01_onboarding.html`**

Reuse the exact `<!DOCTYPE>`…`</html>` structure from Task 2 Step 1. Change `<title>`, the cover block (`01`, `Onboarding &amp;<br>Ablaufplan`, `Phase 1`, the standfirst), and the footer label to `BetOnU · 01 Onboarding`.

- [ ] **Step 2: Build the three sections from the source**

Transcribe and expand `01_onboarding_and_execution_plan.md` into numbered `.section-head` sections using the class contract. Add `.page` breaks + incremented footers as content grows.

- [ ] **Step 3: Open and verify**

Run: `open systems/pdf_playbooks/01_onboarding.html`
Expected: cover numeral "01", title and footer correct, weekly plan table renders with the navy underline header.

- [ ] **Step 4: Verify print** — Cmd+P, A4, backgrounds on, no split rows, cover on its own page.

- [ ] **Step 5: Commit**

```bash
git add systems/pdf_playbooks/01_onboarding.html
git commit -m "feat: playbook 01 — Onboarding & Ablaufplan"
```

---

### Task 4: Playbook 03 — Coach-Research & Program-Fit

**Files:**
- Create: `systems/pdf_playbooks/03_coach-research.html`
- Read for content: `systems/recruiting_materials/03_coach_research_and_program_fit.md`

**Cover values:** numeral `03` · title `Coach-Research &amp;<br>Program-Fit` · phase `Phase 2` · footer label `BetOnU · 03 Coach-Research` · standfirst: one sentence about targeting the right programs instead of mass-emailing.

**Sections:**
1. Der 5-Schritte-Recherche-Workflow — numbered as `.sublabel` "Schritt 1…5" + `.prose`/`.check-item`.
2. Programm-Fit-Checkliste (4 Dimensionen) — `.sublabel` per dimension + `.check-item`.
3. Selbsteinschätzungs-Scorecard (Fit-Score) — `.data-table` with columns "Dimension" / "Bewertung (1–5)" / "Notiz", plus a `.callout` explaining how to read the score.

- [ ] **Step 1: Copy the Task 2 skeleton into `03_coach-research.html`** — change `<title>`, cover (`03`, title, `Phase 2`, standfirst), footer label `BetOnU · 03 Coach-Research`.

- [ ] **Step 2: Build the three sections** from `03_coach_research_and_program_fit.md` using the class contract; add `.page` breaks + footers as needed.

- [ ] **Step 3: Open and verify**

Run: `open systems/pdf_playbooks/03_coach-research.html`
Expected: cover "03", scorecard table renders, callout present.

- [ ] **Step 4: Verify print** — Cmd+P, A4, backgrounds on, no split rows.

- [ ] **Step 5: Commit**

```bash
git add systems/pdf_playbooks/03_coach-research.html
git commit -m "feat: playbook 03 — Coach-Research & Program-Fit"
```

---

### Task 5: Playbook 04 — Outreach & Follow-up

**Files:**
- Create: `systems/pdf_playbooks/04_outreach-followup.html`
- Read for content: `systems/recruiting_materials/04_outreach_and_followup_templates.md`

**Cover values:** numeral `04` · title `Outreach &amp;<br>Follow-up` · phase `Phase 3` · footer label `BetOnU · 04 Outreach` · standfirst: one sentence — one email is not recruiting; consistent, personal outreach is.

**Sections:**
1. Goldene Regeln für E-Mail-Outreach — `.check-item` rules.
2. Betreffzeilen, die geöffnet werden — `.prose` + a `.template` block listing example subject lines.
3. E-Mail-Vorlagen — one `.template` block per template (each `.template-label` names the template, `<pre>` holds the copy-paste email).
4. Instagram / Social-DM-Vorlagen — `.template` blocks.
5. Follow-up-Strategie & Vorlagen — `.prose` timeline + `.template` follow-up messages. Add a `.callout` warning against spamming coaches.

- [ ] **Step 1: Copy the Task 2 skeleton into `04_outreach-followup.html`** — change `<title>`, cover (`04`, title, `Phase 3`, standfirst), footer label `BetOnU · 04 Outreach`.

- [ ] **Step 2: Build the five sections** from `04_outreach_and_followup_templates.md`. Put every email/DM into a `.template` block:

```html
<div class="template">
  <p class="template-label">Erste Kontakt-E-Mail</p>
  <pre>Betreff: Internationaler Spieler 2026 — IV/DM, Highlights anbei

Hi Coach [Name],

[zwei, drei Sätze: wer du bist, Position, Liga, Graduation Year]

Highlight-Video: [Link]
Profil/CV: [Link]

Danke für deine Zeit,
[Name]</pre>
</div>
```

Keep copy compliant: "ich würde mich über eine Rückmeldung freuen", never imply a guaranteed reply or placement.

- [ ] **Step 3: Open and verify**

Run: `open systems/pdf_playbooks/04_outreach-followup.html`
Expected: cover "04", template blocks render with bordered white background and preserved line breaks in `<pre>`.

- [ ] **Step 4: Verify print** — Cmd+P, A4, backgrounds on, no template block split across a page break.

- [ ] **Step 5: Commit**

```bash
git add systems/pdf_playbooks/04_outreach-followup.html
git commit -m "feat: playbook 04 — Outreach & Follow-up"
```

---

### Task 6: Playbook 05 — Tracker & Angebots-Bewertung

**Files:**
- Create: `systems/pdf_playbooks/05_tracker-angebote.html`
- Read for content: `systems/recruiting_materials/05_tracker_and_offer_evaluation.md`

**Cover values:** numeral `05` · title `Tracker &amp;<br>Angebots-Bewertung` · phase `Phase 4` · footer label `BetOnU · 05 Tracker` · standfirst: one sentence — track every contact so nothing slips, and judge offers with your head.

**Sections:**
1. Struktur deines Outreach-Trackers — `.data-table` showing the recommended columns (e.g. "Schule" / "Coach" / "Datum Kontakt" / "Status" / "Nächster Schritt") with one example row, plus `.prose` explaining each column.
2. Checkliste zur Angebots-Bewertung — `.sublabel` per dimension (sportlich, akademisch, finanziell, persönlich) + `.check-item`.
3. Leitfaden zur Angebots-Verhandlung (DIY) — `.prose` + `.callout` with the compliance reminder (BetOnU vermittelt nicht, du verhandelst selbst).

- [ ] **Step 1: Copy the Task 2 skeleton into `05_tracker-angebote.html`** — change `<title>`, cover (`05`, title, `Phase 4`, standfirst), footer label `BetOnU · 05 Tracker`.

- [ ] **Step 2: Build the three sections** from `05_tracker_and_offer_evaluation.md` using `.data-table`, `.check-item`, `.callout`.

- [ ] **Step 3: Open and verify**

Run: `open systems/pdf_playbooks/05_tracker-angebote.html`
Expected: cover "05", tracker table renders with navy header underline, evaluation checklist present.

- [ ] **Step 4: Verify print** — Cmd+P, A4, backgrounds on, table not split mid-row.

- [ ] **Step 5: Commit**

```bash
git add systems/pdf_playbooks/05_tracker-angebote.html
git commit -m "feat: playbook 05 — Tracker & Angebots-Bewertung"
```

---

### Task 7: Playbook 06 — Akademik & GPA-Übergang

**Files:**
- Create: `systems/pdf_playbooks/06_akademik-gpa.html`
- Read for content: `systems/recruiting_materials/06_academic_and_gpa_transition_guide.md`

**Cover values:** numeral `06` · title `Akademik &amp;<br>GPA-Übergang` · phase `Übergreifend` · footer label `BetOnU · 06 Akademik` · standfirst: one sentence — your grades and tests decide eligibility just as much as your game.

**Sections:**
1. Deutsches Notensystem vs. US-GPA — `.data-table` (columns "Deutsche Note" / "US-GPA (ca.)" / "Einordnung") + `.callout` noting it's an estimate; official evaluation via WES/InCred.
2. Sprachtests & akademische Tests (TOEFL, Duolingo, SAT) — `.sublabel` per test + `.check-item`/`.prose`.
3. Offizielle Zeugnis-Evaluierung (WES & InCred) — `.prose` steps + `.check-item`.
4. Eligibility Center (sportliche Lizenz) — `.prose` + `.check-item`; `.callout` clarifying BetOnU is not an official body.

- [ ] **Step 1: Copy the Task 2 skeleton into `06_akademik-gpa.html`** — change `<title>`, cover (`06`, title, `Übergreifend`, standfirst), footer label `BetOnU · 06 Akademik`.

- [ ] **Step 2: Build the four sections** from `06_academic_and_gpa_transition_guide.md` using `.data-table`, `.check-item`, `.callout`, `.prose`.

- [ ] **Step 3: Open and verify**

Run: `open systems/pdf_playbooks/06_akademik-gpa.html`
Expected: cover "06" with phase "Übergreifend", GPA conversion table renders, compliance callouts present.

- [ ] **Step 4: Verify print** — Cmd+P, A4, backgrounds on, no split rows.

- [ ] **Step 5: Commit**

```bash
git add systems/pdf_playbooks/06_akademik-gpa.html
git commit -m "feat: playbook 06 — Akademik & GPA-Übergang"
```

---

### Task 8: Cross-playbook consistency pass

**Files:**
- Review (no new files): all 6 `.html` + `playbooks.css`

- [ ] **Step 1: Open all six and compare**

Run: `open systems/pdf_playbooks/*.html`
Check across all: cover numerals 01–06 correct, titles/phases/footers match the table, fonts load everywhere, gold accent identical, no broken `&amp;`/umlauts.

- [ ] **Step 2: Compliance read-through**

Scan every playbook for forbidden claims (Stipendien/Garantien/Vermittlung/Visa/Coach-Antworten). Fix any with the careful-language wording. Confirm tone is "du" throughout.

- [ ] **Step 3: Print-check two extremes** — the longest playbook (likely 04) and the most table-heavy (05 or 06): Cmd+P, confirm clean pagination and footers on every sheet.

- [ ] **Step 4: Fix any inconsistencies found, then commit**

```bash
git add systems/pdf_playbooks/
git commit -m "fix: playbook consistency and compliance pass"
```

---

## Self-Review (completed by plan author)

- **Spec coverage:** All 6 playbooks (spec §3, §7) → Tasks 2–7. Shared CSS (spec §4) → Task 1. Cover/anatomy (spec §5) → Task 2 skeleton + reused. Print behavior (spec §6) → CSS `@page`/`break-*` + per-task print verify. Tone/compliance (spec §2) → conventions block + Task 8 Step 2. `build_…py` untouched (spec §3, §8) → stated, never referenced as editable. Out-of-scope items (spec §8) → no tasks create a viewer, pipeline, or PDF generator. ✔
- **Placeholder scan:** CSS is complete; HTML skeleton is complete and reused by reference (Task 2 is the single source, Tasks 3–7 explicitly "copy the Task 2 skeleton" rather than re-inlining 6× — content steps name the exact source file and components). No "TBD"/"add error handling". ✔
- **Type/name consistency:** Class names match the contract table and the CSS across all tasks (`.check-box`, `.callout-label`, `.template-label`, `.data-table`, `.cover-numeral`). Filenames match the file-structure block and each task header. ✔
