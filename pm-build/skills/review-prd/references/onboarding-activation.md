# Expected coverage: User onboarding / activation

Load after Q5 is answered. Use this list as the starting point and extend it with your reasoning for this feature (SKILL.md, Mode A, Step 2).


**Flow completeness**
- [ ] Every step in the onboarding sequence is named
- [ ] Minimum viable completion state is defined (what must a user do to be "activated")
- [ ] Skip or defer options and their consequences are defined

**Drop-off and re-entry**
- [ ] Users who abandon mid-flow: what state are they in, what do they see on return
- [ ] Re-entry from multiple surfaces (push, email, direct open): behaviour consistent
- [ ] Partial completion state: what features are accessible, what is gated

**Existing users**
- [ ] Users who completed onboarding before this change: are they affected
- [ ] Users in a legacy onboarding state: migration path or explicit exclusion

**Personalisation and branching**
- [ ] If onboarding branches by user type, each branch is described
- [ ] Default branch is defined for users who don't match a specific branch

**Measurement**
- [ ] Funnel tracking events are specified per step (not just start and end)
- [ ] Activation definition is specific and measurable
