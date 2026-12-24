# Data and queries for payback analysis

## 1. Minimum data shape

Two tables are enough.

**customers**

| Column | Meaning |
|---|---|
| customer_id | Unique identifier for the customer |
| created_date | The date the customer was created (cohort month 0 is this month) |
| product_path | The product the customer started with, and any product added later |
| channel | How the customer was acquired |
| market | The market the customer is in |

**events**

| Column | Meaning |
|---|---|
| customer_id | Links to the customers table |
| event_date | The date the cost or value happened |
| event_type | Either `cost` or `value` |
| amount | The amount in one currency, net of any refund or reversal |
| item | What the event was for (for example, verification, support contact, transfer fee, subscription charge) |

Rule: one row per event. Do not pre-sum events in the source, because the cohort month needs the event date.

## 2. Generic query template

This template uses ANSI SQL only, with no vendor functions. Replace the table and column names with your own. Check the cleaning rules in Step 4 of the skill before you run it.

```sql
-- Block 1: place every event in its cohort month.
-- Cohort month = months between the customer's creation month and the event's month.
WITH events_by_month AS (
  SELECT
    c.customer_id,
    c.product_path,
    c.channel,
    c.market,
    (EXTRACT(YEAR FROM e.event_date) - EXTRACT(YEAR FROM c.created_date)) * 12
      + (EXTRACT(MONTH FROM e.event_date) - EXTRACT(MONTH FROM c.created_date)) AS cohort_month,
    CASE WHEN e.event_type = 'cost'  THEN e.amount ELSE 0 END AS cost_amt,
    CASE WHEN e.event_type = 'value' THEN e.amount ELSE 0 END AS value_amt
  FROM events e
  JOIN customers c ON c.customer_id = e.customer_id
  WHERE e.amount IS NOT NULL                 -- cleaning rule (Step 4): drop rows with missing amounts
),

-- Block 2: sum cost and value per customer per cohort month.
-- Keep only the months inside the analysis window (here, months 0 to 18).
monthly AS (
  SELECT
    customer_id,
    product_path,
    channel,
    market,
    cohort_month,
    SUM(cost_amt)  AS cost_sum,
    SUM(value_amt) AS value_sum
  FROM events_by_month
  WHERE cohort_month BETWEEN 0 AND 18
  GROUP BY customer_id, product_path, channel, market, cohort_month
),

-- Block 3: cumulative net per customer, using a running window total.
-- Months with no events are not in this table. They do not change the running total,
-- so the first row with cum_net >= 0 is always an event month.
cumulative AS (
  SELECT
    customer_id,
    product_path,
    channel,
    market,
    cohort_month,
    SUM(value_sum - cost_sum) OVER (
      PARTITION BY customer_id
      ORDER BY cohort_month
      ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS cum_net
  FROM monthly
),

-- Block 4: payback month per customer.
-- The earliest cohort month with cumulative net zero or above. Customers with no such row never pay back.
payback AS (
  SELECT
    customer_id,
    MIN(cohort_month) AS payback_month
  FROM cumulative
  WHERE cum_net >= 0
  GROUP BY customer_id
)

-- Block 5: summarise by segment. Customers with no payback row are counted as never paid back.
SELECT
  c.product_path,
  COUNT(*)                                                            AS customers,
  COUNT(p.payback_month)                                              AS paid_back,
  SUM(CASE WHEN p.payback_month IS NULL THEN 1 ELSE 0 END)            AS never_paid_back,
  SUM(CASE WHEN p.payback_month <= 3  THEN 1 ELSE 0 END) * 1.0 / COUNT(*) AS share_by_3,
  SUM(CASE WHEN p.payback_month <= 6  THEN 1 ELSE 0 END) * 1.0 / COUNT(*) AS share_by_6,
  SUM(CASE WHEN p.payback_month <= 12 THEN 1 ELSE 0 END) * 1.0 / COUNT(*) AS share_by_12
FROM customers c
LEFT JOIN payback p ON p.customer_id = c.customer_id
GROUP BY c.product_path;
-- Median payback month: take the payback_month column for customers with a value,
-- and compute the median in your analysis tool. Do not average it.
```

Notes:
- Block 1 assumes customers were created on or after the start of the data. Customers created before the cost feed starts have an unknown cost, not a zero cost. Handle them with the rules in Step 4 of the skill before you run the query, because a customer with no cost rows shows payback at month 0.
- Block 2 applies the analysis window. Customers need at least that much history, or their never-paid-back share is understated.
- Block 3 uses a window function. If your engine does not support it, use the spreadsheet method in section 3.

## 3. Spreadsheet method (no SQL)

Use this when the team has no query access. Build one row per customer per cohort month, with only months that have events.

| Column | How to fill it |
|---|---|
| customer_id | Copy from the customer list |
| cohort_month | Months between the creation month and the event month |
| cost_in_month | Sum of cost events for that customer and month |
| value_in_month | Sum of value events for that customer and month |
| cumulative_net | The row's cumulative net: the previous row's cumulative net, plus value_in_month, minus cost_in_month. The first row for a customer starts from zero. |
| paid_back_flag | Yes when cumulative_net is zero or above, otherwise no |
| payback_month | The smallest cohort_month where paid_back_flag is yes, for that customer |

Sort the rows by customer, then by cohort month, before you build the cumulative column. For each customer, take the smallest cohort_month among the rows where paid_back_flag is yes. Leave the payback month blank when there is no such row. Then count customers by segment, and count the non-blank payback months to get the share that paid back.

## 4. Where the data usually lives

Describe these to the PM in general terms. Name the systems your team actually uses in the stack profile, not here.

- Billing or ledger: value events (charges, fees, subscriptions), and refunds.
- Marketing spend: paid acquisition cost, by channel and by month.
- Support contact log: contacts with a customer ID, date and reason.
- Verification or setup provider invoices: per-customer checks and setup costs, with the date of each check.
- Product event log: the actions that show a customer is using the product, used to define testers and loyal customers.
