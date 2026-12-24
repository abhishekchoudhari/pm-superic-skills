---
description: Use when you need test data for development, a demo, or a prototype. Generates realistic dummy datasets as CSV, JSON, SQL inserts, or a Python script.
argument-hint: "<description of the data you need>"
---

# /pm-build:generate-data: Test Data Generator

Build believable dummy datasets for development, testing, demos or prototypes. You get files ready to use, in the format you choose.

## Invocation

```
/pm-build:generate-data 1000 users with names, emails, plan tier, signup date, and activity score
/pm-build:generate-data E-commerce orders dataset: products, customers, timestamps, amounts
/pm-build:generate-data Sample data matching this schema: [paste table definition]
```

## Workflow

### Step 1: Define the Dataset

Send one batch of at most five questions, each with a default. A quick check asks only the first and third.
- Which product and feature is the data for, and what kind of data is it? (required, no default)
- Which columns? (default: id, name, email, created date, status)
- How many rows? (default: 100)
- Which output format? (default: CSV)
- Which business rules must hold, such as unique emails, dates in order, or a split like 80% on the free plan? (default: none, listed as a gap)

### Step 2: Generate the Data

Run the **test-dataset** skill (Build plugin):

- Choose the depth. Default: Quick check (one CSV, up to 500 rows). Recommend Standard (a Python generator plus the CSV, with validation counts) when the data must repeat across runs or follow business rules. Recommend Full pack (adds a SQL INSERT file, a validation report and a quick-start guide) when the data loads into a database or several systems. The PM picks.
- Fix a seed (default 42) and one anchor date, and write both down
- Make the values look real, not like random strings: believable names, valid email formats, plausible dates
- Keep the constraints: unique IDs, foreign keys that resolve, dates in the right order
- Apply any distributions the PM gave
- Execute the script and write the output file

### Step 3: Deliver

Return the data in the format asked for, or ask which one:
- **CSV**: the most common, and it opens anywhere
- **JSON**: for API testing or front-end work
- **SQL INSERT**: for filling a test database
- **Python script**: for repeatable generation that the user can edit and re-run

```
# Dummy dataset: [name]

**Product:** [product and feature]
**Rows:** [n]. **Seed:** [n]. **Anchor date:** [date].
**Format:** [CSV / JSON / SQL / Python script]
**Columns:** [name, type and value range for each]
**Constraints applied:** [each rule, with the check that proves it]
**Validation:** [row count, empty values, rule breaks, edge rows, realised splits against target]
**Quick start:** [how to load it, in one or two lines]

## Gaps and unknowns
- [each default used, each rule not coded, each assumption]
```

Save the data file in the user's workspace. At Standard depth and above, save the generator script there too.

### Step 4: Offer Follow-ups

- More columns, or a larger dataset
- Related tables, for example orders that belong to these users
- Test scenarios that use this data: `test-scenarios` (Build plugin)
- SQL queries to analyse the dataset: `sql-queries` (Analytics plugin)

## Notes

- Include the generator script at Standard depth and above so the user can regenerate with other settings. At Quick check, give the CSV only
- A demo dataset should tell a story, such as a seasonal trend, a retention problem or a group of power users
- Keep cardinality believable: 1000 users do not live in 1000 different cities
- For money, use realistic price shapes with many small values and few large ones, not a flat random spread
- Use no real personal data. Every name and identifier is fake, and email addresses use example domains such as example.com

If the Analytics plugin is not installed: `/plugin install pm-analytics@pm-superic-skills`, or paste what you have.
