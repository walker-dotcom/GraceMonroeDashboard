# graceformonroe.com Prototype: Build Plan

Source: "Grace Monroe Website Brief: Rooted, Growing, Fruitful" (Dec 1, 2026).
All copy is draft. A staff member or ministry lead approves every page before public release.

## Starting point

This repo is the **staff dashboard** (static HTML/CSS/JS, no build step, content in `data/data.js`).
It does not contain the public-site prototype the brief refers to. Plan assumes we build the prototype
here as a new static site in `site/`, reusing the dashboard's brand tokens (Jost + Sanchez, black/white,
slate navy `#272c3e`, cream `#f4e8de`, light/dark theme). The dashboard stays untouched.

> Decision needed: confirm `site/` in this repo, or point us to the repo that holds the existing prototype.

## Principles (from the brief)
- Website = changes slowly. Anything with a date, signup or payment lives in Church Center; the site explains and links.
- Every page ends with one clear action.
- Rooted, Growing, Fruitful (RGF) organizes the whole site.
- No giving, pledge or member-level data on the site. Give links out to Church Center only.

## Phase 0: Foundation
- [ ] Create `site/` with `index.html`, `styles.css`, `app.js`, `data/site.js`.
- [ ] Copy brand tokens and theme toggle from the dashboard into shared site CSS.
- [ ] `data/site.js` holds all copy and links: RGF stages, nav, hub content, seasonal slot, featured events, Church Center URLs.
- [ ] Shared header (Plan a Visit button, Watch, Next Steps, Ministries, About, Give) and footer ("All events" link, Grace Family of Churches).
- [ ] Simple hash or multi-file routing; each page uses the hub template.
- [ ] Accessibility baseline: focus states, contrast, mobile nav, reduced motion.

## Phase 1: Home page (order per brief)
1. [ ] Hero: **Plan a Visit** and **Watch Online**.
2. [ ] Sunday Gatherings: 9:00 and 11:00 AM, 315 N Madison Ave, Monroe, GA.
3. [ ] RGF band: one sentence and one button per stage (Start With Grace, Find a Group, Join a Team).
4. [ ] Seasonal next-step slot, driven by one `season` key in data. 2027 sequence: Connect, Invite, Grow, Go, Belong, Give and Stand, Invite.
5. [ ] Mission and vision with the three pillars (Neighborhoods, Nations, Next Generation).
6. [ ] Up to three featured events (data-driven placeholder now; Church Center feed later).
- [ ] "Take a Next Step" CTA always points to the single Next Step form (promise: a real person answers within 48 hours).

## Phase 2: Hub page template and pages
Template: short why statement, where it sits on RGF, ministries inside it with one line each, one primary button into Church Center.
- [ ] **Next Steps** (pathway): Rooted, Growing, Fruitful with the church's own definitions; Start With Grace, Growth Track, baptism link out.
- [ ] **Next Gen**: GraceKidz, KidzLife, Six78, STDNTS, D-Groups, kid and student camps.
- [ ] **Adults** (label TBD): Grace Groups, Growth Track, Men, Women, Moms4Moms, marriage and parenting, Cumberland Counseling link.
- [ ] **Mission** (label TBD): Neighborhoods (Serve the City, Serve the Schools, The Village, Walton Outreach) and Nations (EPIC as a link, Grace Global Workers, Awakening). Worship Arts appears under Serve as a team.

## Phase 3: Core pages
- [ ] Plan a Visit (what to expect, times, location, kids check-in, one action).
- [ ] Watch.
- [ ] About: Mission & Values (add RGF definitions), beliefs, team, story, Grace Family of Churches. Avoid "Network" as a label.
- [ ] Give: short explainer that links to Church Center giving. No data on the site.

## Phase 4: Retire stale pages
- [ ] Do not carry over Camps and Journey (2025 dates). Camps content moves into Next Gen hub and the "All events" link.
- [ ] Fold the Events tab into an "All events" link (home page and footer) to Church Center.
- [ ] Leave redirects or a mapping list for old URLs.

## Phase 5: QA and release
- [ ] Link audit: every dated, signup or payment item goes to Church Center, none hard-coded.
- [ ] Mobile and dark-mode pass; Lighthouse accessibility check.
- [ ] Review checklist: staff or ministry lead approves each page (Tier 2 public communication). Record who approved what.
- [ ] Replace header mark with the official vector logo.

## Open questions (from the brief; block final copy, not scaffolding)
1. "Rooted" is both the first pathway stage and a Growth Track class name. Rename the class or explain the overlap on the page.
2. Brian's notes say "Four Roles of a Disciple" but name three. Is there a fourth?
3. Final tab labels: Adults or Adult Discipleship; Mission or Local & Global.
4. Who owns Church Center and the homepage seasonal slot in 2027?

## Suggested order of work
Phase 0, then Phase 1 and the hub template together, then the four hubs, then Phase 3, 4 and 5.
Phases 0 to 2 are unblocked now; use placeholder labels for the open questions.
