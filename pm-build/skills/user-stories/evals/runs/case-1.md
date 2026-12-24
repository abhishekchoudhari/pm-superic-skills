# Run: case 1

# Stories: Reschedule a clinic appointment
**Product:** the clinic booking app
**Mode:** user-stories. Chosen by the request ("user stories", two named roles).

Questions: none needed. Feature, product, design, assumption and roles are all in the prompt.

## Story 1: Patient reschedules a visit
As a patient, I want to move my appointment to another time, so that I do not miss care when my plans change.
Design: https://design.example/files/reschedule
Acceptance Criteria:
1. A patient can choose a new open time for an appointment that is more than 24 hours away.
2. The old time is freed once the new time is confirmed.
3. The patient sees the new date and time on a confirmation screen.
4. If the chosen time is taken while the patient is choosing, the patient is told and can pick again.
5. The patient can leave without changes and keeps the original time.

## Story 2: Patient sees why a visit cannot be moved
As a patient, I want to know when my visit is too close to move, so that I know to call the clinic instead.
Design: same link
Acceptance Criteria:
1. A visit less than 24 hours away does not offer a reschedule choice.
2. The patient sees a short reason and the clinic phone contact.
3. A visit exactly 24 hours away follows the stated rule shown to the team (gap: confirm boundary).
4. The message is readable by a screen reader.

## Story 3: Front desk sees the change
As a front desk staff member, I want rescheduled visits to show on my day view, so that I can prepare the right day.
Design: same link
Acceptance Criteria:
1. A rescheduled visit disappears from the old slot and appears in the new slot.
2. The visit is marked as moved.
3. The patient's name and reason for visit stay with the visit.
4. The change shows without staff refreshing their view.
5. A visit moved into today shows at the top of the day.

Independence test:
- S1 and S2: independent. Either ships alone and helps the patient.
- S1 and S3: S3 cannot show a moved visit until S1 exists. Recommend: keep both, build S1 first, listed in gaps. PM decides.
- S2 and S3: independent.

## Gaps and unknowns
- The 24 hour rule is the PM's assumption. Boundary (exactly 24 hours) is not set.
- 4 to 6 criteria per story is illustrative.
- S3 depends on S1. Order: S1 then S3.
- Design link covers all three stories; confirm the file shows the staff view.

Grade: 1 pass, 2 pass, 3 pass, 4 pass, 5 pass, 6 pass, 7 pass, 8 pass.
