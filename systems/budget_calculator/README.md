# ⚽ BetOnU College-Budgetrechner (Interactive Budget Calculator)

Willkommen beim interaktiven Chancen- und Budgetrechner von **BetOnU**! 

Dieses Tool wurde speziell für internationale Fußballspieler und deren Eltern entwickelt, um den jährlichen Eigenanteil für ein Studium in den USA in Echtzeit zu berechnen und mit dem maximalen Familienbudget abzugleichen. Es ist vollständig auf Deutsch geschrieben (Benutzeroberfläche und Ratschläge), während der Code in klarem, professionellem Englisch gehalten ist.

---

## 📁 Dateistruktur

Das Tool ist komplett in **Vanilla HTML5, CSS3 und JavaScript** geschrieben und benötigt **keine externen Bibliotheken oder Frameworks** (kein React, kein Tailwind, kein Bootstrap). Dadurch lädt es blitzschnell und ist extrem langlebig und wartungsarm.

*   **`index.html`**: Definiert die semantische Seitenstruktur und das responsive 2-Spalten-Layout (Eingaben links, Auswertungen & Grafiken rechts).
*   **`styles.css`**: Enthält das moderne, sportlich-athletische Design (Sports-Tech Theme in Dark-Mode) mit vollständiger CSS-Variablen-Dokumentation.
*   **`script.js`**: Führt alle Berechnungen in Echtzeit bei Tastendruck aus (kein Klick auf einen "Berechnen"-Button nötig!), steuert die Budget-Ampel und rendert die interaktiven Diagramme.
*   **`README.md`**: Diese Anleitung zur Nutzung und Anpassung.

---

## 🚀 Wie starte ich den Budgetrechner?

Du benötigst keinen lokalen Webserver, Node.js oder sonstige Installationen.

1.  Öffne den Ordner `/Users/lucassperner/Documents/BetOnU/systems/budget_calculator/` auf deinem Mac.
2.  Mache einen Doppelklick auf die Datei **`index.html`**.
3.  Die Anwendung öffnet sich sofort in deinem bevorzugten Webbrowser (Chrome, Safari, Firefox) und ist voll funktionsfähig!

---

## 🎨 Anpassung an dein Branding (in 2 Sekunden!)

Du kannst das gesamte Aussehen der Website (Farben, Schriftarten, Ecken-Radien, Schatten) anpassen, indem du einfach die CSS-Variablen am Anfang der Datei **`styles.css`** veränderst.

Öffne die Datei `styles.css` und bearbeite die Werte im `:root`-Block:

```css
:root {
    /* 1. SCHRIFTARTEN */
    --font-heading: 'Outfit', 'Inter', sans-serif;
    --font-body: 'Inter', sans-serif;

    /* 2. MARKEN-FARBEN (Sports-Tech Theme) */
    --color-brand-primary: #00E5FF;    /* Elektrisches Cyan (Hauptfarbe) */
    --color-brand-secondary: #00E676;  /* Frisches Mintgrün (Akzente & Erfolg) */
    
    /* Hintergrund-Farbtöne (Dunkles Sport-Dashboard) */
    --bg-app: #090D1A;                 /* Tiefes Dunkelblau-Schwarz */
    --bg-card: #121829;                /* Karten-Hintergrund */
    --bg-input: #1B233D;               /* Eingabefelder-Hintergrund */
    --border-color: #243054;           /* Rahmenlinien */
    --border-color-focus: #00E5FF;     /* Rahmenlinie bei aktivem Eingabefeld */

    /* 3. DYNAMISCHE AMPEL-FARBEN */
    --color-status-green: #00E676;     /* Grüner Bereich */
    --color-status-yellow: #FFD600;    /* Gelber Bereich */
    --color-status-red: #FF3D71;       /* Roter Bereich */
}
```

### 💡 Design-Ideen zum Ausprobieren:
*   **Energetischer Sports-Look (Orange/Schwarz):** 
    Ersetze `--color-brand-primary` durch `#FF6D00` (Athletic Orange) und `--border-color-focus` durch `#FF6D00`.
*   **Minimalistisches Tech-Grün (Neon-Grün/Kohle):**
    Ersetze `--color-brand-primary` durch `#39FF14` (Neon Green).
*   **Premium SaaS-Blau (Vertrauenswürdig):**
    Ersetze `--color-brand-primary` durch `#0D9488` (Teal).

---

## 📊 Wie funktionieren die Berechnungen?

### 1. Sportstipendium mit smarter Umrechnung (USD ⇄ %)
Spieler können ihr Sportstipendium entweder als **festen USD-Betrag** oder als **Prozentanteil der Gesamtkosten** eintragen. 
*   **Einzigartiges UX-Feature:** Wechselt der Nutzer die Einheit (z.B. von USD auf Prozent), rechnet das Tool den Betrag im Eingabefeld automatisch in den entsprechenden Wert um. So bleibt die Eingabe konsistent und fühlt sich wie Magie an!

### 2. Jährlicher Eigenanteil (Out-of-Pocket)
$$\text{Jährlicher Eigenanteil} = \text{Gesamtkosten} - (\text{Sportstipendium} + \text{Akademisches Stipendium} + \text{Sonstige Zuschüsse})$$
*(Wird automatisch auf ein Minimum von $0 abgerundet – ein Überschuss wird im Ratschlag als begehrtes „Full-Ride-Stipendium“ gefeiert!)*

### 3. Gesamtkosten über 4 Jahre
$$\text{4-Jahres-Kosten} = \text{Jährlicher Eigenanteil} \times 4$$

### 4. Die Budget-Ampel (Status thresholds)
Wir vergleichen den **Jährlichen Eigenanteil** mit dem **Maximalen Familienbudget** des Spielers:
*   🟢 **GRÜN (Im Budget):** Wenn der Eigenanteil kleiner oder gleich dem Familienbudget ist.
*   🟡 **GELB (Nahe am Budget):** Wenn der Eigenanteil das Budget überschreitet, aber **um maximal 15%** (Eigenanteil $\le$ Budget $\times$ 1.15).
*   🔴 **ROT (Über Budget):** Wenn der Eigenanteil das Budget **um mehr als 15%** überschreitet.

---

## 🎯 Überzeugende Ratschläge (Deutscher Recruiting-Tipp)

Je nach Ampel-Status wird dem Spieler und den Eltern ein maßgeschneiderter, motivierender, aber ehrlicher Ratschlag ausgegeben. Das entspricht genau der **BetOnU-Philosophie**:
*   *Keine falschen Versprechungen oder garantierten Vermittlungen.*
*   Praktische Handlungsaufforderungen: z.B. Schulnoten (GPA) verbessern, um akademische Stipendien zu erhöhen, oder gezieltes Coach-Outreach starten, um Sportstipendien zu maximieren.
*   Aufforderung zur Eigeninitiative: **"Bet on yourself!"**
