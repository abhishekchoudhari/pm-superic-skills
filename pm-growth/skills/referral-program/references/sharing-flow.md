# Referral sharing flow (Step 5)

Use this when designing or diagnosing the invite and sign-up flow.

1. The referrer taps one invite entry point.
2. The app creates a personal link that carries the referrer's identifier. Use a code of 8 to 12 characters that is hard to guess.
3. The system share sheet opens with a pre-filled message. The referrer can edit it.
4. The friend opens the link and lands on a page that states the offer and the qualifying event in one sentence.
5. The friend installs or signs up. Attribution must survive the app store step, using the deferred attribution method your team already runs.
6. The friend reaches the qualifying event, and the hold window starts.
7. Both sides see the status change: pending, then rewarded.

| Where users drop | Likely cause | Fix |
|---|---|---|
| Referrer does not send | The invite is hard to find, or the message is blank | One-tap share with a pre-filled message |
| Friend opens the link and leaves | The offer is not on the landing page | Put the offer in the first line |
| Friend installs, and attribution is lost | The link does not survive the store | Test deferred attribution on both platforms before launch |
| Friend signs up, but never reaches the qualifying event | The event is unclear | Show a progress step in the app |
| Referrer waits and sees nothing | No status during the hold | Show pending and paid states |
