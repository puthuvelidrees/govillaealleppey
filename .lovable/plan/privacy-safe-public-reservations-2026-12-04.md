# Privacy-safe public reservations

## Goal
Keep `/reserved` useful as a trust signal while protecting guests' identities. Do not change the existing booking rules or publish the site.

## Work
- Leave `src/main.tsx` unchanged: the reported `React.handleClose` error is absent and the project typecheck passes.
- Keep guest names, phone numbers, and real booking reference IDs visible only to authorized admins.
- Limit the public reservation view to date, time, duration, boat, status, and the actual booking source; remove its hashed booking identifier and expose no guest-identifying fields.
- Keep admin reservation details behind the existing protected booking view and admin row-level access.
- Add a focused regression test for the public-safe field set, then run relevant tests and typecheck.

## Technical details
Update the existing public `booking_slots` view through Lovable Cloud migration, and update `/reserved` data loading so anonymous visitors read only that view while admins continue using the protected `booking_reservations` view. Do not modify generated client files or alter booking/payment behavior.
