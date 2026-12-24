# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The speed figures are illustrative.

Archetype: a media app. A news and podcast app ships version 6.2 for consumer listeners.

## 1. The prompt

> Write the release notes for version 6.2. Here are the nine tickets. We release on 7 December.

## 2. Depth chosen

Picking rule from section 4: Standard notes when there is a breaking change, a deprecation, or more than 5 entries. The tickets include both a breaking change and a deprecation, so the agent recommends Standard. The PM accepts.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What shipped? | Pasted: nine tickets (listed below). |
| 2 | Who reads, and what voice? | Consumer listeners, friendly voice. |
| 3 | Version name and release date? | 6.2, released 7 December. |
| 4 | Any change that needs action or removes something? | The old embed code stops working on 6 January. The legacy RSS import is removed on 31 January. |
| 5 | Which numbers or screenshots may be quoted? | (not asked at this depth; default used) Only what the tickets state. |

## 4. The method, step by step

### Step 1: Gather the raw material

| # | Ticket | Decision |
|---|---|---|
| T1 | Offline downloads for playlists | Include |
| T2 | Refactor logging library | Leave out (internal) |
| T3 | Cache layer on the search service. Test: median search time 1.8 seconds before, 0.9 seconds after | Include |
| T4 | Crash on launch on one phone platform with no network | Include |
| T5 | Duplicate episodes appear in the queue | Include |
| T6 | Duplicate report of the queue bug in T5 | Merge into T5 |
| T7 | Retire the legacy RSS import tool | Include |
| T8 | Upgrade the build pipeline | Leave out (internal) |
| T9 | New embed code for the web player. Old code stops on 6 January | Include |

Count: 9 tickets, minus 2 internal (T2, T8), minus 1 merged (T6) = 6 entries.

### Step 2: Categorise

| Entry | Category | Reason |
|---|---|---|
| T9 embed code | Breaking changes | The user must change the code by 6 January |
| T1 offline playlists | New features | Could not do this before |
| T3 faster search | Improvements | Search existed, now quicker |
| T4 crash with no network | Bug fixes | Was broken, now works |
| T5 and T6 duplicate episodes | Bug fixes | Was broken, now works |
| T7 RSS import | Deprecations | Removal on 31 January |

Count: 1 + 1 + 1 + 2 + 1 = 6, which matches.

### Step 3: Write each entry

The number rule applies to T3. The test gives 1.8 seconds and 0.9 seconds. 1.8 / 0.9 = 2.0. The entry says "about twice as fast" and notes that it is a median, so the wording is "typically about twice as fast".

One entry rewritten from the ticket to user words:

| Ticket text (T4) | Entry |
|---|---|
| Crash on launch on one phone platform with no network | Fixed an issue where the app could close on launch on some phones with no network. |

The ticket names the cause and the platform. The entry names the symptom the listener saw and drops the engineering terms.

### Step 4: Breaking changes and deprecations

Notice period: release 7 December to the embed change on 6 January. December has 31 days, so 7 December to 31 December is 24 days, plus 6 days to 6 January gives 30 days. That meets the 30 day default (illustrative). The RSS import notice runs 7 December to 31 January: 24 + 31 = 55 days, which is also over 30.

### Step 5: Tone

Consumer listeners, so the voice is friendly. The embed entry reaches website owners, so it uses the exact name of the thing that changes.

### Step 6: Trim and check

Six entries is under 10, so no grouping. The headline covers offline playlists and faster search. Each entry traces to a ticket.

## 5. The filled release notes

```markdown
# News and podcast app: version 6.2, 7 December

Download playlists for offline listening, and find shows about twice as fast.

## Breaking changes (action required)

- **New embed code for the web player**: If you embed our player on your website, copy the new embed code from your account page by 6 January. The old code stops working that day. Need help? Contact support.

## New features

- **Offline playlists**: Download any playlist and listen without a connection, on a plane, on a commute or anywhere the signal drops.

## Improvements

- **Search**: Search is now typically about twice as fast, so you reach the show you want sooner.

## Bug fixes

- Fixed an issue where the app could close on launch on some phones with no network.
- Fixed an issue where the same episode could appear more than once in your queue.

## Deprecations

- **RSS import tool**: The old RSS import tool is removed on 31 January. To add a show from a feed, paste its link into the search bar instead.

---
Everything below this line is for the PM and support, not for publication.

## Choices recorded

- None.

## Traceability

| Entry | Ticket | Left out and why |
|---|---|---|
| New embed code | T9 | |
| Offline playlists | T1 | |
| Search | T3 | |
| App closes on launch with no network | T4 | |
| Duplicate episodes in queue | T5, T6 | T6 merged as a duplicate report |
| RSS import tool | T7 | |
| | T2 | Internal logging refactor |
| | T8 | Internal build pipeline |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Breaking change notice | At least 30 days | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Q5 not asked (not asked at this depth; default used): only the figures in the tickets were used. No screenshots.
- The 1.8 and 0.9 second figures are illustrative test results. Confirm with the engineering lead.
- The instruction "paste its link into the search bar" for the RSS replacement was inferred. Confirm the replacement path with the PM before publishing.
- The help link for the embed change was not provided, so the entry says "Contact support".
- Whether the legacy RSS import has a replacement for every use is not confirmed.
```

## 6. Full pack add-ons (same release)

If the PM picks the Full pack, add these two blocks after the notes above. They use the same six entries. Q5 is answered the same way: only the figures in the tickets are quoted.

```markdown
## In-app version

- Offline playlists: download any playlist from its menu and listen without a connection.
- Search: typically about twice as fast, so you reach the show you want sooner.
- Web player embed: the old code stops working on 6 January. Copy the new code from your account page.

## Support brief

| Likely question | Answer for the support team |
|---|---|
| Where do I find the new embed code? | On your account page. Replace the old code before 6 January. |
| What happens to my embed after 6 January? | The old code stops working that day. |
| The RSS import tool is gone. What do I do? | Paste the feed link into the search bar. (check: confirm this path with the PM before publishing) |
| How much faster is search? | Typical searches take about half the time they did before. Figure from internal testing. |
```

## 7. Try it yourself

Paste any of these prompts to run the skill.

1. **Small, quick:** "Write release notes for these three fixes and one new button. Friendly voice, consumer app."
2. **Developer tool:** "Turn this changelog into release notes for our API users. One field is renamed and one endpoint is retired in 60 days."
3. **Big release:** "We shipped 30 tickets in version 7.0 for business customers. Group them, headline the top three, and give me a short in-app version and a support brief."
