# Credit repayment, trust ladder and economics detail

Detail for credit product design: the trust ladder of products, the collection rail options, the pre-delinquency nudge cadence, the instalment example and a worked profit check. Every figure, tenure and timing is illustrative. Replace each with your own figure. Each rung of the trust ladder produces the data that underwrites the next. Replace the nudge wording with your approved copy. Step numbers in this file refer to the steps of the parent skill.

## Trust ladder

Trust ladder: each rung produces the data that underwrites the next. Tenures are illustrative.

| Rung | Product | Data it generates | Minimum tenure before next rung (illustrative) |
|---|---|---|---|
| 1 | Everyday account and payments | Spending frequency, merchant categories, income timing | 6 months |
| 2 | Savings | Income level, savings rate, balance behaviour | 6 months |
| 3 | Credit line, small limit | Repayment behaviour under credit | 12 months |
| 4 | Instalment loan | Default and cure patterns across a credit cycle | 12 months or more |
| 5 | Pay later at checkout (see `buy-now-pay-later-design` (Fintech plugin)) | Cross-category spending and merchant behaviour | Built on rung 3 and 4 data |

## Instalment example

Instalment example (illustrative): a loan of 200,000 at 18% a year over 24 months. Monthly rate 1.5%. Instalment = principal times r times (1 plus r) to the power n, divided by ((1 plus r) to the power n minus 1), which gives about 9,985 a month. Total repaid about 239,640. Interest about 39,640.

## Collection rails

| Rail | Set-up time | Cost per collection | Best for |
|---|---|---|---|
| Recurring debit mandate set up in the app | Immediate, if your rail supports it | Low (measure your own) | Credit lines and small instalments |
| Physical or legacy mandate | Days to weeks | Higher (measure your own) | Large loans and older customers |
| Primary rail with a fallback | As above | Blended | Scale: primary recurring debit, legacy backup |
| Manual payment with reminders | Immediate: the customer pays in the app when reminded | Medium, mostly staff time (measure your own) | No in-app recurring debit (Q4 answer is no) |

## Pre-delinquency nudge cadence

Pre-delinquency nudge cadence (illustrative timing). Replace the wording with your approved copy.

| Day relative to due date | Channel | Tone | Action |
|---|---|---|---|
| Minus 7 | Push and SMS | Informational | Tell the customer the instalment amount and the date |
| Minus 3 | Push and message app | Reminder | Ask the customer to confirm the balance is ready |
| Minus 1 | Push | Alert | Warn of the debit tomorrow |
| Day 0 | Push | Confirmation or failure | Confirm the debit, or send the failure notice |
| Day 1, if failed | Push and message app | Urgent and helpful | Offer a one-tap retry in the app |
| Day 3, if still failed | Text message | Gentle reminder | Send a pay link and the way to ask for help |
| Day 8, if still unpaid | Call | Empathetic | Agent call: find the reason and offer a plan, as in `collections-strategy` (Fintech plugin) |

## Worked profit check

Worked check (illustrative): a book of 100 million units, net interest margin 11%, net credit loss 7.5%, operating cost 3%. Revenue 11.0 million, credit loss 7.5 million, operating cost 3.0 million, profit 0.5 million, which is 0.5% of the book. The same rates on a 500 million book give 2.5 million.

## When the rail cannot set up a mandate in the app (Step 5, Q4 is no)

When Q4 is no, recommend manual payment with reminders as the primary rail, prompted by the pre-delinquency nudge cadence above, and a legacy mandate as the fallback, set up only with the customer's agreement. The owner decides and records the choice.
