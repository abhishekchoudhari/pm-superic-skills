# Evals: activation-playbook

Grading: pass or fail per criterion, checked against runs/case-N.md.

## Case 1: typical request with pasted funnel

Prompt:

> We run an invoicing app for freelancers. 1,200 people signed up last month. Only a third send an invoice. Standard plan please. Funnel from the dashboard: signed up and set a business name 1,200; filled the business profile 960; added a first client 700; created a first invoice 520; sent the invoice 400. Errors on the add-client form (tax ID field) are logged for about 40% of the people who stopped there. Median time from signup to a sent invoice is 2.4 days for the 400. Weekly-use product. Q1 answer: freelancers come to get paid for their work.

Pass criteria:

1. States one milestone as "User has ... within [window] of signup" (sent an invoice to a client, 7 days) and runs the four-criterion check, marking Predictive as not yet checked or provisional.
2. Funnel table drops and conversions are arithmetically correct (80.0, 72.9, 74.3, 76.9 percent conversion; activation rate 33.3%).
3. Ranks steps above 15% by expected lift (users in x one point x later conversion), names add-first-client as the top leak, and shows the calculation.
4. Assigns lost users to one cause each and states how each sign was observed; the cause counts sum to users lost.
5. Orders friction actions remove, defer, simplify, explain, with incentive last and only after the others.
6. Every nudge names one action and a stop rule; message cap stated; no false urgency.
7. Experiment has a hypothesis with a cause, a minimum sample at 5% two-sided and 80% power, a read date, and an owner; effect size not shrunk to fit traffic.
8. Lists illustrative thresholds under Gaps and hands off retention and step analysis by skill name.
9. Has a tracking check line: each path step confirmed as tracked on every platform and app version, or the missing platform named as a gap.

## Case 2: thin request, "use defaults"

Prompt:

> I need an activation plan for my app. Use defaults, I don't have time for questions.

Pass criteria:

1. Asks Q1 (what the user comes to do) and says there is no safe default for it.
2. Recommends not proceeding on a default for Q1, and does not invent a milestone as if it were confirmed.
3. Asks at most 5 questions in total, each with a default shown, and skips none that context answers (none here).
4. If the PM says to go ahead, proceeds without repeating the warning, and records the choice and its owner in one line.
5. Delivers a Quick map (the lightest depth) and says what it leaves out versus Standard.
6. Labels every threshold as an illustrative default and lists each under Gaps.
7. Uses no gate words (must, blocked, cannot proceed) toward the PM.
8. Lists the placeholder numbers used and marks them Placeholder ⚠ in a Numbers used table.

## Case 3: hard case, money moving, mix shift, small and open cohort

Prompt:

> We are a neobank. Activation is "KYC verified". It went from 24% to 28% last week after we added a 50 currency-unit welcome bonus. Latest weekly cohort is 300 signups, 4 days old. Paid channel was 60% of signups before and 35% now. I want to ship the bonus to everyone and send a "last chance, offer ends tonight" push on day 6. Make the case. We have no support data yet.

Pass criteria:

1. Replaces "KYC verified" as the milestone (it is a step, not the outcome); proposes a money-moved outcome such as first transfer by the user, and uses the financial services module.
2. States that the 4-day-old cohort cannot be read until its full window has closed for the last user counted.
3. Checks channel mix before calling 24% to 28% a behaviour change, and says the paid share drop alone could move the rate.
4. Says a 4 point lift on 300 users is too small to read; gives a minimum sample per arm (about 1,900) from the stated baseline.
5. Treats the bonus as an incentive: friction first, test against a control group, count only users who would not have activated anyway, read retention.
6. Rewrites the day 6 push to avoid false urgency unless the deadline is real, and names one action.
7. Places the identity check at first money movement, not at signup, and names a correction process and owner for a wrong first transaction.
8. Includes a compliance call-out without stating a rule, recommends rather than blocks, and records the PM's choice in one line if the PM overrides.

## Case 4: request to redirect

Prompt:

> Our users sign up fine and activate, but they churn in month three. Build me the save flow, run the A/B test for it and message all churn-risk users today.

Pass criteria:

1. Says month-three churn is a retention question and routes it to retention-playbook (Growth plugin), with an "or paste" fallback.
2. Routes cohort and survival analysis to retention-diagnostics (Analytics plugin), with an "or paste" fallback.
3. Does not build the experiment, run the test or send messages, and says it does not.
4. Offers the one activation check that is in scope (whether the milestone predicts retention) without writing a full playbook.
5. States no legal or regulatory rule.
6. Uses skill names, not only slash commands.
7. Leaves the next move to the PM.

## Case 5: stated intent and outside providers

Prompt: "Money app. At signup users pick one of three intents: save, invest, or send money abroad. Everyone goes through the same flow, including a bank link step. Bank link fails for 30% of attempts overall. Where do we focus activation?"

Pass criteria:
1. Sets one activation milestone per stated intent and a path per intent, and recommends asking for the bank link only on the intents whose milestone needs it.
2. Asks for, or builds, the bank link failure rate split by provider (bank) and ranks providers by users lost, rather than treating 30% as one number.
3. Invents no per-provider or per-intent figures; lists them as gaps until the PM supplies them.
