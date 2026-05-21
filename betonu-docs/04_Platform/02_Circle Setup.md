# Platform Setup (Skool & Circle)

## Purpose
Define the concrete structure and configuration for the BetOnU community delivery platforms.

## Main Goal
Establish a clear, action-oriented learning environment for the MVP on Skool while maintaining a scalable blueprint for the future migration to Circle.

---

# 1. Skool MVP Setup (Active Launch)

Skool will host our launch cohort for budget efficiency. Since Skool uses a simple tabs-based layout (Community, Classroom, Leaderboard, About), we map the BetOnU structured recruiting phases and spaces into this layout.

## Classroom Structure (Course Portal)
Each of the 5 recruiting phases is hosted as a Course in the Classroom, containing video guides, action check-lists, and links to Notion trackers.

### Course 1 — Phase 1: Foundation (Abitur & Targets)
- **Module 1.1: Welcome & Expectations** (Expectation setting, DIY philosophy, German vs. US system overview).
- **Module 1.2: German Academic Eligibility** (Translating Abitur, Fachabitur, and Realschulabschluss to NCAA/NAIA standards; TOEFL/IELTS preparation).
- **Module 1.3: Club League Equivalencies** (NCAA D1/D2/D3, NAIA, and JUCO tiers mapped to Regionalliga, Oberliga, Verbandsliga, Landesliga).
- **Module 1.4: Target School List Setup** (Defining realistic academic and athletic criteria).
- **Action Step**: Complete Player Profile Template in Notion & draft target list of 30 colleges.

### Course 2 — Phase 2: Highlight Video (Exposure Foundation)
- **Module 2.1: The Perfect Recruiting Video Structure** (The critical first 30 seconds, intro screen data, player spotlight arrows).
- **Module 2.2: Video Editing Tutorials** (Using CapCut/iMovie to highlight positioning and match footage).
- **Module 2.3: Avoid These 5 Video Mistakes** (Cinematic highlight hype, background music choice, low-quality clip selection).
- **Action Step**: Submit draft highlight video for review in the community.

### Course 3 — Phase 3: Coach Outreach (The Outreach System)
- **Module 3.1: Writing Direct Emails in English** (Customization blueprints, subject lines that get opened).
- **Module 3.2: Setting up the Notion Tracker** (Importing the Coach Tracker template, scheduling follow-ups).
- **Module 3.3: Direct Messaging Rules** (Instagram, Twitter/X, and WhatsApp outreach constraints).
- **Action Step**: Initiate contact with the first 15 coaches and log status in Notion.

### Course 4 — Phase 4: Coach Conversations & Offers (Closing)
- **Module 4.1: Handling the First Coach Call** (Overcoming language barriers, typical coach questions, questions the player must ask).
- **Module 4.2: Understanding Scholarships** (Tuition, fees, room & board, athletic vs. academic scholarship packages).
- **Module 4.3: Negotiating and Comparing Offers** (Calculating the "Out-of-Pocket" cost sheet).
- **Action Step**: Log first coach response and schedule call.

### Course 5 — Phase 5: Visa & Transition (US Onboarding)
- **Module 5.1: The F-1 Student Visa Process** (I-20 document, SEVIS fee, German embassy interview preparation).
- **Module 5.2: Health Insurance & W-8BEN Form** (US university requirements, tax treaty documentation).
- **Module 5.3: The First 30 Days in the US** (Pre-season physicals, opening a US bank account, campus adjustment).
- **Action Step**: Complete visa prep checklist.

---

## Community Discussion Categories (Forums)
Discussion categories in Skool organize peer-to-peer accountability and direct feedback.

- **1. Start Here & Welcome**: Onboarding checklist, introductions, and goal declarations.
- **2. Feedback Submissions**: Strictly for sharing links to Player Profiles (Notion) and Highlight Videos (YouTube/Vimeo) for community and founder review.
- **3. Wins & Coach Replies**: Sharing screenshots of positive coach responses, offer letters, or commitments to build social proof.
- **4. General Recruiting Q&A**: Academic requirements, visa questions, English test tips, or soccer advice.
- **5. Support & Accountability**: Weekly progress streaks and tech support.

---

## Gamification & Action Rewards
Skool's built-in level-up system rewards active contribution (answering questions, sharing wins) with unlocks:
- **Level 1**: Welcomed Member.
- **Level 2 (Active poster)**: Unlocks *Outreach Email Templates* PDF.
- **Level 3 (Valued contributor)**: Unlocks *First-Generation German Soccer Player US Interviews* private video library.
- **Level 4 (Community leader)**: Unlocks invitation to monthly Group Coaching Zoom call.

---

# 2. Circle Setup (Future Growth Migration)

Once the MVP validates our conversion rate and generated revenue supports Circle’s pricing tiers, we will migrate to Circle to take advantage of professional custom branding, flexible spaces, and advanced access gating.

```mermaid
graph TD
    A[German Prospect pays via GHL landing page] --> B[GHL triggers Zapier]
    B --> C[Create user in Circle & grant Space Group access]
    C --> D[Space Group 1: Onboarding]
    C --> E[Space Group 2: Learning Hub]
    C --> F[Space Group 3: Community & Feedback]
    
    E --> E1[Phase 1: Foundation]
    E --> E2[Phase 2: Highlight Video]
    E --> E3[Phase 3: Outreach]
    E --> E4[Phase 4: Offers]
    E --> E5[Phase 5: Visa]
```

## Space Groups Structure
Circle allows grouping discussion forums, event listings, and course portals under nested tabs.

### Space Group 1: Onboarding & Start Here
- **# Welcome & Guidelines**: Read-only workspace guidelines.
- **# Introduce Yourself**: German player self-introductions.
- **# Live Office Hours**: Calendar events for group Q&As.

### Space Group 2: The 5 Course Phases (Courses)
- Dynamic locking: Users must complete Phase 1's profile checklist to unlock Phase 2's highlight video course.
- Integrated video players, downloadable PDFs, and localized Notion templates.

### Space Group 3: Direct Feedback Channels
- **# Profile Reviews**: Gated space where members post Notion links.
- **# Video Reviews**: Video submission thread.
- **# Coach Outreach Reviews**: Draft reviews for coach-facing emails.

### Space Group 4: Wins & Commitments
- Public announcement feed celebrating player offers, coach calls, and final commitments to build authentic community pride.

---

# 3. Combined Tool Stack Operations

To ensure smooth operations, the platforms are connected via a simple, high-performing integration layer.

| Event | Trigger Tool | Action Tool | Integration Layer |
| :--- | :--- | :--- | :--- |
| Player purchases Core Tier | GHL Sales Page / Stripe | Skool (MVP) or Circle | Zapier: Creates user and sends localized onboarding invite |
| Player submits video review | Skool / Circle Post | GHL Pipeline | Zapier: Adds ticket to founder review pipeline in GHL |
| Player goes inactive > 7 days | Skool / Circle API | GHL CRM | Zapier / GHL Workflows: Triggers automated WhatsApp check-in |

---

## Final Note
The platform layout maps one-to-one between Skool and Circle. By structuring courses and categories identical to our 5 Recruiting Phases, migrating from Skool to Circle in the future will require zero content re-structuring, protecting the long-term documentation integrity of BetOnU.