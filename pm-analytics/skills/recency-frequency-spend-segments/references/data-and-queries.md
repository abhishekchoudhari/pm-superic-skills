# Data and queries

## 1. Data shape

One table of actions, one row per action:

| Column | Meaning |
|---|---|
| customer_id | Stable customer identifier |
| action_date | Date of the action |
| action_value | Value of the action in the monetary measure (0 if there is no value) |

If your data has more than one action type, filter to the action chosen in `choosing-the-action.md` before running anything below.

## 2. Generic ANSI SQL template

Parameters: `:snapshot_date` (the snapshot date) and `:cycle_days` (the natural usage cycle in days, default 90, illustrative).

Date arithmetic differs by SQL dialect. The template uses `INTERVAL` and date subtraction in the ANSI form. Replace them with your dialect's functions if needed. The logic does not change.

```sql
-- Block 1: actions in the 12-month look-back window
WITH in_window AS (
  SELECT customer_id, action_date, action_value
  FROM actions
  WHERE action_date >  :snapshot_date - INTERVAL '12' MONTH   -- look-back window
    AND action_date <= :snapshot_date
),

-- Block 2: raw recency, frequency and monetary per customer
rfm_raw AS (
  SELECT
    customer_id,
    CAST(:snapshot_date AS DATE) - CAST(MAX(action_date) AS DATE) AS recency_days,  -- days since last action
    COUNT(*)          AS frequency,                                                 -- actions in window
    SUM(action_value) AS monetary                                                   -- total value in window
  FROM in_window
  GROUP BY customer_id
),

-- Block 3: recency and monetary scores (1 to 4, equal customer groups)
rfm_scored_rm AS (
  SELECT
    customer_id, recency_days, frequency, monetary,
    -- Oldest quartile gets 1 and the most recent quartile gets 4, because the largest day counts come first
    NTILE(4) OVER (ORDER BY recency_days DESC) AS r_score,
    -- Lowest value quartile gets 1 and the highest gets 4
    NTILE(4) OVER (ORDER BY monetary ASC)      AS m_score
  FROM rfm_raw
),

-- Block 4: share of customers with exactly one action (drives the frequency rule in Step 2)
one_action_share AS (
  SELECT
    CAST(SUM(CASE WHEN frequency = 1 THEN 1 ELSE 0 END) AS DECIMAL(18,4)) / COUNT(*) AS share
  FROM rfm_scored_rm
),

-- Block 5: frequency groups for customers with two or more actions (three equal groups scored 2, 3, 4)
freq_multi AS (
  SELECT customer_id,
         NTILE(3) OVER (ORDER BY frequency) + 1 AS f_multi
  FROM rfm_scored_rm
  WHERE frequency > 1
),

-- Block 6: four equal frequency groups, used when the one-action share is 25% or less
freq_quartile AS (
  SELECT customer_id,
         NTILE(4) OVER (ORDER BY frequency) AS f_quartile
  FROM rfm_scored_rm
),

-- Block 6b: fixed cut points, an alternative to NTILE in Blocks 5 and 6.
-- Use it when the same frequency must get the same score in every run (movement tracking, or several markets).
-- The cut points are illustrative. Set them once from your own frequency spread and keep them unchanged.
freq_fixed AS (
  SELECT customer_id,
         CASE
           WHEN frequency = 1             THEN 1  -- one action
           WHEN frequency BETWEEN 2 AND 3 THEN 2
           WHEN frequency BETWEEN 4 AND 6 THEN 3
           ELSE 4                                 -- seven or more
         END AS f_fixed
  FROM rfm_scored_rm
),

-- Block 7: final frequency score (F), following the Step 2 rule
rfm AS (
  SELECT
    r.customer_id, r.recency_days, r.frequency, r.monetary, r.r_score, r.m_score,
    CASE
      WHEN s.share > 0.25 AND r.frequency = 1 THEN 1          -- one-action rule
      WHEN s.share > 0.25                     THEN m.f_multi  -- groups 2, 3, 4
      ELSE q.f_quartile                                        -- four equal groups
    END AS f_score
  FROM rfm_scored_rm r
  CROSS JOIN one_action_share s
  LEFT JOIN freq_multi   m ON m.customer_id = r.customer_id
  LEFT JOIN freq_quartile q ON q.customer_id = r.customer_id
),

-- Block 8: gaps between consecutive actions in the last 24 months (for the infrequent flag)
gaps AS (
  SELECT
    customer_id,
    action_date - LAG(action_date) OVER (PARTITION BY customer_id ORDER BY action_date) AS gap_days
  FROM actions
  WHERE action_date >  :snapshot_date - INTERVAL '24' MONTH
    AND action_date <= :snapshot_date
),

-- Block 9: action count in the 24-month window, one row per customer
actions_24 AS (
  SELECT customer_id, COUNT(*) AS actions_24m   -- includes the first action in the window
  FROM actions
  WHERE action_date >  :snapshot_date - INTERVAL '24' MONTH
    AND action_date <= :snapshot_date
  GROUP BY customer_id
),

-- Block 10: gap statistics per customer (customers with at least one gap)
gap_summary AS (
  SELECT
    customer_id,
    MIN(gap_days) AS min_gap,   -- shortest gap
    AVG(gap_days) AS avg_gap    -- their usual gap
  FROM gaps
  WHERE gap_days IS NOT NULL
  GROUP BY customer_id
),

-- Block 11: infrequent flag (Step 3 of SKILL.md). Customers with one action have no gap, so they are never flagged.
flagged AS (
  SELECT
    a.customer_id,
    g.avg_gap,
    CASE
      WHEN a.actions_24m >= 3 AND g.min_gap > :cycle_days THEN 1 ELSE 0
    END AS is_infrequent
  FROM actions_24 a
  LEFT JOIN gap_summary g ON g.customer_id = a.customer_id
),

-- Block 12: segment name and volume band, in the exact order of Step 4
segment_rows AS (
  SELECT
    rfm.customer_id,
    rfm.monetary,
    rfm.m_score,
    CASE
      -- Step 0: infrequent and within their own usual gap (days since last action within 1.5 times their average gap)
      WHEN f.is_infrequent = 1 AND rfm.recency_days <= 1.5 * f.avg_gap THEN 'Infrequent, healthy'  -- 1.5 is illustrative tolerance
      WHEN rfm.f_score = 1 AND rfm.r_score = 4                   THEN 'Recent'
      WHEN rfm.f_score = 1 AND rfm.r_score = 3                   THEN 'Recent dormant'
      WHEN rfm.f_score = 1 AND rfm.r_score <= 2                  THEN 'Testers'
      WHEN rfm.r_score = 4 AND rfm.f_score = 4                   THEN 'Champions'
      WHEN rfm.r_score >= 3                                      THEN 'Potential champions'
      WHEN rfm.r_score = 2 AND rfm.f_score >= 3                  THEN 'At risk'
      ELSE 'Lost'
    END AS segment,
    CASE WHEN rfm.m_score >= 3 THEN 'High volume' ELSE 'Low volume' END AS volume
  FROM rfm
  LEFT JOIN flagged f ON f.customer_id = rfm.customer_id
),

-- Block 13: counts and shares by segment and volume band
summary AS (
  SELECT
    segment,
    volume,
    COUNT(*)      AS customers,
    SUM(monetary) AS total_value
  FROM segment_rows
  GROUP BY segment, volume
)
SELECT
  segment,
  volume,
  customers,
  customers * 1.0   / SUM(customers)   OVER () AS share_of_customers,
  total_value * 1.0 / SUM(total_value) OVER () AS share_of_value
FROM summary
ORDER BY segment, volume;
```

Notes for the run:

- Check that the customer counts add up to the number of customers in scope. If they do not, a customer is in two segments or in none.
- The "Infrequent, healthy" rule needs `avg_gap` for customers with at least two gaps. A customer with three actions has two gaps, so the average is defined.
- Customers with one action have no gap, so they are never infrequent. That is correct.
- Blocks 8 and 9 are separate on purpose: the gap statistics use only the gaps inside the 24-month window, and the action count uses every action in that window.
- Fixed cut points (Block 6b) versus NTILE: NTILE re-cuts the groups on every run, so the same number of actions can score differently in two runs. Use the fixed variant when runs must be compared. Use NTILE for a one-off snapshot where equal-size groups matter. To use the fixed variant, join `freq_fixed` in Block 7 and set `f_score` to `f_fixed` for every customer. Blocks 5 and 6 are then not needed.

## 3. Spreadsheet method (no SQL)

For teams without SQL, use this method in a spreadsheet with one row per customer.

1. Build one row per customer with three columns: days since last action, count of actions, total value.
2. Score recency: sort by days since last action, largest first. Split into four equal blocks of rows. The first block scores 1 and the last block scores 4.
3. Score monetary: sort by total value, smallest first. Split into four equal blocks. The first block scores 1 and the last block scores 4.
4. Score frequency: count the customers with exactly one action. If that is more than 25% of the customers, give those customers F = 1. Sort the rest by count, smallest first, and split into three equal blocks scored 2, 3 and 4. If it is 25% or less, sort everyone and split into four equal blocks.
5. Infrequent flag: for each customer, check three actions in the last 24 months and every gap longer than the cycle. Mark the ones that also pass the healthy test.
6. Name the segment with a nested IF in the order of Step 4 of SKILL.md. The first true condition wins.
7. Count the rows per segment and sum the value per segment. Divide each by the total to get the shares.

Check the total row count against the customers in scope before you read any segment.

## 4. Quarter on quarter

Run the same query at two snapshot dates, the current one and the one a quarter earlier. Keep the rules and the cycle the same for both runs.

Join the two results on customer id, then count the pairs:

```sql
-- prev_seg and cur_seg are the segment_rows output from the two runs
SELECT
  COALESCE(p.segment, 'New')  AS last_quarter,
  COALESCE(c.segment, 'Gone') AS this_quarter,
  COUNT(*)                    AS customers
FROM cur_seg c
FULL OUTER JOIN prev_seg p ON p.customer_id = c.customer_id
GROUP BY COALESCE(p.segment, 'New'), COALESCE(c.segment, 'Gone')
ORDER BY last_quarter, this_quarter;
```

Check that the row totals for each last quarter segment equal that segment's count in the previous run, and that the column totals equal this quarter's counts. Gone is the column for customers in last quarter's run with no segment this quarter. Enter 0 if there are none, and say so. Then take the three biggest flows, leaving out customers who stayed in the same segment.
