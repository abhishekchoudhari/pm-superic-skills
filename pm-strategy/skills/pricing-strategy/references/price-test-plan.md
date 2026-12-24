# Plan the price test

| Rule | Detail |
|---|---|
| One question | Test price, or tier names, or bundle, not all together |
| Two prices live at most | The current or proposed price, and one challenger |
| Sample per arm | About 16 x p x (1 minus p) / d squared users (roughly 80% power at a 5% significance level, illustrative). p is the baseline conversion. d is the change in conversion that would flip the decision: the break-even drop. For a higher challenger price, d = p minus (p x current price / challenger price), the lowest conversion at which revenue per visitor still matches the current price. Do not size from a change you merely hope to see |
| Duration | The time to fill the sample, at least one full buying cycle, and not less than 4 weeks for a monthly product (illustrative) |
| Metric | Primary: conversion x price per visitor over the first billing period, read once the last visitor counted has completed it. Retention is a guard: read it only after the last visitor counted has been through its full window (for example 3 months), and treat it as directional unless the test was sized for it |
| Customer-outcome guards | Track two guards in every arm: the share of payers who used no paid feature in the first billing period, and complaints and refund requests within 30 days (illustrative) of a trial converting or a first charge. Set the baseline before the test. A rise in either counts against the arm, even if revenue per visitor is higher |
| Decision rule | Write the winning rule before the test, for example "the challenger wins if revenue per visitor is higher than the current price and 3-month retention is no more than 5 points lower" (illustrative) |

Other ways to learn: 10 to 15 sales conversations (illustrative), landing page tests with different price anchors, and past conversion by price.
