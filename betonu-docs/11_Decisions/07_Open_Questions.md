# Open Questions
## Purpose
Provide a single, centralized source of truth for unresolved strategic, pricing, product, marketing, and platform decisions for BetOnU.

## Main Goal
Track active debates and product assumptions during the launch sprint, ensuring developers and team members understand outstanding questions and their implications.

---

## Core Elements

### 1. Offer Structure & Product Tiers
- **The Question**: What exact deliverables are included in the Core vs. Premium Tiers at launch?
- **Active Assumption**: 
  - **Core Tier**: Complete DIY recruiting system, including course phases, coach outreach templates, Notion tracker, and Skool community space.
  - **Premium Tier**: All Core features + individual feedback reviews of the player's profile, highlight video, target school list, and initial coach emails.
- **Implication**: If feedback reviews are heavily requested, the founder’s operational capacity becomes the bottleneck. Capping Premium enrollment or defining strict review response SLAs (e.g., 72 hours) is mandatory.

### 2. Pricing & Monetization Model
- **The Question**: What is the exact launch price for the Core and Premium Tiers? Should we offer a one-time payment or a subscription?
- **Active Assumption**: A one-time payment is preferred over subscription to maximize parent trust and avoid "churn fatigue." 
  - *Target Core price*: €99–€199 one-time.
  - *Target Premium price*: €299–€499 one-time (includes capped feedback reviews).
- **Implication**: Lower recurring revenue in the short term, but much higher upfront conversions and cash flow to validate the system.

---

## Recently Resolved Decisions

### 1. MVP Platform Selection (Resolved May 2026)
- **Confirmed Decision**: We will launch the MVP using **Skool** due to early budget constraints, with a planned migration to **Circle** once the product and sales funnel are validated. GoHighLevel (GHL) will handle back-end CRM, landing pages, and email automation.
- **Documentation**: Fully detailed in [01_Platform Decisions.md](file:///Users/lucassperner/Documents/BetOnU/betonu-docs/11_Decisions/01_Platform%20Decisions.md) and mapped in [02_Circle Setup.md](file:///Users/lucassperner/Documents/BetOnU/betonu-docs/04_Platform/02_Circle%20Setup.md).

### 2. German-Speaking Focus & Localization (Resolved May 2026)
- **Confirmed Decision**: BetOnU will focus strictly on a German-speaking audience (Germany, Austria, Switzerland) for the launch phase to address risk-averse skepticism directly and provide precise local academic equivalencies.
- **Documentation**: Incorporated into [06_Launch Decisions.md](file:///Users/lucassperner/Documents/BetOnU/betonu-docs/11_Decisions/06_Launch%20Decisions.md), [01_Content Strategy.md](file:///Users/lucassperner/Documents/BetOnU/betonu-docs/02_Content/01_Content%20Strategy.md), and [01_Marketing_Strategy.md](file:///Users/lucassperner/Documents/BetOnU/betonu-docs/06_Marketing/01_Marketing_Strategy.md).

---

## Future Features
- **Cohort Capacity Monitor**: A dashboard indicator showing active Premium slots remaining (e.g., "3 of 20 spots left for June cohort") to leverage genuine scarcity.
- **Pricing Testing Framework**: Structured A/B tests on landing pages comparing conversion rates for €149 one-time vs. €49/month for 4 months.
- **Testimonial/Proof Registry**: Central repository of before/after profile materials and anonymized coach email replies to build public trust.

---

## Final Note
All open decisions should stay listed here with active assumptions. Once a decision is officially confirmed by the founder, the details must be moved into the relevant specialized decisions file (e.g., `04_Pricing Decisions.md` or `02_Product Decisions.md`) and removed from this open questions registry to protect the documentation's focus.
