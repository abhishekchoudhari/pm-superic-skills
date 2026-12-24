# Worked example (illustrative)

The company, the product and every number in this example are invented. The retention periods are illustrative. Replace them with the periods your privacy owner sets.

Archetype: a running app adds a route-sharing feature that records location during a run.

## 1. The prompt

> We are adding route sharing to the running app. It records GPS location during a run and lets friends see the route. Can you draft the privacy policy update?

## 2. Depth chosen

Location is a sensitive data type under the picking rule in section 4, so the agent recommends **Standard draft**. The PM accepts it.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the product, and who runs it? | The running app, operated by the PM's company. Privacy contact: the privacy address the company publishes (placeholder). |
| 2 | What data does the product collect? | GPS points during a run (time, latitude, longitude), run distance and duration, and the friend list used for sharing. |
| 3 | Which markets? | Live in two markets today. Planned for a third in six months. |
| 4 | Does the product share data with service providers or partners? | Hosting provider and crash reporting tool. No partners. Route sharing is shared only with friends the user chooses. |
| 5 | How long is each data type kept? | Routes kept while the account is active. Raw GPS points deleted after 90 days (illustrative). Period for deleted content not given. |

## 4. Method applied

**Step 1: Research.** The PM gave a feature brief. It shows the sign-up form, the run recording screen and the sharing screen. No third-party analytics were named. The agent does not write "no analytics" into the policy, because the PM has not confirmed it. It uses a placeholder and flags the gap.

**Step 2: Map the data.** The agent places each item in the table:

| Kind | Data | Note |
|---|---|---|
| Direct collection | Name, email, friend list | Existing |
| Automatic collection | GPS points during a run, run distance and duration | New. Location is sensitive data. |
| Third-party data | Crash reporting tool, named by type only (vendor not yet known) | Gap: crash reporting tool needs a check |

The GPS points are marked [PRIVACY OWNER TO CHECK] as sensitive data.

**Step 3: Rules to check.** The agent lists the two live markets and the planned third. It does not name any rule. The call-out asks the privacy owner to confirm the rules for location data in each market.

**Steps 4 to 6 and 8: Structure, purpose test, tags and the section list.** The agent follows the section list in Step 8 and writes policy sections 1 to 14. Section 3 names each purpose: "to show your run on the map, and to show it to friends you choose".

**Step 7: Retention rule, applied to policy section 7.** Routes are kept while the account is active. Raw GPS points are deleted after 90 days (illustrative). The period for deleted content was not given, so the policy holds a placeholder. Routes are built from the GPS points and stay longer, so the agent asks the privacy owner whether that suits location data. All three are tagged for review.

**Share decision.** Route sharing is shared only with chosen friends. The policy keeps a placeholder for "nothing is sold or shared for advertising" until the PM confirms it.

**Location sharing protections.** A shared route can show where a user lives. The agent recommends that sharing is off until the user turns it on, and that users can hide the start and end of a route near home or work. The PM chooses, and the choice is recorded.

## 5. The filled output template

```markdown
# Privacy policy: running app, route sharing update

## Part 1: Summary

- **Product and purpose:** A running app that records runs and lets users share routes with friends.
- **Company and privacy contact:** [company legal name], [privacy contact address]
- **Data types collected:** Name, email, friend list, GPS points during a run, run distance and duration
- **Markets covered:** Two live markets. A third is planned. Privacy owner to confirm the rules for each.
- **Key user rights:** Privacy owner to confirm per market
- **Retention periods:** Routes while the account is active. Raw GPS points 90 days (illustrative). Deleted content [days: privacy owner to set].
- **Sharing:** Hosting provider and crash reporting tool. Routes shared only with friends the user chooses. [Sold or shared for advertising: PM to confirm].

## Part 2: Full privacy policy

### 1. Information we collect
We collect your name and email. When you record a run, we collect GPS points: the time, latitude and longitude. We also collect the distance and duration of each run and your friend list. [PRIVACY OWNER TO CHECK: location is sensitive data]

### 3. How we use it
We use your name and email to run your account. We use run data to show your run on the map. We show a route to friends only when you choose to share it, and we use your friend list only to make that sharing work. We use crash reports to fix bugs. [PRIVACY OWNER TO CHECK: any new purpose]

### 5. Sharing and third parties
We share data with service providers that host the app and report crashes. Route data is shared only with friends you choose to share with. [Sold or shared for advertising: PM to confirm.] [PRIVACY OWNER TO CHECK: where third parties are located and the crash reporting vendor once named]

### 6. International transfers
Our hosting provider stores and processes data in [location to confirm]. If data leaves your market, we apply the transfer mechanism the privacy owner selects. [PRIVACY OWNER TO CHECK: transfer mechanism per market]

### 7. Retention
Routes are kept while your account is active. Raw GPS points are deleted after 90 days (illustrative). Deleted content is removed within [days: privacy owner to set]. Routes are built from GPS points and stay while your account is active. You can turn route sharing on or off, and hide the start and end of a route. [PRIVACY OWNER TO CHECK: be specific, not vague; route retention for location data]

### 9. Cookies and tracking
[Analytics statement: PM to confirm.] The crash reporting tool may read device identifiers to group crashes. [PRIVACY OWNER TO CHECK: each tool, its identifiers, why it is used, and whether consent is needed before it runs]

[Sections 2, 4, 8 and 10 to 14 are left out of this example. They are drafted the same way in the full policy.]

## Part 3: Compliance notes

- **Sections marked for privacy owner review:** 1, 3, 4, 5, 6, 7, 8, 9 and 11. Section 9 is tagged because the crash reporting tool's use of identifiers is not yet mapped.
- **Rules to check with the privacy owner, by market:** the two live markets and the planned third, for location data.
- **Sensitive data or children's data involved:** yes, location. Children's use: to be confirmed.
- **Before publishing:** the checklist in the skill, with the crash reporting tool's agreement confirmed.

## Gaps and unknowns

- The crash reporting tool is named by type only. The vendor is not known, and its data use is not yet mapped.
- Retention periods are illustrative defaults, and the period for deleted content is open. The privacy owner sets them.
- The privacy contact address is a placeholder to be supplied.
- The claim that nothing is sold or shared for advertising has not been confirmed by the PM, so the policy holds a placeholder.
- The planned third market is not yet assessed.
- Whether children can use the app is not known.
- Whether any third-party analytics is used is not confirmed. The policy holds a placeholder, and the working assumption (hosting providers only) is not printed as fact.
- Route sharing: the PM's choice on off-by-default sharing and hiding route start and end is not yet recorded.
```

## Try it yourself

1. **New data type, existing policy:** "We are adding a step counter that reads the phone's motion sensor for the daily goal. Draft a Quick draft update to the policy."
2. **Sharing with a partner:** "We will share anonymised purchase counts with a brand partner for a campaign. Draft the sharing section and list what to ask the privacy owner."
3. **Children's data:** "Our learning app may be used by teenagers. Draft a Standard draft of the policy and mark the children's privacy section for review."
