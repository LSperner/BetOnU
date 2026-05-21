# BetOnU – Premium Sports-Tech Visual Design Specifications

## 1. Markenidentität & Core DIY-Regeln (AGENTS.md)
Dieses visuelle System modernisiert den BetOnU-Auftritt zu einer hochprofessionellen, dynamischen und sportlich-ästhetischen Plattform („Sports-Tech Style“). Jede visuelle Komponente wurde so konzipiert, dass sie die Kernprinzipien von BetOnU stützt:
* **DIY-Fokus**: BetOnU bietet Struktur, Feedback und Tools. Die Verantwortung für Outreach, Videoerstellung und Kommunikation liegt vollkommen beim Spieler.
* **Keine Agentur-Visuals**: Das Design wirkt seriös, transparent und bildend – niemals wie eine Vermittlungsagentur mit geheimen Kontakten.
* **Keine Versprechen**: Visuelle Elemente (wie Checklisten oder der Chance-Rechner) dienen der Bereitschaftsanalyse und Selbsteinschätzung, nicht der Garantie von Angeboten oder Visaplatzierungen.

---

## 2. Globales CSS Design Token System (`:root` in `styles.css`)

Die Farbpalette bewahrt standardmäßig ein **helles, sauberes und luftiges Theme** (Warm White & Reinweiß) und setzt die dunkelblaue Premium-Farbe (Navy 950) gezielt als Kontrast und Detailfarbe ein (Text, Überschriften, Header-Wrapper, Footer-Hintergründe, dunkle Hero-Bereiche und aktive Timeline-Segmente).

```css
:root {
  /* Core Colors */
  --bg: #F6F3EF;          /* Warm White: Haupt-Hintergrund für die Seiten */
  --surface: #FFFFFF;     /* Pure White: Karten- und Inhaltsboxen-Hintergrund */
  --navy-950: #0B1220;    /* Premium Deep Navy: Kontrastfarbe (Text, Header, Footer, Hero-Akzente) */
  --gold-650: #C79D3E;    /* Accent Gold: Highlight-Elemente, Icons, Badges, Aktiv-Zustände */
  
  /* Neutral Palette */
  --ink: #111111;         /* Primary Body Text */
  --muted: #6B7280;       /* Muted text & secondary lines */
  --border: #E3E5E8;      /* Thin cards & layout separator borders */
  
  /* Status Colors & Translucent Tints */
  --success: #16A34A;
  --success-bg: rgba(22, 163, 74, 0.08); /* Erledigt / Aktiv-Chip */
  --warning: #F59E0B;
  --warning-bg: rgba(245, 158, 11, 0.08); /* In Arbeit-Chip */
  --error: #B91C1C;
  --error-bg: rgba(185, 28, 28, 0.08); /* Überfällig-Chip */
  --info: #2563EB;
  --info-bg: rgba(37, 99, 235, 0.08); /* Geplant-Chip */

  /* Border Radii */
  --radius-lg: 12px;      /* Main Component Cards */
  --radius-md: 8px;       /* Smaller Widgets & Forms */
  --radius-sm: 4px;       /* Minor badges & tags */

  /* Shadows (Sports-Tech Subtle & Deep Depth) */
  --shadow-sm: 0 2px 8px rgba(11, 18, 32, 0.04);
  --shadow-md: 0 8px 24px rgba(11, 18, 32, 0.06);
  --shadow-lg: 0 16px 48px rgba(11, 18, 32, 0.10);

  /* Animations & Transitions */
  --ease: 200ms cubic-bezier(0.16, 1, 0.3, 1);
  --ease-slow: 400ms cubic-bezier(0.16, 1, 0.3, 1);
}
```

### Typografie & Schriftbild
* **Überschriften (H1–H6)**: Font-Family `'Sora', sans-serif`, Schriftschnitt `ExtraBold` (800) oder `SemiBold` (600), Zeichenabstand (`letter-spacing`) strikt auf **`-1%`** bzw. **`-0.02em`** für eine kompakte, sportliche Anmutung.
* **Fließtext (Body)**: Font-Family `'Inter', sans-serif`, Schriftschnitt `Regular` (400) oder `Medium` (500), Zeilenabstand (`line-height`) strikt auf **`150%`** bzw. `1.5` für optimale Lesbarkeit auf allen Bildschirmen.

---

## 3. Button Design & Hover-Kinetik

Um die Benutzerführung dynamisch zu gestalten, bleiben alle Buttons **pillenförmig (999px border-radius)**, werden jedoch farblich auf das neue Premium Navy/Gold-System abgestimmt und erhalten fließende Hover-Effekte.

```css
/* Button Base Rules */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 28px;
  border-radius: 999px;
  font-family: 'Sora', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  border: 2px solid transparent;
  transition: transform var(--ease), background var(--ease), border-color var(--ease), color var(--ease), box-shadow var(--ease);
}

/* Primary Button: Navy Solid with Arrow */
.btn-primary {
  background: var(--navy-950);
  color: var(--surface);
  box-shadow: 0 4px 14px rgba(11, 18, 32, 0.15);
}

.btn-primary::after {
  content: "→";
  margin-left: 8px;
  font-family: system-ui, -apple-system, sans-serif;
  transition: transform var(--ease);
}

.btn-primary:hover {
  transform: translateY(-2px);
  background: #151F33; /* Slightly lighter Navy */
  box-shadow: 0 8px 20px rgba(11, 18, 32, 0.25);
}

.btn-primary:hover::after {
  transform: translateX(4px);
}

/* Secondary Button: Gold Solid with Navy Text */
.btn-secondary {
  background: var(--gold-650);
  color: var(--navy-950);
  box-shadow: 0 4px 14px rgba(199, 157, 62, 0.15);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  background: #D9B14E; /* Slightly lighter Gold */
  box-shadow: 0 8px 20px rgba(199, 157, 62, 0.25);
}

/* Outline Button: Responsive Border */
.btn-outline {
  background: transparent;
  border-color: var(--border);
  color: var(--navy-950);
}

.btn-outline:hover {
  transform: translateY(-2px);
  border-color: var(--navy-950);
  background: rgba(11, 18, 32, 0.02);
}

/* Status Badges & Chips */
.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  font-weight: 600;
}

.status-chip.success { background: var(--success-bg); color: var(--success); }
.status-chip.warning { background: var(--warning-bg); color: var(--warning); }
.status-chip.error { background: var(--error-bg); color: var(--error); }
.status-chip.info { background: var(--info-bg); color: var(--info); }
```

---

## 4. Inline SVG Logo System (Slide 5 Detail)

Ersetze alle textbasierten Logo-Platzhalter in Navigation und Footer durch diese optimierte, skalierbare Vektorgrafik. Sie verbindet die elegante Navy-Wortmarke „BetOn“ mit dem dynamischen Gold Arrow-U Mark auf der rechten Seite sowie dem präzisen All-Caps Tagline-Schriftzug.

```xml
<svg viewBox="0 0 200 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-logo" aria-label="BetOnU Logo">
  <!-- Navy "BetOn" Wortmarke (Sora-Style) -->
  <text x="4" y="36" font-family="'Sora', 'Inter', sans-serif" font-weight="800" font-size="38" fill="#0B1220" letter-spacing="-1.5px">BetOn</text>
  
  <!-- Gold Arrow-U Mark (Symbolisiert Aufstieg und die Marke "U") -->
  <g transform="translate(138, 6)">
    <!-- Die stilisierte U-Schleife -->
    <path d="M6 6V22C6 27.5 10.5 32 16 32C21.5 32 26 27.5 26 22V16" stroke="#C79D3E" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Der diagonale Aufwärtspfeil -->
    <path d="M14 24L31 7" stroke="#C79D3E" stroke-width="4.2" stroke-linecap="round" />
    <!-- Die Pfeilspitze -->
    <path d="M21 7H31V17" stroke="#C79D3E" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  
  <!-- Offizielle Tagline -->
  <text x="4" y="54" font-family="'Inter', sans-serif" font-weight="700" font-size="9" fill="#0B1220" letter-spacing="1px">TAKE CONTROL OF YOUR RECRUITING.</text>
</svg>
```

---

## 5. Brand SVG Iconography System (Image 4)

Jedes dieser 11 Icons wurde exakt nach den Vorgaben der Brand-Präsentation handgezeichnet. Sie nutzen eine konsistente **Linienstärke von 2px** (`stroke-width="2"`) mit abgerundeten Ecken/Enden (`stroke-linecap="round" stroke-linejoin="round"`) und setzen strahlende **Gold-Akzente (`#C79D3E`)** für aktive Details, Datenpunkte oder Check-Indikatoren.

### 1. Highlight Video
*Widescreen-Monitor mit Gold-Play-Button und Scrubber-Fortschrittsleiste.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <rect x="3" y="6" width="26" height="20" rx="3" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <polygon points="13,11 21,16 13,21" fill="#C79D3E" stroke="#C79D3E" stroke-width="2" stroke-linejoin="round" />
  <line x1="6" y1="22" x2="26" y2="22" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.25" />
  <line x1="6" y1="22" x2="14" y2="22" stroke="#C79D3E" stroke-width="2" stroke-linecap="round" />
  <circle cx="14" cy="22" r="3" fill="#C79D3E" />
</svg>
```

### 2. Coach Laptop (Evaluation)
*Offener Laptop, User-Profil auf dem Bildschirm und ein goldenes kreisrundes Check-Badge oben rechts.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <rect x="5" y="6" width="22" height="14" rx="2" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <circle cx="16" cy="12" r="2.5" stroke="currentColor" stroke-width="2" />
  <path d="M11 17C11 15 13 14.5 16 14.5C19 14.5 21 15 21 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <path d="M2 20H30L27 23H5L2 20Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <circle cx="25" cy="8" r="5" fill="#C79D3E" stroke="#C79D3E" stroke-width="1" />
  <path d="M23 8L24.5 9.5L27 7" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
</svg>
```

### 3. Cold Outreach Sent (Airplane)
*Dynamisches Papierflugzeug mit goldenen Action- und Bewegungsstreifen im Heck.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <path d="M28 4L4 14.5L13 18.5L22 9.5L13.5 19.5L17.5 28L28 4Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
  <line x1="6" y1="22.5" x2="10.5" y2="18" stroke="#C79D3E" stroke-width="2.5" stroke-linecap="round" />
  <line x1="9" y1="25.5" x2="13.5" y2="21" stroke="#C79D3E" stroke-width="2.5" stroke-linecap="round" />
</svg>
```

### 4. Follow-Up Loop
*Zentrierter Briefumschlag, umschlossen von zwei kreisförmig angeordneten, goldenen Rotationspfeilen.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <rect x="9" y="11" width="14" height="10" rx="1.5" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <path d="M9 12L16 16L23 12" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <path d="M7 15C7 10 11 6 16 6C20.5 6 24.3 9 25.5 13" stroke="#C79D3E" stroke-width="2" stroke-linecap="round" />
  <path d="M21.5 13H25.5V9" stroke="#C79D3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M25 17C25 22 21 26 16 26C11.5 26 7.7 23 6.5 19" stroke="#C79D3E" stroke-width="2" stroke-linecap="round" />
  <path d="M10.5 19H6.5V23" stroke="#C79D3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>
```

### 5. Exposure Tracker
*Auge-Symbol für Visibilität, ansteigendes Balkendiagramm und überlagertes goldenes Liniendiagramm mit markanten Messpunkten.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <path d="M4 10C4 10 7 6 11 6C15 6 18 10 18 10C18 10 15 14 11 14C7 14 4 10 4 10Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <circle cx="11" cy="10" r="2" stroke="currentColor" stroke-width="2" />
  <rect x="7" y="22" width="3" height="4" rx="0.5" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <rect x="13" y="19" width="3" height="7" rx="0.5" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <rect x="19" y="16" width="3" height="10" rx="0.5" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <rect x="25" y="12" width="3" height="14" rx="0.5" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <path d="M10 20L15 16L21 12L27 8" stroke="#C79D3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="10" cy="20" r="2.5" fill="#C79D3E" stroke="#C79D3E" stroke-width="1" />
  <circle cx="15" cy="16" r="2.5" fill="#C79D3E" stroke="#C79D3E" stroke-width="1" />
  <circle cx="21" cy="12" r="2.5" fill="#C79D3E" stroke="#C79D3E" stroke-width="1" />
  <circle cx="27" cy="8" r="2.5" fill="#C79D3E" stroke="#C79D3E" stroke-width="1" />
</svg>
```

### 6. Offer Letter
*Dokumenten-Outline mit Eselsohr-Falzung, goldenem Auszeichnungsstern, Textzeilen und kreisrundem Bestätigungs-Badge.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <path d="M6 3H19L26 10V25C26 26.1 25.1 27 24 27 H8 C6.9 27 6 26.1 6 25 V3 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <path d="M19 3V10H26" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <path d="M12 7L13.2 9.5L16 9.8L13.9 11.7L14.5 14.5L12 13L9.5 14.5L10.1 11.7L8 9.8L10.8 9.5Z" fill="#C79D3E" stroke="#C79D3E" stroke-width="0.5" stroke-linejoin="round" />
  <line x1="10" y1="17" x2="22" y2="17" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <line x1="10" y1="21" x2="17" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <circle cx="24" cy="23" r="5.5" fill="#C79D3E" stroke="#C79D3E" stroke-width="1" />
  <path d="M22 23L23.5 24.5L26 22" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
</svg>
```

### 7. Offer Comparison (Scale)
*Ausbalancierte Waagschale mit zwei kleinen Dokumenten (inklusive goldener Akzente) und einem edlen, goldenen Bogenstandfuß.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <line x1="16" y1="8" x2="16" y2="25" stroke="currentColor" stroke-width="2" />
  <circle cx="16" cy="6" r="2" stroke="currentColor" stroke-width="2" />
  <path d="M11 25C11 22 21 22 21 25" stroke="#C79D3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <line x1="6" y1="9" x2="26" y2="9" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <path d="M6 9L2 18H10L6 9" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
  <path d="M26 9L22 18H30L26 9" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
  <rect x="4" y="13" width="4" height="6" rx="0.5" stroke="currentColor" stroke-width="1.5" fill="#FFFFFF" stroke-linejoin="round" />
  <line x1="5.5" y1="15" x2="6.5" y2="15" stroke="#C79D3E" stroke-width="1" stroke-linecap="round" />
  <line x1="5.5" y1="17" x2="6.5" y2="17" stroke="#C79D3E" stroke-width="1" stroke-linecap="round" />
  <rect x="24" y="13" width="4" height="6" rx="0.5" stroke="currentColor" stroke-width="1.5" fill="#FFFFFF" stroke-linejoin="round" />
  <line x1="25.5" y1="15" x2="26.5" y2="15" stroke="#C79D3E" stroke-width="1" stroke-linecap="round" />
  <line x1="25.5" y1="17" x2="26.5" y2="17" stroke="#C79D3E" stroke-width="1" stroke-linecap="round" />
</svg>
```

### 8. Fit Matching (Puzzle)
*Präzises Puzzle-Puzzleteil auf der linken Seite, das bündig mit der goldenen Schulter-Kopf-Silhouette auf der rechten Seite verzahnt ist.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <path d="M7 11H11A2.5 2.5 0 0 0 13.5 8.5A2.5 2.5 0 0 0 16 11H20V15A2.5 2.5 0 0 1 22.5 17.5A2.5 2.5 0 0 1 20 20V25H16A2.5 2.5 0 0 1 13.5 27.5A2.5 2.5 0 0 1 11 25H7V20A2.5 2.5 0 0 0 4.5 17.5A2.5 2.5 0 0 0 7 15V11Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <circle cx="24" cy="13" r="3.5" stroke="#C79D3E" stroke-width="2" fill="#FFFFFF" />
  <path d="M19 23C19 19 29 19 29 23" stroke="#C79D3E" stroke-width="2" stroke-linecap="round" />
</svg>
```

### 9. Player Profile Card
*Akkreditierungskarte mit Profilbild, beschreibenden Linien und einem goldglänzenden Fußball-Badge.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <rect x="4" y="7" width="24" height="18" rx="2" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <circle cx="10" cy="13" r="2.5" stroke="currentColor" stroke-width="2" />
  <path d="M6 19C6 16.5 14 16.5 14 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <line x1="17" y1="11" x2="24" y2="11" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <line x1="17" y1="15" x2="22" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <circle cx="23" cy="20" r="5.5" fill="#C79D3E" stroke="#C79D3E" stroke-width="1" />
  <path d="M21 18L22.5 19.5M25 18L23.5 19.5M23 20V25.5M21.5 22H24.5" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" />
</svg>
```

### 10. Timeline Calendar (Deadline)
*Organizer-Kalenderblatt mit Ringbindung, goldenen Grid-Häkchen und einem kreisrunden Check-Badge unten rechts.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <rect x="6" y="6" width="20" height="20" rx="3" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <line x1="6" y1="12" x2="26" y2="12" stroke="currentColor" stroke-width="2" />
  <path d="M10 3V7" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <path d="M22 3V7" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  <path d="M9 16L10.5 17.5L13.5 14.5" stroke="#C79D3E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M16 16L17.5 17.5L20.5 14.5" stroke="#C79D3E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M9 22L10.5 23.5L13.5 20.5" stroke="#C79D3E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="24" cy="22" r="5.5" fill="#C79D3E" stroke="#C79D3E" stroke-width="1" />
  <path d="M22 22L23.5 23.5L26 21" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
</svg>
```

### 11. American Flag (Sports Style)
*Stilisierte Sport-US-Flagge mit solidem Canton, 12 Mini-Sternenpunkten und edlen, abwechselnden Gold- und Navy-Streifen.*
```xml
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="betonu-icon">
  <rect x="3" y="6" width="26" height="20" rx="2" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <rect x="4" y="7" width="11" height="9" fill="currentColor" />
  <circle cx="6" cy="9.5" r="0.8" fill="#FFFFFF" />
  <circle cx="8.5" cy="9.5" r="0.8" fill="#FFFFFF" />
  <circle cx="11" cy="9.5" r="0.8" fill="#FFFFFF" />
  <circle cx="13.5" cy="9.5" r="0.8" fill="#FFFFFF" />
  <circle cx="6" cy="11.5" r="0.8" fill="#FFFFFF" />
  <circle cx="8.5" cy="11.5" r="0.8" fill="#FFFFFF" />
  <circle cx="11" cy="11.5" r="0.8" fill="#FFFFFF" />
  <circle cx="13.5" cy="11.5" r="0.8" fill="#FFFFFF" />
  <circle cx="6" cy="13.5" r="0.8" fill="#FFFFFF" />
  <circle cx="8.5" cy="13.5" r="0.8" fill="#FFFFFF" />
  <circle cx="11" cy="13.5" r="0.8" fill="#FFFFFF" />
  <circle cx="13.5" cy="13.5" r="0.8" fill="#FFFFFF" />
  <line x1="15" y1="8" x2="28" y2="8" stroke="#C79D3E" stroke-width="2" />
  <line x1="15" y1="11" x2="28" y2="11" stroke="currentColor" stroke-width="2" opacity="0.1" />
  <line x1="15" y1="14" x2="28" y2="14" stroke="#C79D3E" stroke-width="2" />
  <line x1="4" y1="18" x2="28" y2="18" stroke="currentColor" stroke-width="2" opacity="0.1" />
  <line x1="4" y1="21" x2="28" y2="21" stroke="#C79D3E" stroke-width="2" />
  <line x1="4" y1="24" x2="28" y2="24" stroke="currentColor" stroke-width="2" opacity="0.1" />
</svg>
```

---

## 6. Komponenten-Modernisierung & Grid-Layouts

### A. Zwei-Optionen Preis-Grid (Standard vs. Premium)
Die Pricing-Blöcke (auf `index.html` und `produkt.html`) behalten ihre reichen, strukturierten Inhaltslisten und erhalten dünne Kartenränder (`#E3E5E8`), Goldbadges und moderne Statusanzeigen. 

* **Standard Plan**: **€199 Einmalzahlung** (Einmalzahlung statt monatlicher Raten – für volle Transparenz).
* **Premium Plan**: **€799 Einmalzahlung** (Akzentuiert mit dickeren Navy/Gold-Bordüren, Gold-Abzeichen „Bester Value“ und glänzendem CTA).

```html
<div class="pricing-grid">
  <!-- Standard Plan Card -->
  <div class="price-card standard">
    <div class="price-header">
      <span class="status-chip info">Geplant</span>
      <h3>Standard Plan</h3>
      <p class="price-subtitle">Perfekt für selbstständige Macher</p>
    </div>
    <div class="price-row">
      <span class="price-currency">€</span>
      <span class="price-num">199</span>
      <span class="price-period">Einmalzahlung</span>
    </div>
    <a href="#checkout" class="btn btn-outline price-btn">Jetzt starten</a>
    <div class="price-features-title">Was enthalten ist:</div>
    <ul class="price-features-list">
      <li class="price-feat-item"><span class="price-feat-dot"></span>Alle 6 Phasen-Anleitungen</li>
      <li class="price-feat-item"><span class="price-feat-dot"></span>Vorlagen & Checklisten</li>
      <li class="price-feat-item"><span class="price-feat-dot"></span>E-Mail & Outreach-Tools</li>
      <li class="price-feat-item inactive"><span class="price-feat-dot"></span>Persönlicher Video-Review</li>
      <li class="price-feat-item inactive"><span class="price-feat-dot"></span>Direct Chat Support (Lucas)</li>
    </ul>
  </div>

  <!-- Premium Plan Card -->
  <div class="price-card premium">
    <div class="premium-badge">Bester Value</div>
    <div class="price-header">
      <span class="status-chip success">Empfohlen</span>
      <h3>Premium Plan</h3>
      <p class="price-subtitle">Mit professionellem Experten-Feedback</p>
    </div>
    <div class="price-row">
      <span class="price-currency">€</span>
      <span class="price-num">799</span>
      <span class="price-period">Einmalzahlung</span>
    </div>
    <a href="#checkout" class="btn btn-primary price-btn">Premium beitreten</a>
    <div class="price-features-title">Alles aus Standard + zusätzlich:</div>
    <ul class="price-features-list">
      <li class="price-feat-item"><span class="price-feat-dot"></span>Alle Features inklusive</li>
      <li class="price-feat-item"><span class="price-feat-dot"></span>Persönliches Highlight-Video Review</li>
      <li class="price-feat-item"><span class="price-feat-dot"></span>Outreach & Profil-Check</li>
      <li class="price-feat-item"><span class="price-feat-dot"></span>Direkter Chat-Support mit Lucas</li>
      <li class="price-feat-item"><span class="price-feat-dot"></span>SLA: Feedback binnen 72 Std (Werktage)</li>
    </ul>
  </div>
</div>
```

```css
/* Pricing Section Layout Styling */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 32px;
  max-width: 960px;
  margin: 0 auto;
}

.price-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 40px;
  position: relative;
  transition: transform var(--ease), border-color var(--ease), box-shadow var(--ease);
}

.price-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--navy-950);
}

.price-card.premium {
  border: 2px solid var(--gold-650);
  box-shadow: var(--shadow-lg);
}

.premium-badge {
  position: absolute;
  top: -12px;
  right: 24px;
  background: var(--gold-650);
  color: var(--navy-950);
  font-family: 'Sora', sans-serif;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 4px 12px;
  border-radius: 999px;
  box-shadow: 0 4px 10px rgba(199, 157, 62, 0.3);
}

.price-row {
  display: flex;
  align-items: baseline;
  margin: 24px 0;
}

.price-currency {
  font-size: 24px;
  font-weight: 700;
  color: var(--navy-950);
}

.price-num {
  font-size: 56px;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--navy-950);
}

.price-period {
  font-size: 13px;
  color: var(--muted);
  font-weight: 600;
  margin-left: 8px;
}
```

### B. FAQ Grid Akkordeon mit Plus/Minus-Kinetik
Die FAQs (auf `faq.html` und `index.html`) nutzen moderne Trennlinien (`var(--border)`) und edle Plus/Minus-Toggles, die sich beim Öffnen sanft drehen.

```html
<div class="faq-accordion-grid">
  <!-- FAQ Item -->
  <div class="faq-item-card">
    <button class="faq-item-trigger" aria-expanded="false">
      <span class="faq-question">Wie lange dauert der gesamte Prozess im Schnitt?</span>
      <span class="faq-toggle-icon"></span>
    </button>
    <div class="faq-item-panel">
      <div class="faq-item-content">
        <p>Der ideale Einstieg liegt etwa 12 bis 18 Monate vor dem geplanten US-Start. Dies lässt ausreichend Zeit für GPA-Konvertierung, Videoerstellung und die gezielte Kontaktaufnahme mit den Trainern.</p>
      </div>
    </div>
  </div>
</div>
```

```css
/* FAQ Accordion Styling */
.faq-accordion-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 800px;
  margin: 0 auto;
}

.faq-item-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: border-color var(--ease), box-shadow var(--ease);
}

.faq-item-card:hover {
  border-color: var(--navy-950);
  box-shadow: var(--shadow-sm);
}

.faq-item-trigger {
  width: 100%;
  background: transparent;
  border: none;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  cursor: pointer;
  text-align: left;
}

.faq-question {
  font-family: 'Sora', sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: var(--navy-950);
}

/* Plus/Minus Vektor-Icon */
.faq-toggle-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--bg);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: transform var(--ease), background var(--ease), border-color var(--ease);
  flex-shrink: 0;
}

.faq-toggle-icon::before,
.faq-toggle-icon::after {
  content: "";
  position: absolute;
  background: var(--navy-950);
  transition: transform var(--ease);
}

/* Horizontaler Balken */
.faq-toggle-icon::before {
  width: 10px;
  height: 2px;
}

/* Vertikaler Balken (für das Plus-Symbol) */
.faq-toggle-icon::after {
  width: 2px;
  height: 10px;
}

/* Aktiv-Zustand (Akkordeon offen) */
.faq-item-trigger.active .faq-toggle-icon {
  transform: rotate(45deg);
  background: var(--gold-650);
  border-color: var(--gold-650);
}

.faq-item-trigger.active .faq-toggle-icon::before,
.faq-item-trigger.active .faq-toggle-icon::after {
  background: var(--navy-950);
}

/* Ausklapp-Panel */
.faq-item-panel {
  max-height: 0;
  overflow: hidden;
  transition: max-height var(--ease) ease-out;
}

.faq-item-content {
  padding: 0 24px 20px;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  line-height: 1.6;
  color: var(--muted);
}
```

### C. Phasen-Timeline mit kreisrunden Step-Badges (Slide 3)
Auf der Seite `wie-es-funktioniert.html` modernisieren wir die Timeline-Schritte hin zu den eleganten, kreisrunden Ziffern-Badges aus Slide 3, kombiniert mit einer klaren Fortschrittsanzeige im Hintergrund.

```html
<div class="timeline-container">
  <div class="timeline-line"></div>
  
  <!-- Step 1 -->
  <div class="timeline-step active">
    <div class="step-badge">1</div>
    <div class="step-body">
      <h3>Phase 1: Profil & Analyse</h3>
      <p>Aufbereitung deines sportlichen und akademischen Profils (Abitur/GPA-Umrechnung) als solides Fundament für den weiteren US-Soccer-Recruitingprozess.</p>
    </div>
  </div>

  <!-- Step 2 -->
  <div class="timeline-step">
    <div class="step-badge">2</div>
    <div class="step-body">
      <h3>Phase 2: Highlight Video</h3>
      <p>Erstellung eines aussagekräftigen Scouting-Videos. Zeige deine Stärken strukturiert und videospezifisch für US-College-Coaches auf.</p>
    </div>
  </div>
</div>
```

```css
/* Timeline Styling (Slide 3 Application) */
.timeline-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.timeline-line {
  position: absolute;
  left: 28px;
  top: 10px;
  bottom: 10px;
  width: 3px;
  background: var(--border);
  z-index: 1;
}

.timeline-step {
  display: flex;
  gap: 24px;
  position: relative;
  z-index: 2;
}

/* Kreisrunde Nummern-Badges matching Slide 3 */
.step-badge {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--surface);
  border: 3px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Sora', sans-serif;
  font-size: 20px;
  font-weight: 800;
  color: var(--navy-950);
  transition: background var(--ease), border-color var(--ease), color var(--ease), box-shadow var(--ease);
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
}

.timeline-step.active .step-badge {
  background: var(--navy-950);
  border-color: var(--gold-650);
  color: var(--gold-650);
  box-shadow: 0 0 0 6px rgba(199, 157, 62, 0.15);
}

.timeline-step:hover .step-badge {
  border-color: var(--navy-950);
}

.step-body {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 24px 32px;
  flex-grow: 1;
  transition: border-color var(--ease), box-shadow var(--ease);
}

.timeline-step.active .step-body {
  border-color: rgba(11, 18, 32, 0.15);
  box-shadow: var(--shadow-md);
}

.step-body h3 {
  font-size: 20px;
  margin-bottom: 8px;
  color: var(--navy-950);
}

.step-body p {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: var(--muted);
}
```

### D. Vergleichsmatrix (Agentur vs. BetOnU)
Der tabellarische Vergleich wird als breite Premium-Card aufgebaut, um die Vorteile der strukturierten DIY-Plattform gegenüber teuren Agenturen sauber herauszuarbeiten.

```html
<div class="matrix-card">
  <div class="matrix-grid">
    <!-- Agency Column -->
    <div class="matrix-col agency">
      <h4>Teure Vermittlungsagentur</h4>
      <div class="matrix-price">€ 3.000 – € 5.000+</div>
      <ul class="matrix-list">
        <li class="matrix-item"><span class="bullet-cross"></span>Intransparente Prozesse</li>
        <li class="matrix-item"><span class="bullet-cross"></span>Geringe Eigenkontrolle</li>
        <li class="matrix-item"><span class="bullet-cross"></span>Hohes finanzielles Risiko</li>
      </ul>
    </div>
    
    <!-- BetOnU Column (Aktiviert & Akzentuiert) -->
    <div class="matrix-col betonu">
      <div class="matrix-badge">Dein smarter Weg</div>
      <h4>BetOnU DIY-System</h4>
      <div class="matrix-price highlight">€ 199 – € 799</div>
      <ul class="matrix-list">
        <li class="matrix-item"><span class="bullet-check"></span>Absolute Prozesstransparenz</li>
        <li class="matrix-item"><span class="bullet-check"></span>Volle Kontrolle über Bewerbungen</li>
        <li class="matrix-item"><span class="bullet-check"></span>Sicheres und faires DIY-Modell</li>
      </ul>
    </div>
  </div>
</div>
```

```css
/* Comparison Matrix Styling */
.matrix-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  max-width: 960px;
  margin: 0 auto;
}

.matrix-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: stretch;
}

.matrix-col {
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* Dimmed Agency Column */
.matrix-col.agency {
  background: rgba(11, 18, 32, 0.01);
  border-right: 1px solid var(--border);
}

.matrix-col.agency h4 {
  color: var(--muted);
}

.matrix-price {
  font-family: 'Sora', sans-serif;
  font-size: 28px;
  font-weight: 800;
  margin: 16px 0 32px;
  color: var(--navy-950);
}

.matrix-price.highlight {
  color: var(--gold-650);
}

/* Activated BetOnU Column */
.matrix-col.betonu {
  background: var(--surface);
  position: relative;
  border-left: 2px solid var(--gold-650);
}

.matrix-badge {
  position: absolute;
  top: 16px;
  right: 24px;
  background: var(--navy-950);
  color: var(--gold-650);
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 999px;
  letter-spacing: 0.05em;
}

.matrix-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.matrix-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  font-weight: 600;
  color: var(--navy-950);
}

.matrix-col.agency .matrix-item {
  color: var(--muted);
}

/* Bullets */
.bullet-check, .bullet-cross {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
}

.bullet-check {
  background: var(--success-bg);
  color: var(--success);
}
.bullet-check::after { content: "✓"; }

.bullet-cross {
  background: rgba(185, 28, 28, 0.05);
  color: var(--error);
}
.bullet-cross::after { content: "✕"; }

@media (max-width: 768px) {
  .matrix-grid {
    grid-template-columns: 1fr;
  }
  .matrix-col.agency {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
  .matrix-col.betonu {
    border-left: none;
    border-top: 3px solid var(--gold-650);
  }
}
```

---

## 7. Frontend-Refaktorisierung: Best Practices & Guidelines

Für die Umsetzung in HTML und CSS gelten diese modernen Frontend-Standards:
1. **Container Queries**: Nutze `@container` anstelle von standardmäßigen `@media`-Queries für kartenbasierte Widgets (z. B. `.db-widget` oder `.price-card`), um eine perfekte Skalierbarkeit im Grid-System zu garantieren.
2. **Die CSS `:has()` Pseudoklasse**: Verwende moderne Selektoren wie `.faq-item-card:has(.faq-item-trigger.active)` für dynamische Ränder- und Schatteneffekte ohne JavaScript-Klassenhinzufügung an Eltern-Elementen.
3. **Responsive Grid-Ausrichtung**: Setze durchgehend auf `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))` anstelle von festen Spaltenanzahlen, um Überläufe auf kleineren Ansichten (Mobile bis 360px) elegant zu unterbinden.
4. **Verwendung von Flex-Gap**: Nutze ausschließlich `gap` anstelle von alten `margin-right`- oder `margin-bottom`-Tricks bei horizontalen Flex-Reihen (z. B. bei Buttons oder Badges), um leeren Raum bei Zeilenumbrüchen zu vermeiden.
