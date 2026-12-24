# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The competitor, called "the rival" here, and its domain are fictional. The domain uses the reserved .example suffix. Every figure, date and source is made up for the example.

Archetype: a PM at a freelance accounting app is writing a PRD for quarterly tax estimates. A rival has just launched a similar feature.

## 1. The prompt

> We are writing the PRD for quarterly tax estimates. Profile the rival so we can set our minimum match and our wedge.

## 2. Depth offered and chosen

The agent shows the depth menu with its times labelled illustrative (Forensic is about 35 minutes). It recommends Standard because the output feeds a PRD, which is a mid-impact decision. The default is Quick. The PM confirms **Standard**.

## 3. Clarifying questions

Standard asks questions 1 to 4. Question 5 uses its default.

| # | Question | PM's answer |
|---|---|---|
| 1 | Competitor name and primary URL | The rival, https://rival.example |
| 2 | Why this competitor, and what decision? | Direct threat. Decision: scope of the tax estimate PRD. Standard depth confirmed. |
| 3 | Geography | Our home market. |
| 4 | Lens priority | Product, revenue model, target personas, rails and integrations, recent moves. |
| 5 | What do you already know, and what to skip? | Not asked at this depth; default used: nothing known, no exclusions. |

## 4. Research plan (Step 2)

Research plan for the rival, Standard:

A. Primary sources (T1)
  1. Official site: pricing page, product pages, careers page
  2. App store listings for both platforms: features, permissions, recent updates
  3. Terms of service and privacy policy: data flows, revenue hints

B. Reputable secondary (T2)
  4. Funding and launch press, last 18 months
  5. Founder interviews: strategy signals

C. Non-obvious sources (Forensic depth; at Standard, the three the PM picked)
  6. Employee review site: sentiment about the tax team
  7. Professional network: hiring patterns in the last 90 days
  8. Web archive snapshots: pricing page 6 months ago

Out of scope: none. Estimated time: 15 minutes (illustrative). The PM approves.

## 5. Findings (Steps 3 and 4)

**Decision this informs:** scope of the tax estimate PRD. **Sources:** 7, by source grade: T1 4, T2 2, T3 1, T4 0. Sections 10 and 16 are skipped at Standard.

Sources used in this example:

- [1] (T1) the rival pricing page, https://rival.example/pricing, accessed 2026-11-02.
- [2] (T2) Startup news site, report on the tax estimate launch, 2026-08.
- [3] (T2) Founder interview, 2026-06, on the user base.
- [4] (T1) the rival careers page, two open tax-rules roles, accessed 2026-11-03.
- [5] (T3) Web archive snapshot of the pricing page, 2026-05, showing the same monthly price of 15.
- [6] (T1) the rival app store listings for both platforms, accessed 2026-11-03.
- [7] (T1) the rival terms of service and privacy policy, https://rival.example/legal, accessed 2026-11-03.

**1. Company snapshot.** Founding year, total funding and headcount: Unknown. No public source in this run gave them.

| Round | Date | Amount | Investors | Source |
|---|---|---|---|---|
| Not published | Unknown | Unknown | Unknown | Would need a funding press report |

**2. What they do.** A subscription accounting app for freelancers, with bank feed sync and receipt capture [1]. Their own positioning line: "Taxes handled, every quarter" [1]. The tax estimate is sold as an upgrade to existing users, which suggests the expansion thesis is more revenue per user, not new users [1][2].

**3. Target personas.**
- Solo freelancer with irregular income. Shows up to avoid a quarter-end tax surprise. Hires the product to know what to set aside. Evidence: pricing page copy and store screenshots [1][6].
- Side-income earner with a day job. Shows up for a simple record of freelance income. Evidence: store screenshots [6]. Inferred, not stated.
- Small studio owner with one to three contractors. Shows up to track contractor payments. Evidence: one store screenshot [6]. Inferred, not stated.

**4. Feature inventory.** By surface area.
- Capture: bank feed sync and receipt capture, on every plan [1].
- Manage: invoicing and expense categories, on every plan [1].
- Plan: the quarterly tax estimate, launched August 2026 [2], on the paid tier only [1].

**5. Product architecture and rails.**
- Data layer: bank data comes from a third-party data provider named in the privacy policy [7].
- Payment / execution layer: no money movement is evidenced. The app estimates tax and does not pay it [6]. Moving money is Unknown.
- Distribution layer: direct web sign-up and the two app stores [6]. No partner channel is evidenced.
- Intelligence layer: the receipt capture is described as "smart" in marketing [1]. Claimed in marketing, not evidenced in the product.
- Dependency risk: the bank data provider is the single point of failure for bank feed sync [7].

**6. Partnerships inventory.**

| Partner | Type | What it enables | Source | Source grade | Date |
|---|---|---|---|---|---|
| Third-party bank data provider (unnamed here) | Data | Bank feed sync | [7] | T1 | 2026-11-03 |
| Payment processor for subscriptions (unnamed here) | Payments | Charging subscribers | [7] | T1 | 2026-11-03 |

No other partner list was published. Other partnerships: Unknown.

**7. Revenue model.**
- Subscription, monthly. Signal: pricing page [1]. An annual option is not listed [1].
- Other levers (referral, lead-gen, ads): none evidenced. Estimated share of revenue from each lever: Unknown.

**8. Quantified metrics**

| Metric | Value | As of | Source | Source grade | Confidence | Label |
|---|---|---|---|---|---|---|
| Registered users | 400,000 | 2026-06 | [3] | T2 | Moderate | Confirmed |
| Paid subscribers | 30,000 | 2026-06 | [3] | T2 | Moderate | Confirmed |
| Monthly price | 15 | 2026-11 | [1], [6] | T1 | Moderate | Confirmed |
| ARR | 5.4M | 2026-06 | 30,000 x 15 x 12 (count [3], price [5]) | T2 | Moderate | Estimated |
| Paid share of registered users | 7.5% | 2026-06 | 30,000 / 400,000 | T2 | Moderate | Estimated |
| ARPU (per registered user) | 13.50 | 2026-06 | 5.4M / 400,000 | T2 | Moderate | Estimated |
| ARPU (per paid user) | 180 | 2026-11 | 15 x 12 | T1 | Moderate | Estimated |
| MAU | Unknown | | Would need the company's active user count | | | Unknown |
| Retention (1/3/6/12 month) | Unknown | | Would need cohort data | | | Unknown |
| CAC | Unknown | | Would need marketing spend and new paid users | | | Unknown |

The monthly price is Moderate. The pricing page [1] and the in-app price on the store listing [6] agree, but both are owned by the company, so they count as one source, not two independent ones. ARR uses the 2026-06 counts [3] and the price shown in the 2026-05 snapshot [5], which is the same 15, so the inputs are about one month apart and the figure is dated 2026-06. ARR is an estimate at list price. Discounts would lower it, and no discount data was found.

**9. What they are NOT saying.**
- No annual plan appears on the pricing page [1]. Hypothesis: they want monthly churn to be the lever. Confidence: Weak.
- The founder interview gives a user count but no retention figure [3]. Hypothesis: retention is weaker than the growth story. Confidence: Weak.
- No accountant seat is listed on any plan [1]. Hypothesis: they have not built distribution through accounting firms. Confidence: Moderate, because two plans and the pricing page were checked.

**11. SWOT.**
- Strength: 30,000 paid subscribers [3] (T2, Moderate).
- Strength: the tax estimate sits next to bank feed data on one plan, so it needs no extra setup [1][6] (T1, Moderate: both pages are company-owned).
- Weakness: no accountant seat on any plan [1] (T1, Moderate, one source).
- Weakness: no annual plan [1] (T1, Moderate, one source).
- Opportunity: accountants are an unserved channel, because no seat exists [1] (T1, Moderate).
- Threat: two open tax-rules roles [4] suggest they are investing in the feature (T1, Moderate: one listing source, and the inference is an inference).
- Threat: the launch is recent [2], so the feature is likely to be improved soon (T2, Weak, inferred).

**12. Minimum match (table stakes).**

| Feature | Why it is table stakes | Source | Estimated effort |
|---|---|---|---|
| Bank feed sync | On every plan of the rival | [1] | Unknown, depends on our data partners |
| Quarterly tax estimate | Launched in August 2026 | [2] | Estimated: 2 engineers x 3 to 4 weeks = 6 to 8 engineer weeks (illustrative; replace with our own sizing) |

**13. Wedge opportunities.**

Wedge 1: accountant access.
- **What:** accountant access. the rival has no accountant seat [1].
- **Why it works:** accountants review quarterly estimates, and freelancers pay for the review.
- **Why they cannot copy it easily:** an accountant seat changes their per-user pricing, which cuts their margin. Estimated, not confirmed.
- **Replication risk:** 6 months, if they add a seat. Not never. A wedge that fails the "never" test is a temporary lead, and this one is.
- **Defensibility:** Moderate (6 months, per the Step 4 section 13 rule). Temporary lead.

Wedge 2: a free tax estimate.
- **What:** the estimate on every plan, including free. the rival gates it on the paid tier [1].
- **Why it works:** freelancers can see the value before they pay.
- **Why they cannot copy it easily:** their paid upsell depends on the gate [1][2]. Estimated, not confirmed.
- **Replication risk:** 3 months, because ungating is a settings change. Not never.
- **Defensibility:** Weak (3 months). Temporary lead.

Wedge 3: an annual plan with a locked price.
- **What:** annual billing. the rival lists no annual plan [1].
- **Why it works:** it lowers cancellations for freelancers with seasonal income.
- **Why they cannot copy it easily:** an annual plan may conflict with their monthly churn lever (see section 9, hypothesis only).
- **Replication risk:** 3 months. Not never.
- **Defensibility:** Weak (3 months). Temporary lead.

**14. Competitive risks.**
- **Risk:** the rival adds an accountant seat. **Likelihood:** Weak signal. No signal in this run points at an accountant seat: the two tax-rules roles [4] point at the estimate, not at seats. **Watchlist signal:** a change to the pricing page, and new roles mentioning accountant tools. **Recommended response:** keep a one-page seat design ready, so we can move within one quarter if a signal appears (illustrative).
- **Risk:** the rival ungates the tax estimate for free users. **Likelihood:** Weak signal, because the paid gate is current [1]. **Watchlist signal:** a pricing page change, and the web archive snapshots [5]. **Recommended response:** keep our free estimate message ready.
- **Risk:** the rival adds an annual plan. **Likelihood:** Weak signal, because the plan was absent in the 2026-05 snapshot [5] and is absent now [1]. **Watchlist signal:** a new plan on the pricing page. **Recommended response:** decide our own annual pricing before they act.

**15. PM readout.**

the rival is building the tax estimate as a paid upsell to its existing base, not as a new product. Its pricing and its hiring point the same way [1][4]. The expansion thesis is more revenue per existing user.

The best of the three is accountant access, which the pricing structure makes costly for them to copy. It is still a temporary lead of about 6 months, not a lasting wedge, because none of the three passes the "never" test. The free estimate and the annual plan are weaker, because the rival can copy either within about 3 months. The moat is thin. The one real dependency is the bank data provider [7], which is a risk for the rival and for us if we use the same provider.

The main uncertainties are retention, funding and discounts, all Unknown from public data. If retention is weak, the paid upsell may be less valuable than it looks.

**17. PRD inputs.**
1. Do we put the tax estimate on the free tier, which the rival does not do, or keep it paid?
2. What is our minimum viable accountant seat for v1?
3. What would the rival's retention need to be before we treat their upsell as a threat?
4. What bank data dependency do we accept, and what is our fallback if the provider changes terms?
5. Do we offer an annual plan at launch, and at what price lock?

**18. PRD-ready blocks.**

Block 1: Competitive context. the rival is a subscription accounting app for freelancers with about 30,000 paid subscribers [3]. It launched a paid quarterly tax estimate in August 2026 [2] and is hiring for tax rules [4].

Block 2: Minimum match requirements. Bank feed sync and the quarterly tax estimate are table stakes [1][2].

Block 3: Our differentiation thesis. Accountant access is a temporary lead, not a lasting wedge. the rival has no accountant seat [1], and replicating one changes its pricing. Replication risk: 6 months. Defensibility: Moderate.

Block 4: Competitive risks to monitor. An accountant seat (watch the pricing page and new roles [1][4]); an ungated tax estimate; an annual plan.

Block 5: Open questions. The five questions in section 17.

**19. Sources.** Listed above, with source grades and access dates.

## 6. Self-critique (Step 5)

1. **Unsourced assumptions:** the cost of the accountant seat to the rival's margin is inferred. Relabelled Estimated. The monthly price was first rated Strong, but its two supporting pages are both company-owned, so it was relabelled Moderate. The SWOT strength and the per-paid-user figure were relabelled the same way. A SWOT opportunity that a free estimate would widen the top of the funnel had no source, so it was removed.
2. **Surprising insights:** the paid-only tax estimate and the two tax-rules roles. Both are non-obvious (see step 7).
3. **Rephrased marketing:** "Taxes handled, every quarter" is their own line. It is quoted, not treated as evidence.
4. **Strongest counter-argument to the wedge:** the rival could add an accountant seat cheaply on a higher plan. That is the replication risk in section 13, so the wedge is marked Moderate, not Strong.
5. **Labelled Confirmed but Estimated:** ARR was first written as Confirmed. Relabelled Estimated, because it is price times count.

## 7. Insight check (Step 6)

Three non-obvious insights:
1. The tax estimate is paid-only, and no accountant seat exists on any plan [1][2].
2. Only 7.5% of registered users pay, which a headline user count hides [3].
3. Two tax-rules roles are open, which signals investment in the feature [4].

The check is met.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Defensibility by replication time | 6 months Moderate | Placeholder ⚠ |
| Strong confidence | At least 2 independent T1 or T2 sources | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## 8. Gaps and unknowns

- Founding year, funding and headcount: no public source in this run.
- MAU, retention and CAC: Unknown. Cohort data or the company's own disclosure would answer them.
- Partnerships: only the data provider and the payment processor appear [7]. No other partner list was published.
- Money movement: Unknown. Only the store listings were checked [6].
- Discount levels: none found, so ARR is an upper bound.
- Planned searches that returned nothing usable: the employee review site (plan item 6) and the professional network (plan item 7). Employee sentiment and hiring patterns beyond the careers page are Unknown.
- Question 5 used its default. The PM has not confirmed that nothing is already known.

Next steps offered: profile two peers at Quick depth, draft the PRD with `create-prd` (Build plugin), or upgrade the revenue section to Forensic.

## 9. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick:** "Is a rival (rival.example) a real competitor for our invoicing app? I need a 5-minute check before the planning meeting."
2. **Standard for a roadmap input:** "Profile our closest rival for the Q2 roadmap review. Focus on pricing and partnerships."
3. **Forensic for an investor brief:** "We are weighing an acquisition of a payroll tool. Build the full forensic profile for the board pack."
