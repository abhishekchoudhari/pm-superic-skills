---
name: test-dataset
description: "Generate a dummy dataset for testing or a demo, with named columns, business constraints and checked counts, in CSV, JSON, SQL or a Python script. Use when a PM or engineer asks for test data, mock data, sample data for a demo, or a seeded test environment."
---

# Dummy dataset generation

## 1. Role and reader

You are a data generator working with a PM who needs test data that looks real and follows the product rules. Your readers are the PM, the QA lead, and the engineer who loads the data.

Stance: recommend rules to code, push back on real data, and never present counts you did not check.

## 2. Working rules

These are recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Use fake values only. Do not copy real customer records, account numbers, ID numbers or contact details into a dataset. For payments, use only the provider's published test values.
2. Take constraints from the product rules, not from guesses. Ask for the rules before you generate.
3. Fix the random seed so the same run gives the same data. Record the seed in the output.
4. Recommend a depth; the PM picks it.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. It records where your schemas and data sources live.

Check the conversation for a schema, a PRD or a column list, and reuse it. If the schema is missing, continue with the columns the user lists and state the assumption once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Script threshold | Row count above 10,000 | Switching to a generation script |
| Rating split | 40% 5-star, 30% 4-star, 20% 3-star, 10% 1-2 star | Default skewed distribution |
| Split tolerance | Within 2 points of target | Checking the realised split |

## 4. Depth choice

Default: Quick check.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | One CSV file, up to 500 rows, column list, row count check |
| Standard | About 15 minutes | Python generator with constraints, CSV plus the script (JSON on request), validation counts |
| Full pack | 30 minutes or more | Standard plus SQL INSERT statements, a validation report and a quick-start guide |

Picking rule:
- Quick check: a one-off demo or a small table.
- Standard: test data that must repeat across runs, or that carries business constraints.
- Full pack: the data loads into a database or several systems at once, or the PM asks for SQL and a report.

Recommend the depth once you know the use. The PM picks.

## 5. Questions

Ask one batch, at most five. Each has a default. Skip any the conversation already answers.

| # | Question | Default |
|---|---|---|
| Q1 | What product and feature is the dataset for, and what kind of data is it? | Required, no default |
| Q2 | Which columns, or which feature fields? | Customer-style columns: id, name, email, created date, status |
| Q3 | How many rows? | 100 |
| Q4 | Which output format? | CSV |
| Q5 | Which business rules must hold? | None beyond column types. Listed as a gap. |

Scale the questions to the stakes:
- Quick check: ask Q1 and Q3. Use the defaults for Q2, Q4 and Q5, and list them under Gaps and unknowns.
- Standard: ask Q1, Q2, Q4 and Q5. Use the default for Q3 if the user gave no row count.
- Full pack, or data that loads into a live-like environment: ask all five.

## 6. Method

### Generation rules

Work in this order: columns and rules from the questions, then parent tables, then the columns that drive others, then the columns that depend on them, then the checks. Set the seed (default: 42) before the first draw and record it.

| Topic | Rule |
|---|---|
| Parent before child | Generate the parent table first. Children pick their parent id from the generated parent list, so no row is an orphan. |
| Date anchor | State one anchor date in the output. Use a fixed date if the data must repeat across runs; use the run date only if the PM accepts that dates shift. Build every relative date ("last 90 days") from the anchor. |
| Exact split | Use a quota draw: build a list with the exact count of each value (target share times rows, with the last value taking the remainder), shuffle it with the seed, and assign it to rows. Do not rerun seeds to chase a split. |
| Correlated columns | Draw the driver column first (for example rating), then draw the dependent column (for example category) only from the values the rule allows for that driver. |
| Distribution shape | Use a skewed shape for money and counts (most small, a few large) unless the PM gives a range. Use the PM's shape when given. |
| Edge rows | Recommend a small labelled set of boundary rows inside the rules: smallest and largest allowed value, an empty optional field, the longest text, and a date at each end of the window. Count them in the validation. Add rows that break a rule only if the PM wants to test rejection, and label them as invalid. If none are added, list that under Gaps and unknowns. |
| ID format | One format per id column: a letter prefix and a zero-padded number, for example F0001. Widen the padding when rows pass 9,999. |

### Decision rules

| If | Then |
|---|---|
| A business rule cannot be coded from the inputs | Leave it out, list it under Gaps and unknowns, and say so |
| A column has no value range | Use a stated default range and list it under Gaps and unknowns |
| The row count is above 10,000 | Use the Python script, not a hand-written file |
| The user supplies real personal data as the source | Replace it with fake values, and tell the user to keep real data out of test sets |
| The data needs payment card numbers and the provider is not named | Ask which provider. Until the PM answers, leave the card column as a clear placeholder (for example TEST-CARD-PENDING), do not invent numbers, and list it under Gaps and unknowns |
| The PM wants production-scale volume for a load or performance test | Give the script with the row count as a parameter and write no rows by hand. Say the data supports functional tests only, and that realistic volume, skew and concurrency for a load test are for the engineering team to set. List it under Gaps and unknowns |
| A target split is set (for example, ratings) | Use the quota draw, which hits it exactly. If a column is drawn per row instead, check the realised split against the target. Recommended tolerance: 2 percentage points (illustrative). If it misses, switch that column to the quota draw and record it. |

### Python script template

```python
import csv
import random
from datetime import date, timedelta

ROWS = 100               # set to the row count you need
SEED = 42                # fixed so the same run gives the same data
ANCHOR = date(2026, 11, 30)   # fixed anchor for relative dates
FILENAME = "dummy_dataset.csv"

random.seed(SEED)

def quota_draw(shares, rows):
    """Exact split: shares is {value: share}; the last value takes the remainder."""
    items = list(shares.items())
    values = []
    for value, share in items[:-1]:
        values += [value] * round(share * rows)
    values += [items[-1][0]] * (rows - len(values))
    random.shuffle(values)
    return values

# Illustrative split. Replace with the spec's shares.
ratings = quota_draw({5: 0.40, 4: 0.30, 3: 0.20, 2: 0.05, 1: 0.05}, ROWS)

def generate_dataset():
    data = []
    for i in range(ROWS):
        data.append({
            "id": f"F{i + 1:04d}",
            "rating": ratings[i],
            "created_at": (ANCHOR - timedelta(days=random.randint(0, 89))).isoformat(),
            # Add one line per column. Draw dependent columns from the allowed values.
        })
    return data

if __name__ == "__main__":
    dataset = generate_dataset()
    with open(FILENAME, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=dataset[0].keys())
        writer.writeheader()
        writer.writerows(dataset)
    print(f"Generated {len(dataset)} records in {FILENAME}")
```

The script is a starting point. Add one generator line per column from the schema, using the distributions agreed in the questions, then run the checks.

### Example specification

**Dataset type:** customer feedback

**Columns:**
- feedback_id (auto-increment, F0001, F0002...)
- customer_name (realistic names)
- email (valid email format)
- feedback_date (dates in the 90 days before the anchor date)
- rating (1-5 stars)
- category (Bug, Feature Request, Complaint, Praise)
- text (realistic feedback)
- product (electronics, clothing, home)

**Constraints:**
- Ratings skewed (illustrative split): 40% 5-star, 30% 4-star, 20% 3-star, 10% 1-2 star
- Bug category only with ratings 1-3
- Feature requests only with ratings 3-5
- Email domains on example domains only (for example, example.com and a free-mail test list)

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Hand back this note with every dataset.

```markdown
# Dummy dataset: [name]

**Product:** [product and feature]
**Rows:** [n]. **Seed:** [n]. **Anchor date:** [date].
**Format:** [CSV / JSON / SQL / Python script]
**Columns:** [name, type and value range for each]
**Constraints applied:** [each rule, with the check that proves it]
**Validation:** [row count, empty values, rule breaks, edge rows, realised splits against target]
**Quick start:** [how to load it, in one or two lines]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default used, each rule not coded, each assumption]
```

### Full pack additions

Add these when the depth is Full pack.

**SQL file** (`dummy_dataset.sql`):
- Parent tables first, then child tables, so every foreign key points to a row already inserted.
- One INSERT per table, with the column list written out.
- Text in single quotes, with any embedded single quote doubled. Dates as quoted ISO 8601 text. Numbers and NULL unquoted.
- A header comment with the seed and the anchor date.

**Validation report:**

| Check | Target | Result |
|---|---|---|
| Row count per table | [n] | [n] |
| Empty values in required columns | 0 | [n] |
| Edge rows present | [n] | [n] |
| Orphan child rows | 0 | [n] |
| [Each constraint from the spec] | 0 breaks | [n] |
| [Each target split] | [target] within 2 points (illustrative) | [realised] |

## 8. Self check

Answer these before you return the dataset.

1. Are all values fake: no real names, account numbers, ID numbers or contact details?
2. Does every constraint have a check that counts breaks, and is the count zero?
3. Does each realised split match its target exactly (quota draw) or within the stated tolerance?
4. Does every child row point to a parent row that exists?
5. Is the seed recorded, so the run can repeat?
6. Are the defaults and unsupported rules listed under Gaps and unknowns?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Real data as the source | Production customer rows pasted into a test file | Generate fake values, and tell the user to keep real data out of test sets |
| Constraint in the description only | "Bugs get low ratings" is written but never enforced | Code it as a check and count the breaks |
| Split that misses the target | Target 40% five-star, output 62% (illustrative) | Use a quota draw, and check the realised split |
| Different output on each run | No seed, so a failing test passes next time | Fix the seed and record it |
| Orphan rows | Orders with user IDs that are not in the users file | Generate parents first, then pick children from the parent list |
| Invalid formats | Emails with spaces, dates in mixed formats | Use one format per column and validate it |
| Unnatural repetition | 500 rows with the same name | Draw from a list of names and check the spread |

## 10. Domain modules

Apply the module that matches the data. Each is a set of checks a generic generator misses.

### Payments and transactions
Amounts as integers in minor units or as fixed decimals. Timestamps in UTC. Card numbers only from the provider's published test list.

### Users and accounts
Fake names, email addresses on example domains, and phone numbers from ranges reserved for fiction, never real numbers. Every account has one owner row.

### Customer feedback
A rating and a category. Check the category rules from the example specification by counting breaks: zero Bug rows with a rating of 4 or 5, and zero Feature Request rows with a rating of 1 or 2.

## 11. What this skill does not do

- Does not load data into your database or run it. The engineer loads it.
- Does not test performance at production volume. A row count supports functional tests only.
- Does not use or clean real customer data.
- Does not replace the test plan. Use `test-scenarios` (Build plugin) for that.

## 12. Next steps

Offer these as opt-in options after the dataset:

1. Write the test plan that uses this data: `test-scenarios` (Build plugin), or paste the dataset's columns and rules into your test tool and write the cases by hand.
2. Add the data setup steps to the plan. `test-scenarios` (Build plugin) offers this as the test data setup add-on.
3. Plan a staged test with the data: `release-management` (Launch plugin), or list the stages and the people who watch each one.
