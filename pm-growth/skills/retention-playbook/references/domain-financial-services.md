# Domain module: financial products

Use this module when the product holds, lends, moves or invests money, or when a regulated step sits in the flow. Read it with SKILL.md. It adds rules to the method. It does not replace any step.

## 1. What retention means by product type

| Product type | What a retained user does | Where the drop usually comes from |
|---|---|---|
| Stored value (an account that holds a balance) | Moves money in and out, and keeps a balance | The balance falls to zero and stays there |
| Lending (one-time or term loans) | Borrows again when the term ends | The loan is repaid and nothing else brings the user back |
| Savings and investment | Makes regular contributions | The contributions stop |
| Payments (sending or receiving) | Repeats the transfer with the same people | A counterparty switches to another product |

Plan the play around the product's own cycle. For a term loan, the term end date is the trigger. For a savings plan, the missed contribution is the trigger.

## 2. Money-specific churn signals

| Signal | Illustrative threshold | Action |
|---|---|---|
| Stored value at zero | 30 days | Show the balance and what can be done with it |
| Scheduled contribution stopped | Two cycles | Offer to restart, or to change the amount |
| Term loan repaid, no new request | 30 days after repayment | Tell the user what is available. Offer more credit only where the lender's own assessment says it suits them, and never to a user showing repayment stress |

## 3. Pay-date trigger

When the user has told the product their pay date, or has linked an income source, a message at that moment is a common habit trigger. Use it only with the user's consent and only through the data uses your privacy owner has approved. Do not use it to push borrowing.

> Privacy check: ask your privacy owner whether using pay dates or income links for messaging is a new use of personal data. This skill does not state the rule.

## 4. Loan rejection and declines

After a rejection, show the user what they can do next, not only the outcome.

1. Show a reason category where the rules allow one. Otherwise show a route to talk to a person.
2. Show the date the user can apply again, if the product sets one.
3. Offer a route to a person in the same screen.

> Regulation check: ask your compliance owner which reasons may be shown to a declined applicant in each market, and what must be offered after a decline. This skill does not state the rule.

## 5. Save offers on financial products

Recommend holding any change to a price, rate, limit or return as a save offer until the disclosure review is done. Recommend never promising a return. Recommend keeping any offer in the same terms as the product's own disclosures.

> Regulation check: ask your compliance owner and value-assessment owner which save offers on this product count as a change to terms, and what notice or consent each one needs. This skill does not state the rule.

## 6. Compensation paid as money

A credit, a fee waiver or a free period is a financial decision as well as a service decision. Set the compensation table with your finance owner and your compliance owner before any incident. Record each credit against the case that caused it.

> Regulation check: ask your compliance owner and value-assessment owner whether a fee waiver or account credit needs a disclosure, approval or record. This skill does not state the rule.

## 7. Restricted accounts and verification failures

An account restriction (for review, identity checks or screening) and a failed verification are the highest-damage recovery cases for money products. A user who is restricted with no explanation tends to close the account. Use the Step 7 table, with these money-specific rules:

| Issue | Acknowledge | Investigate | Resolve (complex review) |
|---|---|---|---|
| Account restriction for review | 1 hour | 24 hours | 5 days (illustrative) |
| Verification failed, retry possible | 1 hour | Immediate retry, or review within 24 hours | 24 to 48 hours if manual review (illustrative) |

Each status message gives:

1. The reason category, in plain words.
2. The expected timeline, and the next update time.
3. What the user must provide, if anything.
4. A route to a person.

> Regulation check: ask your compliance owner which restriction reasons may be shown to the user, what the user must be told, and which timelines are binding in each market. This skill does not state the rule.

## 8. Inactive balances and dormant accounts

Before a win-back message goes to an account with a balance, check how inactive balances are handled and when the user must be contacted.

> Regulation check: ask your compliance owner what applies to inactive or dormant accounts that hold a balance, including contact duties and any required timing. This skill does not state the rule.

## 9. External complaint route

If the product offers an external complaint route, show it in the recovery flow after the internal route has been tried. Put the route in the escalation table with its owner.

> Regulation check: ask your compliance owner which external complaint route applies, when it must be offered, and what the user needs to take it up. This skill does not state the rule.
