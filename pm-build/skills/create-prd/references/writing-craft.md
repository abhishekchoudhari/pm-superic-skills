# Create PRD: writing craft

Two techniques (problem sharpening and metric selection) plus decision rules for scoping, audience and impact chains. Use them when sharpening a problem statement, choosing metrics or setting targets.

**Two core techniques**

Technique 1: problem sharpening

Bad: "Users are dropping off during onboarding"

Good: "Only 10% of new users successfully onboard onto a product post-activation. Drop-offs are unrecovered in-app; there is no lifecycle-aware rescue flow on the home screen."

The technique:
```
Step 1: State the symptom
Step 2: Add the number
Step 3: Add the consequence
Step 4: Add why current state can't fix it

Template:
"[X% of users] experience [specific friction]
at [specific moment], resulting in [measured outcome].
Currently [no mechanism exists / wrong mechanism is used]
to address this."
```

Technique 2: metric selection

Most people pick metrics that are easy to measure, not metrics that matter.

The Metric Hierarchy:
```
NORTH STAR METRIC
└── What single number captures the goal?
    e.g. week-4 retention

PRIMARY METRICS (2-3)
└── What directly moves the north star?
    e.g. % users doing 3+ actions in 14 days

SECONDARY METRICS (2-4)
└── What are early signals we're on track?
    e.g. click rate on lifecycle widgets

GUARDRAIL METRICS
└── What must NOT get worse?
    e.g. app crash rate, satisfaction score
```

Rule: a target needs an experiment when the change touches a core flow, or when the expected gain is smaller than the normal swing in the metric from one period to the next. In that case, write the control group, the smallest step you can detect and the run time. Without one, say how you will separate this change from other launches (illustrative rule: replace with your team's standard).

Ask what would have happened anyway. Judge a target against a concurrent control group where you can, and check that the metric measures the problem named in section 2, not a nearby one. Common mistake to avoid: setting targets without baselines.

```
Wrong:
"Increase feature adoption"

Right:
"Increase feature adoption from 2.5% → 3%
in new-user cohorts within 60 days of launch"
```

**Decision rules**

- Scoping: every out-of-scope item names the phase it moves to. An out-of-scope item with no named phase is the failure.
- Audience: one document serves engineering, design, data and leadership. Each reader finds their part by section header (the reader list in SKILL.md section 1).
- So what: follow each number with a "so what" until it reaches the business impact. If the chain stops, cut the claim or label it as an assumption.
