# CLAUDE.md

> Start jeder Aufgabe: `README.md` lesen (Repo-Wahrheit), bei Bedarf `AGENTS.md`.

## Projekt

**BetOnU** — günstiges DIY-Recruiting für internationale Fußballspieler → US-College-Soccer-Stipendium, ohne Agentur. Solo-Founder/Builder.

## Rolle

**Builder & Editor**, kein Strategie-Berater. `betonu-docs/` = Kontext, Output in Arbeitsordner. Änderungen scoped. Dateien prüfen vor Edit. Annahmen kurz nennen.

## Sprache

Du, Deutsch, direkt. Öffentliche Outputs: Deutsch. Code/Variablen/Kommentare: Englisch. Nützlicher Entwurf > komplexes System. Nur fragen wenn fehlender Kontext Ergebnis ändert.

## Tech-Stack

Docs/Content-Workspace + 3 Static-Apps. **Kein Backend, Build-System, Paketmanager, Framework, Tests.** Jede App: `index.html` + `styles.css` + `script.js`, keine externen Libs. Start: `index.html` im Browser öffnen.

- `website/` — Marketing-Site (`lang="de"`). Theming via CSS-Vars in `:root`. **`.bak` = Backup — nie editieren, immer Live-`.html`.**
- `systems/budget_calculator/` — Budgetrechner. Berechnung on-input (kein Button). Ampel: grün ≤ Budget, gelb ≤ ×1.15, rot darüber.
- `systems/30_day_interactive_roadmap/` — Launch-Roadmap. Inhalt in `roadmap`-Array top of `script.js`; Fortschritt: `localStorage` Key `betonu-30-day-roadmap-progress-v1`.

## Ordner

`betonu-docs/` = **Kontext only, kein Output**. Nur relevante Unterordner lesen, nie ganzen Baum, nichts ändern ohne Auftrag.

Unterordner: `11_Decisions` · `07_Strategy` · `03_Product` · `01_Brand` · `06_Marketing` · `02_Content` · `08_Prompts` · `10_Feedback` · `13_User Insights` · `05_Operations` + `09_SOPs` · `04_Platform` · `12_Roadmap` (Zukunft only).

Konflikt-Prio: `AGENTS.md` → `README.md` → `11_Decisions` → `07_Strategy` → `03_Product` → `01_Brand` → `06_Marketing` → `12_Roadmap` → `99_Archive`.

Output-Ordner (vorhandene nutzen):
`content/` · `website/` · `platform/` · `systems/` · `experiments/` · `prompts/` · `assets/` · `analysis/` · `output/`

## Regeln (hart)

- **Git:** `feat:` / `fix:` / `docs:` / `chore:`. Commit/Push nur auf Anweisung.
- **Kein Überschreiben ohne Prüfung.** `betonu-docs/` + `.bak` nicht anfassen.
- **Keine falschen Claims:** Nie Stipendien/Angebote/Zulassungen/Visa/Coach-Antworten/Vermittlung versprechen. Kein Agentur-Framing. Unbelegte Aussagen weglassen oder als Entwurfsannahme markieren.
- **Vorsichtige Sprache:** "hilft kontaktieren" nicht "vermittelt"; "unterstützt Suche" nicht "stellt Stipendien"; "verbessert Readiness" nicht "garantiert Angebote".
- **`12_Roadmap` ≠ aktuelle Funktion.**
- **Unsicher → fragen.** Kein neuer Ordner wenn vorhandener passt.
