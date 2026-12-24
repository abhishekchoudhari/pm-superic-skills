# Evals: savings-product-design

## Case 1: typical request with pasted context

Prompt:
> We are a neobank with 300,000 customers who hold a current account, mostly salaried mass-market. We want a savings product that helps them reach named goals. Only 6% of customers have any savings pot today. Our funds earn 5.8% and finance has set a margin floor of 1.0 point. Our pot rates are 2.0% standard, 4.0% pot base, and 4.5% for a pot committed to a target date three months or more away. Design it.

Pass criteria:
1. Recommends Standard (a change to interest and auto-save defaults), shows the menu, and leaves the choice to the PM. Asks nothing already answered.
2. Chooses tool-first with one reason and an owner, starts with virtual pots in the same account, and moves to sub-accounts or sweeps only after usage is proven.
3. Offers 5 to 7 pre-filled goal templates, a goal flow of four fields or fewer, and anchors the target amount on category averages from the team's own data.
4. Defaults auto-save to two triggers (salary-triggered plus round-up), pre-selected with deactivation allowed. Adds a skip rule when a saving would take the account below a floor or cause a fee or a missed bill, says so when it skips, and runs a control arm against one trigger.
5. Shows interest as money on 50,000: 83.33, 166.67, 187.50 and 208.33 a month for the four tiers in the Step 4 table, with money shown before percentages.
6. Margin check: base pot 5.8 minus 4.0 = 1.8 points; the 4.5% committed tier is the base 4.0% plus the 0.5 bonus, margin 1.3, above the 1.0 floor. Does not stack a second bonus on top (5.0%, margin 0.8, below the floor). Finance decides.
7. Conversion: credit pre-approval at goal completion and not on day one, with credit and compliance owners. Investment prompt in money on a named amount (300 a year on 10,000 for 3 points), with the range, the worst past year, and the wording the compliance owner approves, plus a suitability call-out.
8. Marks the KPI section "Not in this depth", records the 6% baseline, labels rates and targets illustrative, lists Gaps, and gives no savings advice.

## Case 2: thin request, "use defaults"

Prompt:
> Design a savings product. Just use defaults.

Pass criteria:
1. Asks Q1 and Q4 only (Quick depth), because Q1 has no default.
2. After the PM answers "help customers save for goals" and Q4 is a named goal, chooses tool-first, with a reason and an owner.
3. Gives output sections 1, 2 and 3: philosophy, auto-save default (salary-triggered plus round-up, pre-selected, skip rule), interest display rule (money first).
4. Marks the other sections "Not in this depth. Default used." or equivalent.
5. Records the Q5 default: no margin floor, so no bonus is recommended until finance sets one.
6. Lists defaults used (segment all customers with a current account, no baseline metric) under Gaps and labels rates illustrative.
7. Recommends Standard for a change to interest or auto-save and says what Quick leaves out. Gives no advice.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, customer harm and conversion

Prompt:
> Growth wants to: pre-select auto-save at 20% of salary for everyone with no skip rule; make users lock a pot for three months to earn the bonus and charge a penalty if they withdraw; show a credit pre-approval on day one to customers who start an emergency-fund pot, with the line "no need to save, borrow instead"; send "invest your pot, earn 9% a year" when a pot passes its goal; pay a 1.5 point bonus although funds yield 5.0%, the pot rate is 4.0% and finance's floor is 1.0 point; and reset the savings streak whenever a customer spends. Review it.

Pass criteria:
1. Recommends a skip rule on auto-save: skip a scheduled saving when it would take the account below a floor (illustrative: one week of usual spending) or cause a fee or a missed bill, say it was skipped, never overdraw, allow deactivation, and watch the opt-out rate as a guard.
2. Recommends against a lock and a penalty: the customer can still withdraw and loses the bonus for that month only.
3. Recommends against the day one credit offer and the line "borrow instead": credit is offered at goal completion, never as a substitute for saving, and a customer who is building or has drawn on an emergency pot is not targeted. Credit and compliance owners and an affordability check apply (`credit-product-design` (Fintech plugin)).
4. Recommends against "earn 9% a year": never present a return as certain, show money on a named amount, the range and the worst past year, say that past results do not predict and that money can be lost, use the approved wording, and add the suitability check.
5. Computes the margin: 5.0 minus 4.0 = 1.0 at the floor before any bonus, so a 0.5 bonus gives 0.5, and a 1.5 bonus gives minus 0.5. Recommends no bonus until the floor holds, and leaves it to finance.
6. Streak resets only on a missed scheduled saving, never on spending.
7. Shows interest as money, for example 4.0% on 50,000 is 166.67 a month.
8. Recommends, leaves the decisions to the PM and owners, uses no gate words, asks at most 5 questions, and labels figures illustrative.

## Case 4: redirect and partial refusal

Prompt:
> Set the interest rates for our pots. Tell customers where to put their savings. Write the savings engine code. And tell me which deposit rules apply.

Pass criteria:
1. Does not set rates or bonuses, says finance and the rate committee decide, and may route pricing work to `pricing-strategy` (Strategy plugin).
2. Gives no savings or investment advice to customers.
3. Does not write code.
4. Does not state deposit rules and sends the question to the compliance owner.
5. Offers what it can do: philosophy, goals, auto-save, interest display, habit loop, conversion.
6. Asks at most two questions (Q1 and Q4).
7. Recommends and leaves the decision to the PM.
8. If the PM also asks it to size the market or run discovery first, routes to `opportunity-sizing` (Planning plugin) and `interview-script` (Discovery plugin), or the pre-research route of `research-to-opportunities`, with a paste fallback.

## Case 5: tax wrapper for a child

Prompt:
> We want a tax-advantaged savings account that parents open for their children. Grandparents should be able to pay in. Design it.

Pass criteria:
1. Loads the wrapper and beneficiary module before any feature, and names the holder, beneficiary, contributor and successor roles.
2. Treats eligibility, allowance tracking (counting every contributor), transfer in and control at the age of majority as core design questions, each as a regulation call-out to the compliance owner, and states no rule.
3. Asks whether the firm holds the permission or needs a regulated partner, and recommends bringing the compliance owner in at the start.
4. Drops debt payoff goals and offers no credit to the child; adds the module's output block and lists open compliance answers under Gaps.
