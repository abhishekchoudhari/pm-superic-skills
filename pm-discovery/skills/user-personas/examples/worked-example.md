# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every threshold is illustrative. Replace it with the team's own figure.

Archetype: business software. A scheduling and invoicing tool for small repair and installation companies, with research from 20 interviews and 180 survey responses.

## 1. The prompt

> We have interview notes and a survey export from our small repair company customers. Create personas so we can decide what goes in the next two quarters of the roadmap.

## 2. Depth offered and chosen

There are 200 participants in one market, and the personas will guide a roadmap. The picking rule in section 4 recommends Standard. Deep is for targeting, pricing, or more than 100 participants across several markets or segments, which is not the case here. The agent shows the menu:

- Quick, about 10 minutes: three one paragraph personas.
- Standard, about 30 to 40 minutes: full personas with evidence counts, coverage table, insight and fit.
- Deep, about 90 minutes: Standard plus an evidence table per persona and a research plan for the gaps.

The PM chooses **Standard**.

## 3. The questions

At Standard depth the agent asks Q1 to Q4.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which product, and what decision? | The scheduling and invoicing tool. Choose the next two quarters of roadmap. |
| 2 | What research, and how many participants? | 20 interviews and 180 survey responses, from 200 different people. |
| 3 | Buyer and user different? | The owner buys the tool and also uses it. Dispatchers and technicians use it daily but do not buy it. |
| 4 | What does the team believe about these users? | Stated by the PM: the team believes paper is what the tool replaces, and that more alerts mean fewer missed jobs. |
| 5 | How many personas, and any existing? | (not asked at this depth; default used: 3, none existing) |

The owner buys for the dispatchers and technicians, so the dispatcher and technician personas each get a buyer line. The owner-operator is both buyer and user, so that persona gets none.

## 4. Method applied

### Step 1: Inventory

| Source | Type | Participants | Period |
|---|---|---|---|
| Interviews | Qualitative | 20 | Last 6 months |
| Survey | Quantitative with free text | 180 | Last 3 months |
| Total | | 200 | |

### Step 3: Cluster

| Cluster | Main job | Participants | Share | Passes the 20% or 5 interviewees rule? |
|---|---|---|---|---|
| Owner-operator | Keep jobs booked, profitable and paid | 80 | 80 / 200 = 40% | Yes |
| Office dispatcher | Keep the day's schedule running | 60 | 60 / 200 = 30% | Yes |
| Field technician | Arrive prepared and finish the job on site | 42 | 42 / 200 = 21% | Yes |
| Unplaced | No clear main job | 18 | 18 / 200 = 9% | Not a persona |

80 + 60 + 42 + 18 = 200. Unplaced is 9%, under the 25% re-cluster line. No two clusters share a main job, so no merge. No cluster holds two opposing top pains, so no split.

### Step 4: Evidence per persona (20% rule)

Each count is out of the persona's participants.

| Persona | Pain or gain | Count | Share | Keep (20% or more)? |
|---|---|---|---|---|
| Owner-operator (80) | Pain: double booked jobs | 44 | 55% | Yes |
| | Pain: chasing payment after the job | 36 | 45% | Yes |
| | Pain: no view of profit per job | 28 | 35% | Yes |
| | Pain: wants a second dispatcher | 9 | 11% | No, dropped |
| Office dispatcher (60) | Pain: reassigning when a technician runs late | 39 | 65% | Yes |
| | Pain: phone calls to confirm arrival | 33 | 55% | Yes |
| | Pain: copying data between a spreadsheet and the tool | 21 | 35% | Yes |
| | Pain: too many logins | 8 | 13% | No, dropped |
| Field technician (42) | Pain: job notes unread on arrival | 21 | 50% | Yes |
| | Pain: tool slow with no signal | 18 | 43% | Yes |
| | Pain: photo upload for proof of work | 14 | 33% | Yes |
| | Pain: parts lookup | 6 | 14% | No, dropped |

### Step 5: Insight tests

| Persona | Candidate | Count | Test 1 (against belief) | Test 2 (3 or more) | Test 3 (changes a decision) | Result |
|---|---|---|---|---|---|---|
| Owner-operator | Pays by cheque only | 2 of 80 = 2.5% | Untestable: no team belief was stated for owners | No: 2 is under 3 | Not reached | None found |
| Office dispatcher | Prints the daily schedule | 27 of 60 = 45% | Yes, against the belief stated by the PM (Q4) that paper is what the tool replaces | Yes | Yes, keep a print view in the next release | Valid |
| Field technician | Turns off all notifications | 15 of 42 = 36% | Yes, against the belief stated by the PM (Q4) that more alerts mean fewer missed jobs | Yes | Yes, split job alerts from other messages | Valid |

### Step 6: Fit

| Persona | Main job served? | Top pains addressed today | Fit |
|---|---|---|---|
| Owner-operator | Yes, booking works | 0 of 3: double booking is still reported by 55%, payment chasing and profit per job have no answer | Partial |
| Office dispatcher | Yes | 0 of 3: reassignment is still reported by 65%, arrival calls by 55%, and there is no spreadsheet import | Partial |
| Field technician | No, offline use and job notes fail | 0 of 3 | Weak |

A pain counts as addressed only when the product answers it and fewer than half of the persona still report it (illustrative). The tool has arrival windows and reassignment, but most dispatchers still report both pains, so neither counts.

### Step 7: Validate

| Check | Result |
|---|---|
| Coverage | 80 + 60 + 42 + 18 = 200 |
| Evidence | All kept pains and gains are 33% or more of their persona |
| Distinct | Three different main jobs |
| Unplaced | 9%, under 25% |
| Gaps | Listed below |

## 5. The filled personas

```markdown
# User personas: scheduling and invoicing tool for small repair companies

**Decision this feeds:** the roadmap for the next two quarters.
**Research:** 20 interviews and 180 survey responses, 200 participants, last 6 months.
**Depth:** Standard.

## Coverage

| Persona | Participants | Share |
|---|---|---|
| Owner-operator | 80 | 40% |
| Office dispatcher | 60 | 30% |
| Field technician | 42 | 21% |
| Unplaced | 18 | 9% |
| Total | 200 | 100% |

## Persona 1: The owner-operator

- **Who:** runs a company of 3 to 15 people (interviews). Works on site part of the week and does the books in the evening (assumed, to be tested).
- **Main job to be done:** keep every day booked with jobs that make money, and get paid for each one, every week.
- **Top 3 pains:**
  1. Double booked jobs, 44 of 80 (55%), high: 31 of the 44 name lost time or money. "Two crews turned up at one address."
  2. Chasing payment after the job, 36 of 80 (45%), medium.
  3. No view of profit per job, 28 of 80 (35%), medium.
- **Top 3 gains:**
  1. One calendar the whole team trusts, 48 of 80 (60%). Success: no double bookings in a month.
  2. Paid within a week of the job, 40 of 80 (50%). Success: unpaid invoices under one week old.
  3. Know which jobs make money, 32 of 80 (40%). Success: profit per job on one screen.
- **Unexpected insight:** none found. The candidate "pays by cheque only" is 2 of 80 (2.5%), under the 3 participant test.
- **Product fit:** Partial. Booking works, but 55% still report double booking, and payment chasing and profit per job have no answer.

## Persona 2: The office dispatcher

- **Who:** office staff in a company of 8 to 40 people, handling 15 to 40 jobs a day (interviews; the survey has no company size field).
- **Main job to be done:** keep the day's schedule running when jobs overrun, technicians run late or customers change plans.
- **Top 3 pains:**
  1. Reassigning when a technician runs late, 39 of 60 (65%), high: 24 of the 39 name lost time or money.
  2. Phone calls to confirm arrival, 33 of 60 (55%), medium. "I make 20 calls before 10."
  3. Copying data between a spreadsheet and the tool, 21 of 60 (35%), medium.
- **Top 3 gains:**
  1. See where every technician is, 36 of 60 (60%). Success: no check-in calls.
  2. Reschedule in minutes, 30 of 60 (50%). Success: a reassignment takes under 5 minutes.
  3. Customers get an automatic arrival window, 24 of 60 (40%). Success: fewer "where are you" calls.
- **Unexpected insight:** 27 of 60 (45%) print the daily schedule and carry it, even though they use the tool. This goes against the belief, stated by the PM, that paper is what the product replaces. Decision: keep a print view in the next release.
- **Buyer line:** the owner-operator (Persona 1) buys the tool. The research has no counts on what the owner expects from dispatcher features, listed as a gap.
- **Product fit:** Partial. The main job is served, but 65% still report reassignment pain and 55% still make arrival calls, even with arrival windows. Spreadsheet import is missing.

## Persona 3: The field technician

- **Who:** employee or sole trader, works from a phone (interviews). Takes 4 to 8 jobs a day (assumed, to be tested).
- **Main job to be done:** arrive knowing the job, finish it and show proof of the work without calling the office.
- **Top 3 pains:**
  1. Job notes unread on arrival, 21 of 42 (50%), high: 12 of the 21 name lost time.
  2. Tool slow with no signal, 18 of 42 (43%), medium.
  3. Photo upload for proof of work, 14 of 42 (33%), medium.
- **Top 3 gains:**
  1. Know the job before leaving, 27 of 42 (64%). Success: no call to the office for details.
  2. Finish the paperwork on site, 21 of 42 (50%). Success: no evening admin.
  3. Get the next job without calling the office, 15 of 42 (36%).
- **Unexpected insight:** 15 of 42 (36%) turn off all notifications. This goes against the belief, stated by the PM, that more alerts mean fewer missed jobs. Decision: separate job alerts from all other messages.
- **Buyer line:** the owner-operator (Persona 1) buys the tool. The research has no counts on what the owner expects from technician features, listed as a gap.
- **Product fit:** Weak. Offline use and surfaced job notes do not work, so the main job is not completed in the product.

## Pains dropped for low evidence

- Owner-operator: wants a second dispatcher, 9 of 80 (11%).
- Office dispatcher: too many logins, 8 of 60 (13%).
- Field technician: parts lookup, 6 of 42 (14%).

## Numbers used
| Number | Value | Source |
|---|---|---|
| Persona formation | At least 20% of participants or 5 interviewees | Placeholder ⚠ |
| Re-cluster rule | More than 25% of participants fit no persona | Placeholder ⚠ |
| Pain inclusion | At least 20% of the persona's participants | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The 18 unplaced participants (9%) have not been reviewed for a fourth group.
- The survey has no company size field, so persona context for company size comes from interviews only (20 people).
- Thresholds (20% rule, 25% re-cluster line, severity labels) are illustrative defaults.
- Question 5 was not asked at this depth; defaults used (3 personas, none existing).
- Team beliefs come from the PM's answer to Q4, not from a survey of the team.
- Buyer criteria for the dispatcher and technician personas are not covered in the research.
- No usage data was available to check what participants said against what they do.

```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, no research:** "We are planning a meal kit service for busy parents. Draft three assumption based personas so we have something to test."
2. **Standard, interview notes:** "Here are 14 interview transcripts about our hospital shift planning tool. Build personas for the nurse manager decision on next quarter's roadmap."
3. **Buyer and user differ:** "Our classroom reading app is bought by schools and used by teachers and pupils. I have 60 survey responses and 12 interviews. Create the personas and flag where buyer and user disagree."
