# BetOnU Brand & Design System Manual
*The Official Source of Truth for Visual Identity, Editorial Voice, and Design Tokens*

---

## 1. Brand Strategy & Core Philosophy

### Core Purpose
BetOnU is a low-cost, DIY recruiting system for international soccer players pursuing US college soccer opportunities. The company empowers players by providing the education, templates, feedback, and accountability they need to build their own recruiting materials and contact coaches directly—saving thousands in expensive recruiting agency fees.

### The "Bet on Yourself" Philosophy
The brand name "BetOnU" stands for **self-belief, ownership, and action**. 
* **Do not wait passively:** The player is the primary agent in their own success.
* **Do not rely blindly on agencies:** Coaches sign players based on ability, fit, academic profile, and communication, not because of an agent.
* **Guidance, not Done-For-You:** BetOnU provides the roadmaps and feedback; the player provides the hustle.

### Target Positioning
BetOnU sits at the intersection of **sports-tech performance** and **premium educational guidance**.
* **Primary Audience:** High school and university soccer players aged 16–22 in Germany, Austria, and Switzerland (DACH region), and their parents.
* **Core Differentiator:** Traditional agencies charge between €3,000 and €10,000 for placement. BetOnU offers a transparent, DIY alternative for a one-time price of €99 to €499, retaining high authority through elite visual and educational materials.

---

## 2. Tone of Voice & Copywriting Framework

### Core Voice Attributes
* **Honest & Direct:** No hype, no fake promises. Tell players the hard truths about recruiting.
* **Motivating & Structured:** Break down a chaotic process into clear, manageable steps.
* **Athletic & Professional:** Speak with the authority of high-performance sports, keeping it parent-safe.

### Copywriting Formula: Dream ➔ Reality ➔ Execution
To maintain the brand tone in marketing, use this three-step copy structure:
1. **The Dream:** Acknowledge the player’s ambition (e.g., playing college soccer in the US).
2. **The Reality:** State the hard recruiting fact (e.g., coaches cannot sign you if they don't know you exist; a single email isn't enough).
3. **The Execution:** Give a concrete, actionable next step (e.g., build your profile, follow our outreach structure).

> **Example:**
> *"You want to play D1 college soccer in the US. [Dream] But coaches will not magically discover you on social media. [Reality] You need a structured, targeted email campaign, a clinical highlight video, and consistent follow-ups. Start by mapping out your D1 roster needs using Phase 1 of our tracker. [Execution]"*

### Wording Standards (Crucial for Brand Trust)

| Do Use | Do NOT Use |
| :--- | :--- |
| "pursue US college soccer opportunities" | "we provide soccer scholarships" |
| "helps players contact coaches" | "we get you signed" / "guaranteed placement" |
| "improves recruiting readiness" | "exclusive coach network" |
| "DIY recruiting system" | "traditional recruiting agency" |
| "guidance, feedback, and accountability" | "done-for-you placement" |

---

## 3. Visual Design System (CSS Tokens)

BetOnU uses a **Premium Sports-Tech & Editorial** aesthetic. It combines bold, modern geometric layouts with classical editorial accents.

### Core Color Palette

```
Warm Cream (#F6F3EF)      | Premium Navy (#0B1220)  | Accent Gold (#C79D3E)   | Pure White (#FFFFFF)
------------------------ | ---------------------- | ---------------------- | ----------------------
Main Background          | Contrast, Text, Hero   | Badges, Hover Accent   | Card Backdrop
```

* **Warm Cream (`--bg: #F6F3EF`):** The primary background color. Warm, premium, and softer than pure white, providing an expensive editorial feel.
* **Premium Navy (`--navy-950: #0B1220`):** The primary authority color. Used for headings, headers, primary buttons, and dark-mode backdrops.
* **Accent Gold (`--gold-650: #C79D3E`):** The athletic high-contrast accent color. Used for badges, active states, active icons, and key highlights.
* **Pure White (`--surface: #FFFFFF`):** Primary card, panel, and callout container backdrop.

### Typography pairing

```
SORA (ExtraBold 800)      ➔ Bold, modern, geometric sports-tech headings.
PLAYFAIR DISPLAY (Italic) ➔ Classical, premium editorial accent for focus words & chapters.
INTER (Regular/SemiBold)  ➔ Highly legible, clean sans-serif for body and UI elements.
```

1. **Primary Headline Font - Sora (`font-family: 'Sora', sans-serif`):**
   * *Style:* ExtraBold (800) for page headlines, SemiBold (600) for subheaders.
   * *Aesthetic:* Heavy, geometric, and aggressive sports-tech look.
2. **Editorial Accent Font - Playfair Display Italic (`font-family: 'Playfair Display', serif; font-style: italic`):**
   * *Style:* Italic, Medium (500) or SemiBold (600).
   * *Usage:* Specific highlighted words in headlines (e.g., *"Für wen ist *dieses Playbook*?"*), phase headers, chapter numbers (`01`, `02`), and parenthetical annotations.
3. **Body & Interface Font - Inter (`font-family: 'Inter', sans-serif`):**
   * *Style:* Light (300), Regular (400), Medium (500), Bold (700).
   * *Usage:* Standard paragraph text, lists, forms, dashboard widgets, and secondary copy.

### Layout & Border Specifications
* **Sharp Rectangular Buttons (`border-radius: 0px`):** Buttons maintain sharp corners, emphasizing athletic discipline and technical structure.
* **Component Card Radii (`border-radius: var(--radius-lg: 12px)`):** Panels, comparison modules, and callout boxes use smooth 12px rounded corners to balance the sharp button layout.
* **Subtle Elevation Shadows (`--shadow-md`):** Smooth, low-opacity dark navy shadows to create a premium sense of layer depth.
* **Glassmorphism Panels:**
  ```css
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--border);
  backdrop-filter: blur(16px);
  ```

---

## 4. Marketing Layout Blueprints

These visual guidelines dictate how the brand is rendered across marketing channels, adopting the beautiful dual-typography (Sora + Playfair Display Italic) layouts from your reference assets.

### Blueprint A: Social Media Carousels (Instagram / LinkedIn)
* **Background Option 1 (Dark Sports-Tech):** Deep Navy background with soft green/gold radial gradients in the corners.
* **Background Option 2 (Light Editorial):** Warm Cream background with a clean, grid-like margin border.
* **Slide Cover Structure:**
  1. **Top Badge:** Clean monogram badge (B inside a double circle) on the left; category marker (e.g., `Rekrutierung` or `Teil 01`) inside a leaf-pill badge on the right.
  2. **Headline:** Sora Bold + Playfair Display Italic contrast pairing. *Example:* "Wie du *dein Video* erstellst."
  3. **Visual Centerpiece:** Floating 3D mockups of a player profile card or an outreach tracking sheet with soft drop shadows.
  4. **Bottom Bar:** Brand mark (`BetOnU`) on the left, page number (`01`, `02`) on the right in standard Inter.

### Blueprint B: Email Newsletters & Outreach
* **Layout:** Clean, single-column vertical flow with a max width of 600px, hosted on a Warm Cream backdrop.
* **Header:** A crisp, minimalist header containing only the monogram badge in the center.
* **Content Container:** Enclosed inside a Pure White, 12px rounded card with a thin border and a soft drop shadow.
* **Copy Formatting:** Clean typography using Inter (font size 16px, line-height 1.6). Key sentences or action words formatted in italicized Playfair Display to maintain high-end contrast.
* **CTAs:** Sharp, zero-radius Premium Navy buttons with an arrow hover animation.

### Blueprint C: PDF Lead Magnets & Playbooks
* **Page Cover:** Deep Navy textured cover with bold Sora headings and classical Playfair Display Italic subtitles.
* **Two-Column Lists (Decision Matrix):**
  * *Column 1 (Yes/Core):* Du bist *hier richtig*, wenn... Bullet points marked with green diamonds (⬧) or clovers.
  * *Column 2 (No/Filter):* Du *verschwendest Zeit*, wenn... Bullet points marked with grey minus signs (―).
* **Worksheet Callouts:** Action plans and templates enclosed in a light cream callout box with a thin dashed border.
* **TOC chapter numbers:** High-contrast large gold numbers (`01`, `02`) in Playfair Display Italic, followed by clean sans-serif descriptions.

### Blueprint D: YouTube Thumbnails & Ad Frames
* **Typography:** Giant, heavy white Sora headlines with a bold drop shadow, combined with specific gold words in Playfair Display Italic.
* **Subject Graphic:** Clear athletic cut-out of a soccer player in action on the right side.
* **Floating Badges:** Include a small, floating "DIY System" badge or green "Phase 1 Complete" badge to leverage product structure visually.

---

## 5. Brand Rules & Legal Claims Compliance Checklist

To protect the BetOnU brand from legal liability and maintain deep trust with parents, every marketing creative, copy script, or ad image must pass this compliance checklist before publishing.

- [ ] **No Agency Sound:** Does this copy make BetOnU sound like an agency? (Ensure we present ourselves as a *system* and *educational platform* that guides the player, rather than an agent who does it for them.)
- [ ] **No Scholarship Guarantees:** Does the text promise, hint at, or guarantee scholarships? (We must always say *"helps players pursue scholarship opportunities"* or *"teaches players how to evaluate scholarship offers."*)
- [ ] **No Placement Claims:** Does the copy say we "place" players at schools? (Replace with *"provides templates to contact coaches"* or *"clarifies the recruiting roadmap."*)
- [ ] **Parent-Safe Trust:** Would a risk-averse German parent trust this claim, or does it sound like a "Get Rich Quick" online scheme? (Avoid words like *Secret*, *Hacks*, *Guaranteed*, *Instant*, *Trick*).
- [ ] **Responsible for Action:** Is the player clearly framed as the one responsible for the effort and the results?
