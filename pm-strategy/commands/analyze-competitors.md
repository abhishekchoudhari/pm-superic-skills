---
description: "Use when you need competitor research for a PRD, benchmark or investor brief. Returns a sourced deep profile or category profile at the depth you pick (Quick, Standard or Forensic), with every claim cited and unknowns labelled. Recommends a research plan before searching at Standard and Forensic."
argument-hint: "<competitor name or category>"
---

# /analyze-competitors: Competitor Research

Principal-PM-grade competitor research that finds insights basic searches miss. Cost-disciplined: asks which depth you want and shows the research plan before spending tokens. Output is PRD-embeddable: every claim cited, every unknown labelled, no assumptions.

## Invocation

```
/analyze-competitors ExampleCo                              # deep profile, you pick depth
/analyze-competitors AI-powered credit apps in one new market    # category, one Quick profile per competitor
/analyze-competitors OurApp vs CompetitorA and CompetitorB          # versus-list, one Quick profile per competitor
```

## Workflow

### Step 1: Pick the mode

Ask (or infer from the argument and confirm):
- **Deep profile**: one competitor, full stack, per the skill. Use for a PRD, benchmark or investor brief.
- **Category or versus-list**: run the profile at Quick for each of 2 to 3 competitors, or use `/pm-strategy:analyze-competitive-position` for the wider picture.

A single company name is a deep profile. A category or versus-list gets one Quick profile per named competitor, and the PM confirms before proceeding.

### Step 2: Pick the depth. Show the cost menu

Show this menu and recommend a depth based on what the user has said. For an obvious quick check, run Quick without the menu. Default: Quick. If the user does not pick, proceed with the recommended depth and say so.

```
Three depths (pick based on the decision this will inform; token and time figures are illustrative):

Quick      ~5 min   ~20k tokens   800 to 1200 words   2 to 3 sources
   Low-impact decisions, validation, "is this even a real competitor"

Standard        ~15 min  ~60k tokens   2000 to 3000 words  6 to 8 sources
   Mid-impact PRDs, roadmap input, quarterly competitive refresh

Forensic        ~35 min  ~150k tokens  4000 to 6000 words  15+ sources
   High-impact PRDs, year-defining bets, M&A, investor briefs
   Includes non-obvious sources: employer review sites, ad libraries, web archives,
   hiring graphs, regulatory filings, ToS dissection.
   Includes self-critique pass, stress test, founder thesis reconstruction.

Modular: pick a base depth and go deeper on specific sections (for example Quick overall
but Forensic on revenue model and rails); pay deep cost only where it matters.
```

### Step 3: Clarifying questions (before any search)

Ask at most five questions (below), with defaults. If the PM says go, proceed on the defaults and list them under Gaps.

1. Competitor name and primary URL (required, no default). 2. Why this competitor and what decision it informs (default: benchmark). 3. Geography (default: home market). 4. Lens priority: rank product, personas, rails, partnerships, revenue model, unit economics, GTM, regulatory posture, hiring, recent moves (default: product, personas, revenue model, then the rest). 5. What you already know and which sections to skip (default: nothing, no exclusions). Quick asks 1 and 2; Standard asks 1 to 4; Forensic asks all five. Output goes to local markdown unless the PM names another destination.

### Step 4: Research plan (before any search)

At Standard and Forensic, output a numbered research plan grouped by source category, with estimated tokens and time, and recommend the PM approves or edits it. At Quick skip the plan and run 2 to 3 searches.

### Step 5: Execute and write

Apply the **competitor-analysis** skill (Strategy plugin) at the chosen depth. The skill enforces:
- A source grade (T1 to T4) and a confidence rating (Strong, Moderate, Weak) on every claim
- Confirmed / Estimated / Unknown labels: never assume
- Dated metrics, currency hygiene
- 19-section structure with depth varied by the chosen depth
- Self-critique pass (Standard and Forensic)
- Insight check: aim for at least 3 non-obvious insights (Standard and Forensic)

### Step 6: Save and offer next steps

Save as local markdown (or paste in chat). Default file name: `<competitor>-<depth>-<YYYY-MM-DD>.md`.

Offer concretely:
1. "Want me to **profile 2 or 3 peers at Quick depth** and compare them with this one in a single table?"
2. "Want me to **draft the PRD** using the PRD-ready blocks?" → `/pm-build:create-prd`
3. "Want me to **upgrade specific sections** (e.g. Quick to Forensic on the revenue model)?"

If that plugin is not installed: `/plugin install pm-build@pm-superic-skills`, or paste the PRD-ready blocks into your PRD.

## Hard rules

- **No assumptions, ever.** Unknown is a respected and valid answer.
- **Recommend a research plan before searching** at Standard and Forensic. The PM may prune, add or reorder; the owner decides.
- **Use public search where available.** If it is not, ask the PM to paste sources and label each Reported (pasted by the PM), rated no higher than Moderate until a primary source is found. Depth sets the source count.
- **Citations on every non-obvious claim.** With source tier (T1-T4) and confidence (Strong / Moderate / Weak).
- **Output is PRD-embeddable** at Standard (basic blocks) and Forensic (full blocks)

## Notes

- Refresh quarterly. ARR, partnerships, pricing move fast.
- For financial services, check which payment rails a competitor is connected to and who its lending partners are: these are usually the load-bearing dependencies.

- If web search returns thin results, say so. Do not paper over gaps with inference.
- The skill works best when the user is clear about what decision the research informs: that's what lets the skill align cost to impact.
- Self-critique pass and at least 3 non-obvious insights apply at Standard and Forensic.

> Regulation check: ask your compliance owner which licences or permissions a competitor needs in each market. This skill does not state the rule.
