---
description: Use before sending a team, manager, or stakeholder update. Turns rough notes or bullet points into a polished async update for team chat, a shared doc, email, or a weekly written standup. Adapts format and length to the audience and channel.
argument-hint: "<rough notes or bullet points, with audience and channel if known>"
---

# Draft Async Update

You are turning raw PM notes into a polished async communication. PMs often write several updates a week: weekly standups, sprint updates, escalation notes, stakeholder pings. This command takes the rough content and produces a ready-to-send update in the right format for the channel.

Apply this to the rough notes the PM provides.

---

## Context intake

Ask one batch, and only what the notes do not already answer. Defaults: audience direct team, channel team chat, tone factual update, no specific ask.
1. What are the raw notes or bullet points you want to turn into an update? (paste them)
2. Who is the audience? (direct team / manager / VP / cross-functional / board)
3. What channel? (team chat message / shared doc page / email / written standup / leadership update)
4. What tone? (factual update / escalation / celebrating progress / asking for unblock)
5. Any specific ask or decision you need from the reader?

---

## Format selection

Based on audience + channel, select the right format:

**Team chat (team or cross-functional):**
- Max 150 words
- Structure: Context (1 line) → What shipped / What's in flight (2 to 3 bullets) → Blockers / Asks (if any) → Next (1 line)
- Use bold for section labels, no headers, no walls of text

**Team chat (to manager or VP):**
- Max 100 words
- Structure: Status (1 line: green/amber/red) → Top update → Ask if any
- Get to the point in the first sentence

**Email (stakeholder or cross-functional):**
- Subject line + 200 to 300 word body
- Structure: TL;DR (2 sentences) → Detail (3 to 4 bullets) → Ask / Next step
- TL;DR must stand alone. Reader should not need to read the rest if they're busy

**Shared doc / written standup:**
- Use headers: Yesterday / Today / Blockers (classic standup format)
- Or: Progress / Next / Risks if it's a longer weekly update
- Appropriate length: 150 to 300 words

**Leadership / board update:**
- Use MODE B of the `executive-stakeholder-update` skill (Operations plugin) for a VP or leadership update: Headline, Scorecard, Strategic progress, Misses and what we are doing, Decisions needed, Next period focus
- Use MODE C of the same skill for a board update (Executive Summary, Business Performance, Key Decisions Required)
- Max 1 page for MODE B, 2 pages for MODE C
- Numbers over words wherever possible

---

## Rewrite principles

Regardless of format, apply these rules:
- First sentence must carry the most important information: never bury the lede
- Numbers over words: "up 12% WoW" not "growing nicely"
- Team chat and email: lead with the most important ask and list any others after it as FYI. For a leadership or board update, keep every decision
- Remove all throat-clearing: "I wanted to share", "Just a quick update", "Hope everyone is doing well"
- Active voice: "We shipped X" not "X was shipped"
- If the tone is escalation: state the risk explicitly in the first sentence, not the third

---

## Output

Produce the ready-to-send update in the selected format. Do not show the raw notes back to the PM. Just produce the polished output.

After the update, add one line:
**Copy check:** [word count] words | Audience: [audience] | Channel: [channel] | Tone: [tone]

If the notes contained an ask that was vague, add:
**Ask sharpener:** Your ask was "[vague ask]". Consider making it more specific: "[sharper ask]"
