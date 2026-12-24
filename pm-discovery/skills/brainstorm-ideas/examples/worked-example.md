# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 31-day baseline and the 24-day target are illustrative. Replace them with the team's own figures.

Two examples follow. The first uses existing-product, the most common mode. The second is a short example of new-product.

## Example 1: existing-product

### 1. The prompt

> We run an invoicing app for freelancers. Clients pay late, and freelancers chase them by hand. The median is 31 days from sent to paid (illustrative) and we want 24. Our trio wants ideas to cut the days to payment. Brainstorm with us.

### 2. Mode chosen

The invoicing app is live, with about 40,000 monthly active accounts (invented). The request names a live product and its users, so the rule in section 4 gives **existing-product**. The skill recommends it, and the PM accepts.

### 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What product or concept is this, and what is the objective? | The invoicing app. Cut the median days from invoice sent to invoice paid. |
| 2 | Which segment is the target? | (not asked at this depth; default used: all users of the app) |
| 3 | What is the desired outcome, and what is its baseline? | (answered in the prompt) Median 31 days to payment (illustrative). Target 24 days (illustrative). |
| 4 | Are there research files, personas or an opportunity tree? | (not asked at this depth; default used: none) No files, no personas, no opportunity tree. |
| 5 | Which mode fits? | (not asked at this depth; default used) Not asked. The mode was set in step 2. |

### 4. Method applied

**Step 1: Understand the opportunity.** Product: the invoicing app. Objective: cut days to payment from a median of 31 to 24 (both illustrative). Target users: all users of the app (default). No files were supplied.

**Step 2: Ideate from three perspectives.** Five ideas each, using the existing-product lenses.

**Step 3: Score the 15 ideas.** Each criterion is scored 1 to 3, with 3 the strongest answer. Feasibility is scored so that 3 means the least effort. All four criteria carry equal weight, so each total is out of 12.

| # | Perspective | Idea | Align | Impact | Feas | Diff | Total |
|---|---|---|---|---|---|---|---|
| P1 | PM | Reminder three days before the due date | 3 | 3 | 3 | 1 | 10 |
| P2 | PM | Early-pay discount: 2% off if paid within 5 days of sending | 3 | 2 | 3 | 2 | 10 |
| P3 | PM | Client payment-risk score shown on each invoice | 2 | 2 | 1 | 3 | 8 |
| P4 | PM | Instant bank transfer through a payment partner | 3 | 3 | 1 | 2 | 9 |
| P5 | PM | Prepaid annual plan with invoice credits | 2 | 1 | 3 | 1 | 7 |
| D1 | Designer | One-tap pay link in every reminder email | 3 | 3 | 3 | 2 | 11 |
| D2 | Designer | Invoice timeline showing views and opens | 2 | 2 | 3 | 2 | 9 |
| D3 | Designer | Pay-by-QR code on the printed invoice | 2 | 2 | 2 | 3 | 9 |
| D4 | Designer | Reminder wording suggestions | 3 | 2 | 2 | 2 | 9 |
| D5 | Designer | "Who owes me" dashboard | 2 | 1 | 3 | 1 | 7 |
| E1 | Engineer | Predict late payers from payment history, and remind them earlier | 3 | 3 | 2 | 3 | 11 |
| E2 | Engineer | Retry failed card charges automatically | 2 | 3 | 3 | 1 | 9 |
| E3 | Engineer | Accounting-tool webhook that syncs payment status | 2 | 2 | 2 | 1 | 7 |
| E4 | Engineer | Send-time tuning for reminders | 2 | 2 | 2 | 2 | 8 |
| E5 | Engineer | Open-banking balance check before the due date | 2 | 2 | 1 | 3 | 8 |

Check: every total is the sum of its four scores. For example, D1 is 3 + 3 + 3 + 2 = 11, and E2 is 2 + 3 + 3 + 1 = 9.

Ranking rule: total first, then impact, then feasibility.

| Rank | Idea | Total | Impact | Feas |
|---|---|---|---|---|
| 1 | D1, one-tap pay link | 11 | 3 | 3 |
| 2 | E1, predict late payers | 11 | 3 | 2 |
| 3 | P1, reminder before due date | 10 | 3 | 3 |
| 4 | P2, early-pay discount | 10 | 2 | 3 |
| 5 | E2, retry failed card charges | 9 | 3 | 3 |
| 6 | P4, instant bank transfer | 9 | 3 | 1 |
| 7 to 9 | D2, D3, D4 | 9 | 2 | 3, 2, 2 |

Ranks 1 and 2 tie on total. D1 ranks first on feasibility (3 against 2). Ranks 3 and 4 tie on total. P1 ranks first on impact (3 against 2). Ideas 5 and 6 tie on total and impact. E2 ranks first on feasibility (3 against 1). The ideas at 7 to 9 are below the cut.

**Step 4: Detail the top five.**

- **D1, one-tap pay link.** Each reminder email carries a link that opens the payment screen with the amount already filled. Selected because it scores 3 on impact and feasibility. Assumption: at least one in four recipients who open a reminder will tap the link (illustrative threshold).
- **E1, predict late payers.** Flag invoices likely to be paid late, and send those clients an earlier reminder. Selected because it scores 3 on impact and 3 on differentiation. Assumption: a client's last six months of payment history predicts whether the next invoice is late. Test by checking that prediction against past invoices before any build.
- **P1, reminder three days before the due date.** Send one reminder three days before the due date, showing the amount and the date. Selected because it scores 3 on impact and feasibility. Assumption: a reminder before the due date brings payment forward more than one after it. Test with a split of reminder timing across a sample of invoices.
- **P2, early-pay discount.** Offer 2% off when the client pays within 5 days of sending. Selected because it scores 2 on impact and 3 on feasibility. Assumption: the discount brings payment forward by enough to pay for itself. Test the margin on three months of invoices before launch.
- **E2, retry failed card charges.** Retry a failed card payment automatically on day 2 and day 5 before the client is told. Selected because it scores 3 on impact and 3 on feasibility. Assumption: most card failures are temporary. Test by sorting the last 90 days of failure codes into temporary and permanent.

**Step 5: Output.** The filled template is below.

### 5. The filled output

```markdown
# Brainstorm: invoicing app late payments

**Mode:** existing-product. The app is live, and the request names its users and objective.

**Objective:** cut the median days from invoice sent to paid, from 31 to 24 days (both illustrative). **Target users:** all users of the app (default). **Desired outcome and baseline:** 24 days target, 31 days baseline (illustrative, replace with your own figure).

## All 15 ideas and scores

| # | Perspective | Idea | Align | Impact | Feas | Diff | Total |
|---|---|---|---|---|---|---|---|
| P1 | PM | Reminder three days before the due date | 3 | 3 | 3 | 1 | 10 |
| P2 | PM | Early-pay discount: 2% off if paid within 5 days | 3 | 2 | 3 | 2 | 10 |
| P3 | PM | Client payment-risk score on each invoice | 2 | 2 | 1 | 3 | 8 |
| P4 | PM | Instant bank transfer through a payment partner | 3 | 3 | 1 | 2 | 9 |
| P5 | PM | Prepaid annual plan with invoice credits | 2 | 1 | 3 | 1 | 7 |
| D1 | Designer | One-tap pay link in every reminder email | 3 | 3 | 3 | 2 | 11 |
| D2 | Designer | Invoice timeline showing views and opens | 2 | 2 | 3 | 2 | 9 |
| D3 | Designer | Pay-by-QR code on the printed invoice | 2 | 2 | 2 | 3 | 9 |
| D4 | Designer | Reminder wording suggestions | 3 | 2 | 2 | 2 | 9 |
| D5 | Designer | "Who owes me" dashboard | 2 | 1 | 3 | 1 | 7 |
| E1 | Engineer | Predict late payers, remind them earlier | 3 | 3 | 2 | 3 | 11 |
| E2 | Engineer | Retry failed card charges automatically | 2 | 3 | 3 | 1 | 9 |
| E3 | Engineer | Accounting-tool webhook for payment status | 2 | 2 | 2 | 1 | 7 |
| E4 | Engineer | Send-time tuning for reminders | 2 | 2 | 2 | 2 | 8 |
| E5 | Engineer | Open-banking balance check before due date | 2 | 2 | 1 | 3 | 8 |

Ranking rule used: total, then impact, then feasibility. Scale 1 to 3, equal weights (illustrative, to be agreed by the trio).

## Top five

### 1. One-tap pay link in reminders
- **Description:** Each reminder email carries a link that opens the payment screen with the amount filled in.
- **Why selected:** impact 3, feasibility 3.
- **Assumptions to validate:** at least one in four recipients who open a reminder taps the link (illustrative threshold).

### 2. Predict late payers
- **Description:** Flag invoices likely to be paid late, and send those clients an earlier reminder.
- **Why selected:** impact 3, differentiation 3.
- **Assumptions to validate:** six months of a client's payment history predicts the next invoice.

### 3. Reminder three days before the due date
- **Description:** One reminder, sent three days before the due date, shows the amount and the date.
- **Why selected:** impact 3, feasibility 3.
- **Assumptions to validate:** an earlier reminder brings payment forward more than a later one.

### 4. Early-pay discount
- **Description:** 2% off when the client pays within 5 days of sending.
- **Why selected:** feasibility 3, impact 2.
- **Assumptions to validate:** the discount brings payment forward enough to cover its cost.

### 5. Retry failed card charges
- **Description:** Retry a failed card payment on day 2 and day 5 before the client is told.
- **Why selected:** impact 3, feasibility 3.
- **Assumptions to validate:** most card failures are temporary.

## Gaps and unknowns

- The 31-day baseline and 24-day target are illustrative. Replace them with your own figures.
- No research files, personas or opportunity tree were given. The target segment is the default, all users.
- Feasibility scores are the trio's draft. The engineering lead should confirm them.
- The 2% discount cost has not been checked against margin.
- The 1 to 3 scale and equal weights are this skill's, not the team's. The trio should agree them.
- The opportunity solution tree has not been drawn.
```

## Example 2: new-product (short)

The company, the product and the numbers in this example are invented.

### 1. The prompt

> We are exploring a concept: parcel lockers for apartment blocks with no reception desk. We have no users yet. Brainstorm the first features.

### 2. Mode chosen

There are no users yet, and the request describes a concept. The rule in section 4 gives **new-product**. The PM accepts.

### 3. Questions (short answers)

- Concept: parcel lockers for apartment blocks with no reception desk.
- Target segment: residents of apartment blocks with 40 or more units.
- Desired outcome: (not asked at this depth; default used: no baseline, flagged as a gap) residents collect parcels without waiting in for a courier.
- Files: none.

### 4. Method applied

Step 2 produced 15 ideas, five from each perspective. Step 3 scores each idea on the three new-product criteria. Core value and speed to validate count double. Differentiation counts once. The maximum is 15 (3 x 2 + 3 x 2 + 3 x 1).

The three highest-scoring ideas:

| Idea | Core value (x2) | Speed to validate (x2) | Differentiation (x1) | Total |
|---|---|---|---|---|
| A. Pickup code sent by text when a parcel arrives | 3 | 3 | 2 | 6 + 6 + 2 = 14 |
| B. Landlord dashboard of locker fill levels | 2 | 3 | 3 | 4 + 6 + 3 = 13 |
| C. QR drop-off for any courier | 3 | 2 | 1 | 6 + 4 + 1 = 11 |

The other twelve ideas are scored the same way. They are left out of this example for length.

Step 4 for idea A: a parcel locker that sends the resident a pickup code by text. **Reason:** it solves the core problem (collection without waiting in) and can be tested with messages before any hardware is bought. **Assumption to test:** residents collect from a locker when a text gives them a code. Test with a two-week message test with 30 residents (illustrative sample).

### 5. The filled output (excerpt)

```markdown
# Brainstorm: parcel lockers for apartment blocks

**Mode:** new-product. No users yet, and the request describes a concept.

**Objective:** residents collect parcels without waiting in. **Target users:** residents of blocks with 40 or more units. **Desired outcome and baseline:** no baseline (gap).

## Top three of 15 scored ideas

| Idea | Core (x2) | Speed (x2) | Diff (x1) | Total |
|---|---|---|---|---|
| A. Pickup code sent by text | 3 | 3 | 2 | 14 |
| B. Landlord fill-level dashboard | 2 | 3 | 3 | 13 |
| C. QR drop-off for any courier | 3 | 2 | 1 | 11 |

## Top pick (A shown)

### 1. Pickup code by text
- **Description:** A locker sends the resident a one-time pickup code when a parcel arrives.
- **Why selected:** core value 3, speed to validate 3.
- **Assumptions to validate:** residents collect from a locker when a text gives them a code.

## Gaps and unknowns
- No market research or competitor review.
- No baseline for parcel collection.
- The double weights are this skill's reading. Confirm them.
- Twelve of the 15 scored ideas are not shown in this excerpt.
- No cost estimate for lockers or installation.
```

## Try it yourself

1. **Live product, sharp focus:** "Our fitness-class booking app has 12,000 monthly users. Members book classes and then do not turn up. Brainstorm ideas with our product trio."
2. **New concept:** "We are exploring a booking tool for home tutors who work across three apps. We have no users yet. Brainstorm the first features."
3. **Live product, show the working:** "Our payroll product has a churn problem among small employers. Our trio is stuck. Rank the ideas from each perspective and show your scores."
