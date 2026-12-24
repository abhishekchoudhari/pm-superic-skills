# PRD to epics: story quality

### Story writing rules

1. **Job Story situation**: describe a real moment, not a persona ("When I'm reviewing my monthly budget" not "As a power user")
2. **Motivation**: what the user is trying to accomplish in that moment (the job)
3. **Outcome**: the concrete result or value they gain
4. **Why**: connects to the epic goal; gives engineers the "so what" when scoping edge cases
5. **Acceptance criteria**: written so QA can verify without interpretation; use numbers, states, and system responses
6. **No tasks**: if implementation detail is needed, it belongs in the AC, not as a sub-item
7. **Out of scope items from PRD**: do not create stories for them; reference them as excluded in the Epic's notes
8. **Stories are conversation starters, not specifications**. The story captures intent and context; the team discovers the full implementation detail together in sprint planning and design sessions. Write enough to align intent, not enough to remove all ambiguity.

### INVEST criteria (apply to every story before shipping the backlog)

| Criterion | What it means | Failure signal |
|---|---|---|
| **Independent** | Can be developed and delivered without requiring another story to be done first | "This needs Story X to be done first" |
| **Negotiable** | Scope, design, and implementation approach are open for team discussion | Story reads like a specification with no room for judgement |
| **Valuable** | Delivers measurable value to users or the business on its own | Story only makes sense when combined with 3 other stories |
| **Estimable** | Team can size it with reasonable confidence | Too vague to point, or too large to fit in one sprint |
| **Small** | Completable in one sprint (5 to 10 working days, illustrative) | Any story bigger than M is marked "Too big: split" and split |
| **Testable** | Every AC is verifiable by QA without interpretation | AC uses words like "works correctly" or "looks good" |

### 3 C's of a good story

- **Card**: The story title and one-line summary. Short enough to fit on an index card. This is the placeholder for a conversation, not the conversation itself.
- **Conversation**: The Job Story, Why, and design context. This is what the team discusses in sprint planning to align on intent and approach.
- **Confirmation**: The Acceptance Criteria. These confirm that the conversation was understood correctly and the outcome was delivered.

### How to split a story marked Too big

Split by flow (each path the user can take), by rule (each business rule the story applies), or by data variation (each data type or volume). Each part must deliver value on its own, or it is not a story.
