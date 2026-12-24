# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The signal counts follow the decision rules in section 6 of the skill. Replace the market figures with your own.

Archetype: a scheduling app for home-care agencies in one city.

## 1. The prompt

> We are deciding whether to put more money into home-care scheduling in our city. Run a five forces view so we can decide.

## 2. Depth offered and chosen

The agent offers the depth menu from section 4 and recommends **Standard analysis**. The PM will use the result for a roadmap bet, so it needs more than a first look. The decision is not hard to reverse, so Full review is not needed. The PM chooses Standard analysis.

## 3. Questions

Standard analysis asks Q1 to Q3. Q4 and Q5 are not asked at this depth, so their defaults are used.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which market is being assessed? (Required) | Home-care agencies in one city, using scheduling and rostering software. |
| 2 | Who are the main rivals, and how many? | 14 rival tools. The three largest hold about half of the agencies (illustrative). |
| 3 | Which suppliers do you depend on most? | One mapping service calculates every route. No ready alternative. |
| 4 | Who buys, and how easily can they switch? | Not asked at this depth. Default used: buyers are many and fragmented. Product notes add that rota history is stored in the app. |
| 5 | Which substitutes and new entrants do you see? | Not asked at this depth. Default used: the spreadsheet and paper rota that customers use today. |

## 4. Method

### Step 1: Count the signals and rate each force

Each count uses the bullets in the force reference. A bullet counts only if the evidence shows it.

| Force | High signals present | Low signals present | Rule applied | Rating |
|---|---|---|---|---|
| Competitive rivalry | 4: many similar competitors (yes), slow growth of 3% a year (yes, illustrative), low differentiation (yes), price competition intense (yes) | 1: low fixed costs (yes) | 4 is at least 3 and more than 1 | High |
| Supplier power | 4: few suppliers (yes), switching costs high (yes), critical or unique product with no substitutes as one signal (yes), supplier sells to many industries (yes) | 0 | 4 is at least 3 and more than 0 | High |
| Buyer power | 1: tight budgets (yes) | 4: many fragmented customers (yes), high switching costs (yes), customers depend on the product (yes), switching involves risk (yes) | 4 is at least 3 and more than 1 | Low |
| Threat of substitutes | 2: good substitutes accessible (yes: free spreadsheets), low switching costs (yes: nothing to migrate) | 1: substitutes inferior (yes: the spreadsheet has no audit trail) | 2 is below 3, and 1 is below 3 | Medium |
| Threat of new entrants | 5: low barriers (yes), incumbents complacent (yes), distribution available (yes), limited scale economies (yes), weak network effects (yes) | 1: strong switching costs from rota history (yes) | 5 is at least 3 and more than 1 | High |

The regulatory point for new entrants is not counted. It goes to the call-out in the output.

### Step 2: Rate the industry

Forces rated High: rivalry, supplier power and new entrants. That is 3. Substitutes is rated Medium (2 / 1), so it does not count.

Rule: three or more forces rated High means **Unattractive**. 3 meets the rule, so the industry call is Unattractive. The call is close: one fewer High force would make it Moderate.

The call does not say do not invest. It says the market is hard, so the owner should pick the forces to move.

### Step 3: Prioritise and respond

Forces to prioritise are the forces rated High that the product can move, highest count of High signals first: new entrants (5), then supplier power and rivalry (4 each). Supplier power and rivalry tie, so the PM orders them; both are listed. The product can move all three. Substitutes is rated Medium, so it is not prioritised, but it still gets a response.

| Force | Rating | Signals (High / Low) | Trend | Evidence | Response |
|---|---|---|---|---|---|
| Competitive rivalry | High | 4 / 1 | Rising: two new tools this year (illustrative) | 14 tools, 3% growth (illustrative) | Differentiate on compliance reporting, which the three largest rivals do not offer (illustrative; confirm first, see Gaps). Owner: product lead. |
| Supplier power | High | 4 / 0 | Rising: one price rise in 12 months (illustrative) | One mapping provider for every route | Add a second route source and cache route results, so one price rise cannot stop scheduling. Owner: engineering lead. |
| Buyer power | Low | 1 / 4 | Stable | Rota history and compliance records raise switching costs | Keep rota history as the reason agencies stay. Monitor only. Owner: product lead. |
| Threat of substitutes | Medium | 2 / 1 | Stable | Free spreadsheets with no audit trail | Build the audit trail into the app, which the spreadsheet lacks. Owner: product lead. |
| Threat of new entrants | High | 5 / 1 | Rising | Low build cost, and incumbents slow to update | Deepen rota history and compliance records, the switching cost that the low signal shows. Owner: product lead. |

## 5. Filled output

```markdown
# Five Forces: home-care scheduling in one city

**Market:** Home-care agencies in one city, scheduling and rostering software

**Depth:** Standard analysis. Recommended: Standard analysis. Chosen by: PM.

| Force | Rating | Signals (High / Low) | Trend | Evidence | Second source (Full review only) | Response |
|---|---|---|---|---|---|---|
| Competitive rivalry | High | 4 / 1 | Rising: two new tools this year (illustrative) | 14 tools, 3% growth (illustrative) | Not run (Standard analysis) | Differentiate on compliance reporting (illustrative; confirm first, see Gaps). Owner: product lead. |
| Supplier power | High | 4 / 0 | Rising: one price rise in 12 months (illustrative) | One mapping provider for every route | Not run (Standard analysis) | Add a second route source and cache results. Owner: engineering lead. |
| Buyer power | Low | 1 / 4 | Stable | Rota history raises switching costs | Not run (Standard analysis) | Keep rota history. Monitor only. Owner: product lead. |
| Threat of substitutes | Medium | 2 / 1 | Stable | Spreadsheets with no audit trail | Not run (Standard analysis) | Build the audit trail into the app. Owner: product lead. |
| Threat of new entrants | High | 5 / 1 | Rising | Low build cost, slow incumbents | Not run (Standard analysis) | Deepen rota history and compliance records. Owner: product lead. |

**Industry call:** Unattractive. Forces rated High: 3.

**Forces to prioritise:** new entrants (5 High signals), then supplier power and rivalry (4 each; the PM orders the tie). Each is rated High and is one that the product can move.

**Stress test (Full review only):** not run at Standard analysis.

**Initiatives:**
- Second route source and cached route results. Answers supplier power. Owner: engineering lead.
- Compliance reporting as the point of difference. Answers rivalry. Owner: product lead.
- Deeper rota history and a built-in audit trail. Answers new entrants and substitutes. Owner: product lead.

> Regulation check: ask your compliance owner which licences, approvals or notifications apply in each market. This skill does not state the rule.

## Numbers used
| Number | Value | Source |
|---|---|---|
| High rating rule | At least 3 High signals, more High than Low | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Q4 (buyers) and Q5 (substitutes and entrants) are defaults, not answers. Confirm them before the roadmap decision.
- The 14 rival tools and the half-share held by the three largest are illustrative. A market scan is needed.
- The rivalry response rests on the claim that the three largest rivals do not offer compliance reporting (illustrative). Confirm it by checking each rival's current feature list, with the date checked, before the roadmap decision. If any rival offers it, the rivalry response changes.
- The 3% growth and the price rise are illustrative.
- The second route source is untested for cost and coverage.
- The substitutes rating rests on two High signals and one Low signal, so it has fewer than three evidenced signals on each side. Check it with a second source.
- The rating for new entrants uses one low signal. Check it with a second source in the Full review.
- No compliance owner is named for entry obligations. The regulation check is open.
- Decision recorded: PM chose Standard analysis. The choice to fund any initiative is pending, with the PM as owner.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick read:** "We run a payroll tool for small restaurants. Give me a five forces view, quick read, so I can decide whether to keep investing."
2. **Standard analysis with a new market:** "We are thinking about a savings product in a second country. Run five forces, standard analysis, because the PM will fund a pilot this quarter."
3. **One force only:** "A rival just cut prices by 30 percent in our market. Re-rate only the rivalry force and tell me whether the industry call changes."
