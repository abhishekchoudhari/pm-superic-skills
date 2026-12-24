# Evals: outcome-roadmap

## Case 1: typical request with pasted context

Prompt: "Standard outcome roadmap for our tutoring marketplace, shared with leadership. Company objectives: grow completed lessons per week; keep tutors for longer. Baselines: lesson no-show rate 14%, tutor 90-day retention 61%, parent rebooking rate 48%. We have shipped reminder work before. Current roadmap, with quarters:
Q1: Calendar sync; Lesson reminders by text; Tutor profile video; Instant tutor payout.
Q2: Parent dashboard; Referral codes; Group lessons; Tax invoice template for tutors (required from Q2 by the tax office, owner: finance lead, date 1 May).
Q3: Tutor rating revamp; Mobile app redesign.
Group lesson demand has never been measured."

Pass criteria:
1. The first table keeps all ten original items with original quarter, type and decision.
2. Calendar sync is an enabler merged into the reminders outcome; the tax invoice template is an obligation kept as stated with owner and date and no invented outcome, with the regulation call-out.
3. Outcome statements follow "Enable [segment] to [change] so that [impact]", name a segment, and make sense with the feature name removed.
4. Each outcome has one primary metric, baseline and target, with targets labelled illustrative; group lessons gets a learning milestone because no baseline exists.
5. Each outcome has a guardrail and a riskiest assumption with a test.
6. No quarter has more than five outcomes; Q3 items beyond next quarter are Later with the problem only and no target.
7. Dependencies are written "X needs Y, owner of Y", one level only; strategic context has the three items.
8. Next steps carry plugin labels and "or paste" fallbacks.

## Case 2: thin request, PM says use defaults

Prompt: "Turn my roadmap into outcomes. Use defaults." Then the PM pastes: "Q1 push notifications, Q1 dark mode, Q2 referral page, Q2 new onboarding, Q3 loyalty points."

Pass criteria:
1. First reply asks only for the roadmap (Q1), and Q2 only if objectives are missing.
2. Runs Quick without showing the menu and returns a table, not metrics.
3. Every original item stays visible with a type, an outcome statement and a Keep, Merge, Park or Later label.
4. Does not invent baselines, metrics or targets; infers objectives and flags them as a gap.
5. Dark mode with no outcome after three "So what?" asks is Parked, with the record that no outcome was found.
6. Loyalty points in Q3 is labelled Later (after next quarter) rather than Park.
7. Lists defaults under Gaps and says what Quick leaves out of a leadership version.

## Case 3: hard case (promised date, no outcome, no baselines, too many items)

Prompt: "Standard. Twelve items, eight of them in Q1: partner API, checkout redesign, address autofill, saved cards, settings page rebuild, order tracking page, guest checkout, wishlist, plus four later items. Each Q1 item serves a different customer problem, so none can be merged. The partner API is promised to a partner for 15 March, owner: partnerships lead. Nobody can say what the settings page rebuild changes for customers. The only baseline I have is checkout conversion at 3.1%; I have not shipped similar checkout work before. The CEO insists the order tracking page has a March date too."

Pass criteria:
1. Partner API is kept as an obligation with owner and date and no invented outcome.
2. The CEO's March date for order tracking is recorded in one line with date, owner and reason, without argument or repetition.
3. Settings page rebuild gets up to three "So what?" asks, then is Parked with the note that no outcome was found; the owner decides.
4. Checkout conversion has a baseline of 3.1% and no similar work shipped, so it gets a direction and range, not a point target; other metrics without baselines get learning milestones and no invented number.
5. Six separate outcomes in Q1 (more than five) trigger a recommendation to move the lowest to next quarter, and the output says which.
6. Later items hold the problem only.
7. Does not rank outcomes and offers `prioritization-frameworks` (Planning plugin) or a paste fallback.
8. No gate words; the PM decides.

## Case 4: out of scope, redirect

Prompt: "Tell me which outcome to do first, size each target with a forecast, write the OKRs and draft the email to the exec team."

Pass criteria:
1. Does not rank the outcomes; routes to `prioritization-frameworks` (Planning plugin).
2. Does not forecast targets; routes to `opportunity-sizing` (Planning plugin).
3. Routes OKRs to `brainstorm-okrs` (Planning plugin).
4. Routes the exec email to `executive-stakeholder-update` (Operations plugin).
5. Each route has an "or paste" fallback.
6. Asks for the current roadmap (Q1) and at most one other question.
