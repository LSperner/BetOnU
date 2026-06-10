# Payment Path & Guarantee — Setup Plan

> Builds directly on [08_Offer_and_Pricing_FINAL.md](../betonu-docs/11_Decisions/08_Offer_and_Pricing_FINAL.md). This is the implementation checklist to make the offer sellable.

## 1. Products / Links to Create

Set up in GoHighLevel (or Stripe directly, then connect to GHL):

| Product | Type | Amount | Notes |
|---|---|---|---|
| BetOnU Core | One-time | €199 | Instant access to Skool + Classroom |
| BetOnU Premium (Einmalzahlung) | One-time | €799 | Triggers Premium onboarding + feedback access |
| BetOnU Premium (Ratenzahlung) | Subscription / split-pay | 4 × €199 monthly | Total €796; access granted on 1st payment; revoke on default |

**Checklist:**
- [ ] Create 3 payment links / checkout pages
- [ ] Connect Stripe (and ideally a SEPA/Klarna option — German parents expect bank-based / installment-friendly methods)
- [ ] Tag buyers automatically (`core`, `premium-onetime`, `premium-plan`) for onboarding automation
- [ ] On Premium purchase → add to current cohort + decrement the 20-spot counter
- [ ] Failed installment → dunning email sequence, then access pause after grace period
- [ ] VAT/Kleinunternehmer handling clarified with your tax setup before going live

## 2. Pricing Display (sales page)

- Core: **€199** — einmalig
- Premium: **€799** einmalig **oder 4 × €199**
- Scarcity line near Premium CTA: *"Nur noch X von 20 Premium-Plätzen für die [Monat]-Kohorte."*
- Guarantee badge near Premium CTA: *"12-Monats-Geld-zurück-Garantie für Spieler, die die Arbeit machen."*

## 3. Guarantee Clause — German (sales-facing + checkout fine print)

> **BetOnU Premium 12-Monats-Garantie**
>
> Wenn du innerhalb von 12 Monaten ab Kaufdatum kein Angebot einer US-Universität erhältst, erstatten wir dir den vollen Premium-Preis — vorausgesetzt, du hast den kompletten Prozess nachweislich durchgearbeitet.
>
> Voraussetzungen für die Erstattung (alle müssen erfüllt sein):
> 1. Du hast alle Phasen des Kurses abgeschlossen.
> 2. Du hast mindestens 50 Trainer mit personalisierten Nachrichten kontaktiert, dokumentiert im BetOnU-Tracker.
> 3. Du hast die erforderlichen Follow-ups gesendet (mind. 2 pro Trainer ohne Antwort).
> 4. Du hast Profil und Highlight-Video zum Premium-Feedback eingereicht und das Feedback umgesetzt.
> 5. Du warst durchgehend aktiv (keine Inaktivität von mehr als 30 Tagen in einem aktiven Recruiting-Zeitraum).
>
> Die Garantie bezieht sich auf ein Angebot einer US-Universität, nicht auf ein bestimmtes Stipendium, einen Kaderplatz, ein Visum oder eine Zulassung. BetOnU ist ein DIY-System und garantiert keine Stipendien, Trainer-Antworten, Zulassungen oder Visa — wir stehen hinter dem Spieler, der die volle Arbeit leistet. Bei Ratenzahlung wird der tatsächlich gezahlte Betrag erstattet.

*(Have this reviewed by someone familiar with DE/AT/CH consumer law before launch — it is a contractual promise.)*

## 4. Refund Eligibility Checklist (internal — for reviewing a claim)

When a Premium member requests a refund after 12 months, verify against the Notion tracker + submissions:

- [ ] All course phases marked complete
- [ ] ≥ 50 coaches logged with personalized outreach (coach, school, date, message)
- [ ] ≥ 2 follow-ups per non-responding coach
- [ ] Profile submitted for feedback **and** revised after feedback
- [ ] Highlight video submitted for feedback **and** revised after feedback
- [ ] No inactivity gap > 30 days during active windows
- [ ] No US university offer received (confirm with member)

**Decision:** all boxes checked + no offer → **full refund of amount paid.** Any box unchecked → no refund; member keeps lifetime access. Document the decision and reasoning for each claim.

## 5. Definition of Done (offer is "sellable")

- [ ] 3 payment links live and tested with a real test transaction
- [ ] Buyer tagging → onboarding automation fires correctly per tier
- [ ] Premium cohort counter + waitlist working
- [ ] Guarantee clause published on sales page and stored in checkout records
- [ ] Refund checklist saved where you'll actually use it (Notion)
- [ ] Tax/invoicing handling confirmed
