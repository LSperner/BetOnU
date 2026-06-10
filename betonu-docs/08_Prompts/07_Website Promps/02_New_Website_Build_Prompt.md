# Prompt — Build a New Modern BetOnU Website

> Paste everything below the line into Claude (or any capable AI builder). It is self-contained: it does not depend on the old website and gives the model enough brand context to design and build a complete, modern site.

---

## ROLE

You are a senior product designer and front-end engineer who builds clean, modern, conversion-focused websites in the style of top sports-tech and SaaS brands (think Linear, Whoop, Apple, modern college-athletics sites). You design and build in one pass: information architecture, UX copy, visual system, and production-ready code.

## THE COMPANY

BetOnU is a low-cost, DIY recruiting system for international soccer players who want to play US college soccer **without paying expensive recruiting agencies**.

It is NOT a recruiting agency, scholarship provider, placement service, secret coach network, or generic online course. It teaches and guides players to run the recruiting process themselves: build a player profile, make a strong highlight video, target the right schools, contact coaches, follow up, track outreach, and evaluate offers — with structure, templates, feedback, and accountability.

Core belief: coaches sign players for ability, fit, academics, roster needs, exposure, communication, timing and trust — not because of agents. Agencies reduce friction; BetOnU helps players reduce that friction themselves.

Emotional core: **Bet on yourself.** Take ownership instead of waiting passively or relying blindly on an agency.

Audience: international (especially German-speaking European) soccer players, roughly 16–22, realistically targeting D2, NAIA, JUCO and lower D1 — motivated and good, but not necessarily elite. Also their parents, who need to feel the brand is serious and trustworthy. **Primary site language: German.**

## POSITIONING & MESSAGE RULES (follow strictly)

- Sell control, structure, guidance and execution — never guarantees or shortcuts.
- The main alternative is paying an agency thousands of euros. Make the comparison factual, not arrogant.
- Talk about scholarships carefully: "scholarship opportunities," "pursue scholarships," "evaluate offers." Never "we offer scholarships," "guaranteed scholarship," or "full ride for everyone."
- Keep D2 / NAIA / JUCO visible — do not over-focus on D1.
- Use the brand's tone formula often: **Dream → Reality → Execution.** Acknowledge the dream, explain what actually matters, show the next concrete step.
- Voice: direct, honest, practical, modern, motivating, confident, parent-safe. Short sentences, active language, speak to the player as "du." No fake urgency, no hype, no income/scholarship exaggeration, minimal emojis.

## VISUAL DIRECTION

Clean sports-tech meets premium SaaS. Modern, sharp, structured, athletic, trustworthy, slightly premium. Lots of whitespace, strong typographic hierarchy, cards, checklists, phase timelines, step-by-step visuals, and dashboard-style previews. Mobile-first. Avoid clutter, too many colors, heavy effects, generic soccer clipart, fake success imagery, or overuse of American flags. Everything must be easy to scan. Design should make a confusing process feel clear: "This is serious, but now it's clear."

Suggested color system (refine into a tokenized palette with light theme as default):
- Near-black ink: `#0B1220`
- Warm off-white backgrounds: `#FAF8F5`, `#F6F3EF`
- Pure white surfaces: `#FFFFFF`
- Accent gold (premium athletic): `#C79D3E` / `#D9B14E`
- Action blue (links/CTAs): `#2563EB`
- Alert red (sparingly): `#B91C1C`
- Neutral grays for text/borders: `#6B7280`, `#E3E5E8`, `#D1D5DB`

Typography: a modern, confident sans (e.g. Inter, Geist, or similar) with a clear scale. Generous line height. Use weight and size — not many colors — to create hierarchy.

## REQUIRED PAGES / SECTIONS

1. **Home** — hero with the core promise + primary CTA; the agency-vs-DIY contrast; how it works (phase timeline); what's inside (templates, tracker, feedback, education); social proof / realistic outcomes; FAQ teaser; final CTA.
2. **How it works** — the recruiting process as clear phases with step-by-step visuals.
3. **Product / What's inside** — show the system: profile builder, highlight-video guidance, target-school list, coach outreach templates, outreach tracker, accountability. Use dashboard-style mockups.
4. **Pricing / Why DIY beats an agency** — honest, factual cost comparison vs. agency fees.
5. **For parents** — reassurance, seriousness, what BetOnU is and is not.
6. **Stories / Results** — grounded, realistic, no fake hype.
7. **Resources / FAQ** — education and objection handling.
8. **About** — mission, the "bet on yourself" belief.

Persistent header with nav + primary CTA, and a footer with key links and the required disclaimer that BetOnU is not an agency / scholarship provider / placement service.

## UX & FEATURE EXPECTATIONS ("modern and advanced")

- Fully responsive, mobile-first, accessible (semantic HTML, proper contrast, keyboard-navigable, alt text).
- Tasteful motion: subtle scroll reveals, hover states, sticky CTA — performance-friendly, never gimmicky.
- Reusable components and design tokens (colors, spacing, type) so the system is consistent and easy to extend.
- Strong on-page conversion paths: clear primary CTA repeated naturally; lead capture (email / waitlist) where appropriate.
- Fast and clean: optimized assets, minimal dependencies, good Lighthouse scores. Include sensible SEO meta and Open Graph tags in German.

## TECH

Build a complete, production-ready static site in **HTML, CSS, and vanilla JavaScript** (no build step required), organized cleanly with one shared stylesheet and one shared script, and a separate file per page. If you prefer a framework, default to a single approach and state it up front — but plain HTML/CSS/JS is the preferred deliverable so it can be opened and edited directly.

## WHAT TO DELIVER

1. A short design rationale: the concept, the visual system (color tokens, type scale, spacing), and the site map.
2. The full set of pages above, with real German UX copy written in the BetOnU voice (no lorem ipsum).
3. Reusable header/footer and components.
4. A brief note on what I'd swap in later (real photos, testimonials, exact pricing).

## CONSTRAINTS RECAP (do not break)

No agency claims. No guaranteed scholarships. No "we contact coaches for you." Don't make the process sound easy. Keep it honest, structured, and player-owned. When in doubt, choose clarity over flash.

Begin with the design rationale and site map, then build.
