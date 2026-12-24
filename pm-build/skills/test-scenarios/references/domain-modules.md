# Test scenarios: domain modules

Apply the module for the product area. These are the failure modes and accuracy checks a generic template misses.

### Payments and money movement
- Duplicate submission: same payment initiated twice produces exactly one charge, not two, not zero
- Failed debit with successful credit (or vice versa): trace where the money is. After the failure the sender's balance, the receiving side and any holding balance add up to the starting amount, the ledger shows either a reversal or one named pending hold, and the user is told which. A user-facing message alone does not pass this check
- Notification accuracy: the amount, recipient, and timestamp in the notification match the transaction record exactly
- Refund treatment: the reversal restores the right amount; verify whether fees and taxes are refunded or retained per the product policy
- Limit enforcement: checked at the moment of the transaction, not at account setup; test at the exact limit and just over it

### Lending and credit
- Eligibility is evaluated at the time of the request, not cached from a prior check
- The repayment amount shown to the user matches what is actually charged on the due date
- All required disclosures and consent steps are present, timestamped, and verifiable
- A missed payment produces the correct user communication and account state change

### Insurance
- Policy state changes (active to lapsed, claim submitted to approved) produce the correct UI update and user notification
- A claim can only be filed for events and periods the policy covers; test a claim just outside the coverage window
- Downloaded policy documents match the live policy data: verify key fields, not just that the file opens
- Two active policies do not show conflicting information on the same screen

### Onboarding and identity verification
- Each third-party verification step (ID check, document scan, database lookup) has a user-friendly failure path, not a blank screen or an error code
- A user who drops out mid-onboarding and returns picks up at the correct step, with their previous inputs intact
- A user who has already onboarded cannot start the process again and create a duplicate record
- A declined verification result shows the user a clear next step, not a dead end

### Real-time data feeds (prices, inventory, availability)
- The UI communicates clearly when data is delayed or unavailable: no silent stale display
- Threshold alerts fire at the exact configured value, not approximately
- Two users or sessions acting on the same item simultaneously produce a deterministic outcome for both
- Behaviour at time boundaries (market open, sale end, session expiry) is defined and tested

### E-commerce and marketplace
- Cart contents persist across session expiry, device switch, and a failed payment
- Two users attempting to purchase the last unit simultaneously: exactly one succeeds, the other receives a clear "no longer available" outcome
- A price change between cart addition and checkout is communicated to the user before they confirm payment
- Each order status change (confirmed, shipped, delivered, returned) triggers the correct notification and UI update

### SaaS and subscription
- Feature access changes at the exact moment of plan upgrade or trial expiry: no gap or overlap
- Features removed on downgrade are inaccessible immediately; data from the higher tier is retained or clearly archived, not silently deleted
- The invoice reflects actual usage at the correct tier price; test at tier boundaries
- A failed payment during the grace period produces the correct access state and user communication

### Developer tools and APIs
- Requests over the rate limit return a clear, actionable error with retry guidance, not a silent failure
- An expired or revoked token returns the correct error response, not an internal server error
- Webhooks retry on failure and the consumer handles a duplicate delivery without creating a duplicate record
- Paginated endpoints return a clear end-of-results signal on the last page; an empty result returns an empty list, not an error
