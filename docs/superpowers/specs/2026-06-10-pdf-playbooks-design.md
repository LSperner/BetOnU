# PDF-Playbooks — Design Spec

> Status: Draft for review · Datum: 2026-06-10 · Owner: Solo-Founder

## 1. Ziel

Eine Serie von **6 druckfertigen PDF-Playbooks**, die ein internationaler Fußballspieler durcharbeitet, um seinen US-College-Recruiting-Prozess strukturiert zu durchlaufen. Jedes Playbook ist eine eigenständige `.html`-Datei, die im Browser per „Drucken → Als PDF sichern" zu einem A4-PDF wird. Eine gemeinsame `playbooks.css` trägt das gesamte Print-Styling.

Kein Backend, kein Build-System, keine externen Libraries außer Google Fonts (konsistent mit dem bestehenden `website/`-Pattern).

## 2. Inhaltsquelle & kreative Freiheit

Basis-Inhalt liegt vor in `systems/recruiting_materials/` (6 deutsche Markdown-Dateien). Diese sind die inhaltliche Grundlage, aber **nicht bindend wortwörtlich**: Inhalt darf fürs Print-Format umgeschrieben, gestrafft, erweitert oder mit eigenen, sinnvollen Ergänzungen versehen werden. Ziel ist ein vollständiges, eher ausführliches Playbook pro Thema — Länge ist erlaubt, solange jede Seite scanbar bleibt.

### Ton (aus `01_Brand/03_Tone_and_Messaging.md`)
- Anrede: **„du"**, direkt, Deutsch.
- Formel: **Dream → Reality → Execution** (Traum anerkennen, Realität erklären, nächster konkreter Schritt).
- Kurze Sätze, klare Absätze, konkrete Beispiele, aktive Sprache.
- Verkaufe Kontrolle/Struktur/Ausführung — **keine** Abkürzungen oder Garantien.

### Compliance-Grenzen (aus `CLAUDE.md`, hart)
- Nie Stipendien, Angebote, Zulassungen, Visa, Coach-Antworten oder Vermittlung versprechen.
- Kein Agentur-Framing. „hilft kontaktieren" statt „vermittelt"; „verbessert Readiness" statt „garantiert Angebote".
- BetOnU ist keine Schule und keine offizielle Stipendien-Organisation.

## 3. Datei- & Ordnerstruktur

```text
systems/pdf_playbooks/
├─ playbooks.css                      ← gemeinsames Print-Stylesheet (das System)
├─ 01_onboarding.html
├─ 02_profil-video.html
├─ 03_coach-research.html
├─ 04_outreach-followup.html
├─ 05_tracker-angebote.html
├─ 06_akademik-gpa.html
└─ build_betonu_starter_playbook.py   ← bestehende Python/PyMuPDF-Datei, UNVERÄNDERT
```

Die bestehende `build_betonu_starter_playbook.py` (alter programmatischer PDF-Ansatz) wird **nicht angefasst**. Das neue HTML-System löst sie faktisch ab; ob sie später entfernt wird, ist eine separate Entscheidung.

Workflow pro Datei: Datei im Browser öffnen → Cmd+P → „Als PDF sichern" → A4.

## 4. Visuelles System

Palette und Typografie sind durch die bestehende Marke (`website/styles.css` + `01_Brand/04_Visual_Direction.md`) **gesperrt** — Marken-Konsistenz mit der Live-Site gewinnt. Die einzige bewusste gestalterische Pointe ist die nummerierte Serie (siehe „Signatur").

### Tokens (1:1 aus der Marke)
| Rolle | Wert |
|-------|------|
| Paper / Hintergrund | `#F6F3EF` (warm white) |
| Surface | `#FFFFFF` |
| Ink / Navy | `#0B1220` |
| Akzent Gold | `#C79D3E` |
| Muted | `#6B7280` |
| Border | rgba(11,18,32,0.15) (Hairline) |
| Display-Schrift | Playfair Display |
| Body-Schrift | Inter |
| Label/Data-Schrift | Sora |

Google-Fonts-Import identisch zur Website (eine `@import`-Zeile in `playbooks.css`).

### Signatur — „ausgegebenes Playbook in einer Serie"
Jedes Playbook liest sich wie ein team-ausgegebenes Trainingsdokument. Der eine bewusste Move: eine **übergroße Playfair-Ziffer** (`01`–`06`) als Cover-Hero. Sie ist keine Deko — sie kodiert den realen Platz des Playbooks in der 6-teiligen, sequenziellen Recruiting-Serie. Alles drumherum bleibt ruhig und diszipliniert.

Das wiederkehrende Strukturelement ist die **Print-Checkliste** — weil der Quellinhalt buchstäblich aus Checklisten besteht. Echte mit Stift abhakbare Kästchen (1,5px Navy-Outline; Gold-Fill = erledigt). Im ausgelieferten PDF sind alle Kästchen **leer**; der Spieler hakt selbst ab.

## 5. Seiten-Anatomie

### Cover (Seite 1 jedes Playbooks)
- Eyebrow oben links: `BETONU · RECRUITING PLAYBOOK` (Sora, uppercase, getrackt) + Gold-Punkt oben rechts.
- Hero: übergroße Playfair-Ziffer (`02`), darunter 48px Gold-Strich.
- Titel in Playfair (z. B. „Profil & Highlight-Video"), darunter Inter-Standfirst (1 Satz, Dream→Execution).
- Footer: `Phase X` links, `Version 1.0` rechts (Gold), Hairline darüber.
- **Kein** „Ausgestellt für / Name"-Feld (bewusst entfernt).

### Inhaltsseiten
- Einspaltig, großzügige Ränder.
- Section-Header nummeriert passend zur Quellstruktur (Playfair-Ziffer in Gold + Playfair-Titel).
- Sub-Label in Sora (uppercase, getrackt) für Unterblöcke (z. B. „A · Persönliche Informationen").
- **Checklisten** als Arbeitselement: abhakbares Kästchen + Inter-Text, Schlüsselbegriff in Semibold.
- **Callout-Box** (Gold-Linksleiste, getöntes Gold-bg `rgba(199,157,62,0.08)`) für Beispiele, Warnungen, „No-Hype"-Hinweise.
- **Vorlagen-Block** (für Playbook 04/05): monospace-naher, eingerahmter Block für E-Mail-/DM-Templates, klar als kopierbarer Text erkennbar.
- Running Footer: `BetOnU · 0X Titel · Seite N`.

## 6. Print-Verhalten (technisch)

In `playbooks.css`:
- `@page { size: A4; margin: 18mm 16mm; }`
- `print-color-adjust: exact;` + `-webkit-print-color-adjust: exact;` damit Paper-bg, Gold und getönte Boxen drucken.
- `break-inside: avoid;` auf Checklisten-Items, Callouts, Vorlagen-Blöcken und Section-Headern, damit nichts über Seitenumbrüche zerreißt.
- Cover: `break-after: page;`.
- Bildschirm-Vorschau: Seiten als zentrierte „Blätter" auf neutralem Hintergrund, damit Open-im-Browser ohne Drucken sinnvoll aussieht.
- Keine Animationen (Print); `prefers-reduced-motion` respektiert (für Bildschirm-Vorschau ohnehin keine Motion nötig).
- Mobile/Bildschirm: Inhalt bleibt lesbar bei schmaler Breite (Single-Column skaliert).

## 7. Playbook-Inhalts-Outlines

Jedes Playbook = Cover + nummerierte Sektionen. Outlines folgen den Quelldateien, dürfen aber erweitert werden.

**01 · Onboarding & Ablaufplan** (Phase 1) — Quelle `01_onboarding…`
1. Onboarding-Checkliste (Die ersten 7 Tage)
2. Wöchentlicher Ablaufplan (Outreach-Routine)
3. Kriterien für den Phasen-Abschluss (Phase 1–5)

**02 · Profil & Highlight-Video** (Phase 1) — Quelle `02_profile_and_video…`
1. Spielerprofil-Checkliste (sportlicher & akademischer CV): Blöcke A Persönliches · B Sportliches · C Akademisches · D Medien & Links
2. Highlight-Video-Checkliste (der „No-Hype"-Leitfaden)

**03 · Coach-Research & Program-Fit** (Phase 2) — Quelle `03_coach_research…`
1. Der 5-Schritte-Recherche-Workflow
2. Programm-Fit-Checkliste (4 Dimensionen)
3. Selbsteinschätzungs-Scorecard (Fit-Score)

**04 · Outreach & Follow-up** (Phase 3) — Quelle `04_outreach_and_followup…`
1. Goldene Regeln für E-Mail-Outreach
2. Betreffzeilen, die geöffnet werden
3. E-Mail-Vorlagen (Template-Blöcke)
4. Instagram / Social-DM-Vorlagen
5. Follow-up-Strategie & Vorlagen

**05 · Tracker & Angebots-Bewertung** (Phase 4) — Quelle `05_tracker_and_offer…`
1. Struktur deines Outreach-Trackers
2. Checkliste zur Angebots-Bewertung
3. Leitfaden zur Angebots-Verhandlung (DIY)

**06 · Akademik & GPA-Übergang** (übergreifend) — Quelle `06_academic_and_gpa…`
1. Deutsches Notensystem vs. US-GPA
2. Sprachtests & akademische Tests (TOEFL, Duolingo, SAT)
3. Offizielle Zeugnis-Evaluierung (WES & InCred)
4. Eligibility Center (sportliche Lizenz)

Phasen-Zuordnung (01/02 = Phase 1, 03 = Phase 2, 04 = Phase 3, 05 = Phase 4, 06 = übergreifend) ist eine Design-Annahme aus der Quellstruktur und kann beim Bauen angepasst werden.

## 8. Out of Scope

- Keine automatische Markdown→HTML-Konvertierungs-Pipeline; Inhalt wird direkt ins HTML gebaut.
- Kein interaktiver Viewer / kein localStorage-Fortschritt (das ist die Roadmap-App, nicht dieses System).
- Keine echte PDF-Generierung im Code — Auslieferung erfolgt über Browser-Print.
- `build_betonu_starter_playbook.py` wird nicht migriert oder gelöscht.
- Keine neuen Inhalte zu Themen außerhalb der 6 Quelldateien.

## 9. Erfolgskriterien

- 6 HTML-Dateien + 1 `playbooks.css` in `systems/pdf_playbooks/`.
- Jede Datei druckt sauber als A4-PDF: Cover-Ziffer korrekt, kein zerrissener Checklisten-Block, Gold/Paper drucken durch.
- Ton entspricht dem Brand-Guide; keine verbotenen Claims (Stipendien/Garantien/Vermittlung).
- Visuell konsistent mit `website/styles.css` (gleiche Tokens & Fonts).
- Inhalt deckt die Outline-Sektionen je Playbook vollständig ab.
