# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The 40/30/20/10 rating split and the 2 percentage point tolerance are illustrative. Replace them with the team's own figures.

Archetype: a home-goods retailer's app team needs a feedback inbox for its test environment. The screen shows feedback with a rating and a category, and the team needs the same data on every test run.

## 1. The prompt

> We are testing the feedback inbox screen. Make me 500 rows of customer feedback for the test environment. The rating mix and the category rules are in the spec. I need it to repeat on every run.

## 2. Depth offered and chosen

The use is test data that must repeat across runs and carries business constraints. The picking rule in section 4 points to **Standard**. The agent recommends it, and the PM agrees.

## 3. Questions

| # | Question | Answer |
|---|---|---|
| Q1 | What product and feature, and what kind of data? | Home-goods app, feedback inbox screen, customer feedback. |
| Q2 | Which columns? | The eight columns in the example specification. |
| Q3 | How many rows? (Given in the prompt, so not asked at this depth.) | 500. |
| Q4 | Which format? | CSV, plus the Python script that makes it. |
| Q5 | Which business rules? | The rating mix, the two category rules, and example domains only for email. |

Q3 was answered in the prompt, so the default of 100 does not apply.

## 4. Method applied

**Columns and rules.** Customer feedback, 8 columns, 500 rows, seed 42. Date anchor: 2026-11-30, a fixed date so the data repeats on every run. Feedback dates fall in the 90 days before the anchor.

**Format.** CSV, and a Python script.

**Edge rows.** Six of the 500 rows are labelled boundary rows, all inside the rules: the longest text, the shortest text, a date on the anchor, a date 89 days before it, a rating 1 Bug and a rating 5 Praise. They are drawn from the same quota list, so the split is unchanged.

**Parent before child.** There is one table and no parent, so there are no orphan rows to check.

**Exact split with a quota draw.** Ratings are the driver column. Targets for 500 rows (the 40/30/20/10 split is illustrative):

| Rating | Target share | Target rows |
|---|---|---|
| 5-star | 40% | 200 |
| 4-star | 30% | 150 |
| 3-star | 20% | 100 |
| 1 to 2 star | 10% | 50 |
| Total | 100% | 500 |

The quota list holds exactly 200, 150, 100 and 50 values, shuffled with seed 42, so the realised counts equal the targets. Sum: 200 + 150 + 100 + 50 = 500.

**Correlated column.** Category is drawn per row from the values the rating allows: Bug for ratings 1 to 3, Feature Request for ratings 3 to 5, Complaint and Praise as the spec allows. No exact category counts are targeted, so only the rules are checked. Realised counts: Bug 118, Feature Request 92, Complaint 152, Praise 138. Sum: 118 + 92 + 152 + 138 = 500.

**Validate.** Realised shares against target:

| Rating | Target | Realised | Difference | Pass |
|---|---|---|---|---|
| 5-star | 40.0% | 40.0% (200) | 0.0 | Yes |
| 4-star | 30.0% | 30.0% (150) | 0.0 | Yes |
| 3-star | 20.0% | 20.0% (100) | 0.0 | Yes |
| 1 to 2 star | 10.0% | 10.0% (50) | 0.0 | Yes |

The quota draw hits the split exactly, so the 2 point tolerance is not needed and no rerun is made.

Rule checks:

| Check | Target | Result | Pass |
|---|---|---|---|
| Row count | 500 | 500 | Yes |
| Bug rows rated 4 or 5 | 0 | 0 | Yes |
| Feature requests rated 1 or 2 | 0 | 0 | Yes |
| Emails on example domains | 500 of 500 | 500 of 500 | Yes |
| Duplicate feedback_id | 0 | 0 | Yes |
| Edge rows present | 6 | 6 | Yes |

Every bug row falls in ratings 1 to 3, and every feature request falls in ratings 3 to 5, because the category is drawn only from the values the rating allows.

## 5. The filled output template

Sample of the first three rows (fake values only):

```
feedback_id,customer_name,email,feedback_date,rating,category,text,product
F0001,Test User 001,[example-domain email 001],2026-10-05,5,Praise,Easy to order and fast delivery,home
F0002,Test User 002,[example-domain email 002],2026-09-18,2,Complaint,Late delivery twice this month,clothing
F0003,Test User 003,[example-domain email 003],2026-11-02,3,Bug,Filter resets when I go back,electronics
```

```markdown
# Dummy dataset: Feedback inbox test set

**Product:** Home-goods app, feedback inbox screen
**Rows:** 500. **Seed:** 42. **Anchor date:** 2026-11-30.
**Format:** CSV, plus a Python script that makes it
**Columns:** feedback_id (text), customer_name (text), email (text), feedback_date (date, last 90 days), rating (integer 1 to 5), category (Bug, Feature Request, Complaint, Praise), text (text, 20 phrases), product (electronics, clothing, home)
**Constraints applied:** rating split 40/30/20/10, illustrative (check: quota draw, realised split equals the target); Bug only with ratings 1 to 3 (check: 0 breaks); Feature Request only with ratings 3 to 5 (check: 0 breaks); example domains only (check: 500 of 500)
**Validation:** 500 rows; 0 empty values; 0 rule breaks; 6 edge rows; splits 40.0%, 30.0%, 20.0%, 10.0%
**Quick start:** Run the script with Python 3, then load the CSV into the test database with your usual import tool.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Rating split | 40% 5-star, 30% 4-star, 20% 3-star, 10% 1-2 star | Placeholder ⚠ |
| Split tolerance | Within 2 points of target | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The spec sets no rating rule for Complaint or Praise, so either can land on any rating. Add rules (for example Praise only on 4 or 5) if the screen shows them side by side.
- The text column uses 20 phrases (illustrative), plus two edge-length entries, not real feedback. Replace them with the team's own sample comments if the screen needs realistic lengths.
- The 2 point tolerance applies only to columns drawn per row. It is illustrative. Replace it with the team's figure.
- Seed 42 is the default. Confirm it is the one the team wants.
- Standard depth was chosen, so no SQL INSERT statements and no separate validation report were made.
- Dates are built from the fixed anchor date 2026-11-30, so every run gives the same dates. Move the anchor if the screen needs fresher dates.
- JSON was not made. Ask if the screen loads JSON.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick demo:** "I need 50 fake user profiles for a demo. CSV, please."
2. **Repeatable test data:** "Generate 2,000 payment transactions for our test environment with a fixed seed. Amounts in cents. A refund must never be more than the original payment."
3. **Full pack for a database load:** "Make 10,000 loan applications as SQL inserts, with a validation report and a quick start. Every approved application needs a matching customer row."
