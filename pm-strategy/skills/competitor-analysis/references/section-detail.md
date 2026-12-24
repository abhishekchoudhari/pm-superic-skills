# Competitor analysis: section detail

This file says what each of the 19 sections of the competitor profile holds. Use it with the depth table in SKILL.md step 4, which sets how much of each section to write at Quick, Standard and Forensic depth.

## 1. Company snapshot
Founded, founders, HQ, headcount (range, with date), stage, total funding, key investors. Each line cited.

## 2. What they do
What is the product, what is the wedge, what is the expansion thesis. Quote the company's own positioning lines verbatim where useful, and separately note what *you* think they're actually doing if the two diverge.

## 3. Target personas
3 to 5 personas grounded in product evidence (app store screenshots, feature pages, founder quotes). For each: who, why they show up, what job they hire the product for, evidence source. Flag any persona that is inferred rather than stated.

## 4. Feature inventory
Group features by surface area (e.g. discover / transact / manage / grow). For each non-trivial feature: source citation. Forensic only: split into free vs paid-gated vs sales-contact-only.

## 5. Product architecture and rails
This is the section landscape sweeps miss.

- **Data layer:** what data feeds the product (data providers, APIs, scrapes, user input)
- **Payment / execution layer:** what systems carry the core transaction or any money movement
- **Distribution layer:** what partners feed users or inventory (marketplaces, channel partners, embedded partners)
- **Intelligence layer:** what AI/models/automation sits on top: clearly distinguish "AI claimed in marketing" vs "AI evidenced in product"
- **Dependency risk:** if any of these rails fail or change terms, what breaks? Which rail is the single point of failure?

## 6. Partnerships inventory
| Partner | Type (lender / issuer / payments / data / tech) | What it enables | Source | Source grade | Date |

## 7. Revenue model
For each monetisation lever:
- **Mechanic:** how money flows (subscription / transaction fee / referral / lead-gen / float / interest spread / ads / data)
- **Signal:** what public evidence supports it (pricing page, ToS clause, founder quote, news)
- **Estimated share of revenue:** if defensibly estimable, otherwise Unknown

## 8. Quantified metrics
| Metric | Value | As of | Source | Source grade | Confidence | Label |
|--------|-------|-------|--------|------|------------|-------|
| ARR | | | | | | |
| MAU | | | | | | |
| Registered users | | | | | | |
| Processed volume / GMV | | | | | | |
| Paid users | | | | | | |
| ARPU (annual, per registered user) | | | | | | |
| ARPU (annual, per paid user) | | | | | | |
| CAC | | | | | | |
| Retention (1/3/6/12 month) | | | | | | |

For any Estimated row, show the math:
> `ARPU (registered) = ARR / registered users = 2.5M / 6M = about 0.42 per user per year, in your currency (as of April 2026, sources [n], [m])`

## 9. What they're NOT saying
Hunt for conspicuous absences. Standard: 3 absences. Forensic: 5+. For each:
- What's missing
- Where you expected to find it
- Hypothesis: why is it absent
- Confidence on the hypothesis

Examples:
- Pricing page shows no enterprise plan; hypothesis: they haven't cracked B2B distribution
- Founder podcasts dodge retention numbers; hypothesis: cohort retention is the unsolved problem
- Marketing avoids a product category that its partners clearly support; hypothesis: unit economics break there

## 10. Founder thesis reconstruction (Forensic only)
Reconstruct what the founder actually believes about the market, built from podcast transcripts, founder essays, hiring patterns, and product evolution. The unstated thesis behind their product choices. Reveals what they will build next. 2 to 3 paragraphs.

## 11. SWOT
Tight. Two to four bullets per quadrant. Every bullet cited and tagged with its source grade.

## 12. Minimum match (table stakes)
The explicit features and capabilities you must ship to be considered a competitor.

| Feature / capability | Why it's table stakes | Source | Estimated effort to ship |

## 13. Wedge opportunities (where to win)
Structural gaps the competitor *cannot* close without changing their model.

For each wedge:
- **What:** the wedge
- **Why it works:** the customer pain or job-to-be-done it serves
- **Why competitor can't easily copy it:** dependency, business-model conflict, distribution constraint
- **Replication risk:** can they copy in 3 months / 6 months / never? Why?
- **Defensibility score:** Strong / Moderate / Weak, set by the replication window

Defensibility rule: a replication window of 3 months is Weak, 6 months is Moderate, and 9 months is Moderate. A window of 12 months or more is Strong only when a structural dependency that stops the copy is named, and Moderate otherwise (illustrative). "Never" is Strong. A wedge that fails the "never" test isn't a wedge; it's a temporary lead. Whenever the score is not Strong, write "temporary lead" in the wedge text, in the PM readout and in the PRD block that names it.

## 14. Competitive risks
For each:
- **Risk:** the move that would hurt us
- **Likelihood:** Strong / Moderate / Weak signal. Take it only from a signal that points at this specific move. A signal about something else gives Weak, and say that no signal was found.
- **Watchlist signal:** what to monitor to detect the move early
- **Recommended response:** what we should pre-build / pre-position

## 15. PM readout
The section that does the real strategic work. 3 to 5 paragraphs for Standard, fuller for Forensic:
- What is the strategic shape of this company? What are they actually building under the marketing?
- What is the wedge, and what is the expansion thesis?
- Where is the moat (if any), and where is the dependency risk?
- What is the contrarian take on this competitor? (Forensic only, required)
- What are the 2 to 3 biggest uncertainties about the business that you could not resolve from public data?

## 16. Stress test (Forensic only)
Falsifiable predictions and counter-evidence.
- "If our thesis on this competitor is right, we should also see X, Y, Z. Do we? Cite."
- "What single piece of evidence would invalidate our wedge thesis?"
- "What is the strongest counter-argument to our positioning recommendation?"

## 17. PRD inputs
3 to 5 sharp questions the research raises for the user's PRD. Examples:
- "What is our equivalent of their main integration, and is our margin on it defensible?"
- "Their marketplace has 8+ partners. What is our minimum viable partner set for v1?"
- "They charge for advanced features behind a paywall. What is our free-vs-paid line and how is it different?"

## 18. PRD-ready blocks (paste-in, Standard and Forensic)
Pre-formatted markdown the PM drops directly into a PRD. Every claim cited with footnotes that survive the copy-paste.

```
### Block 1: Competitive context (for PRD intro)
[2 to 3 paragraphs setting up the competitive landscape]

### Block 2: Minimum match requirements (for PRD scope section)
[Table: features we must ship to be considered, with source and rationale]

### Block 3: Our differentiation thesis (for PRD strategy section)
[Wedge + defensibility analysis + replication risk]

### Block 4: Competitive risks to monitor (for PRD risk section)
[Bulleted list with watchlist signals]

### Block 5: Open questions raised by the research (for PRD open questions section)
[5 sharp PM-level questions only]
```

## 19. Sources
Numbered list. Each entry: `[n] (T1 to T4) Title, URL, accessed YYYY-MM-DD`.

## Domain note: financial services examples
Use these only when the competitor is a financial product. They sharpen sections 5, 9 and 17.

- Section 5, payment / execution layer: national bill payment and instant payment rails, card networks, bank transfers, payment gateways.
- Section 5, data layer: credit bureaus, bank data aggregators.
- Section 5, distribution layer: banks, non-bank lenders, embedded partners.
- Section 9: marketing avoids the "secured loan" category despite non-bank lender partners; hypothesis: unit economics break there.
- Section 17: "What is our equivalent of their bill payment rail, and is our cashback margin defensible?" and "Their lender marketplace has 8+ non-bank lender partners. What is our minimum viable lender set for v1?"
