# Architecture rules

- Multiple-selection questions use `multi_choice` and JSON string arrays; shared answer helpers count each selected option per respondent and format exports without changing single-choice answers.

- Public school partnership pages resolve a database-backed `schools.join_slug`; school membership and credit eligibility always remain email-domain enforced so URL parameters cannot grant benefits.
- The pitch deck and platform administration functions verify the authenticated email claim against the configured owner because only the app owner may access them.
- Platform analytics aggregates full-table data in a service-only database function after the server verifies the app owner's authenticated email claim, preventing capped admin lists from distorting reports.
- School-assisted survey tracking uses explicit, revocable school grants and returns only eligible students' index number, department, and response state; it never broadens faculty roles or exposes identity and answer data.
## Search Console integration
- Search visibility data lives in `search_console_settings`/`search_console_snapshots` (service-role only); all Google calls go through the connector gateway in `src/lib/search-console.functions.ts`, owner-gated via `isAppOwnerClaims`, with the runtime list-then-select property workflow — never hardcode a GSC property.
- The daily refresh is pg_cron job `search-console-refresh` POSTing to `/api/public/cron/search-console-refresh` with the `x-cron-secret` header stored in `cron_config`; the secret is re-synced whenever the owner opens the status function.
- Public entity data is canonicalized in root Organization/WebSite JSON-LD and `/facts` SoftwareApplication schema; `llms.txt` points machine readers to evidence pages so product claims stay consistent.

- Official contact and sending addresses are independent of the authenticated owner identity; contact updates must never change access control.
- Survey-owner results use snapshot-bounded, count-checked response batches and bounded profile queries so exports never silently accept capped data.
- All spreadsheet exports use the shared formula-neutralizing CSV serializer so alternate export entry points retain the same protection.
- Keep the CSV serializer in the browser-safe cell helper and re-export it from reporting so tracking exports do not load chart/PDF dependencies.
- Faculty roster authorization uses protected academic domains, not editable school names; detail reads re-check domains even for existing watchlist entries.
- Stamp promo creators in a database trigger and keep attribution immutable so direct administrative writes cannot bypass self-redemption protection.
- Guard Boost activation on both survey inserts and updates with an active matching paid Boost; trusted payment settlement remains server-only.
- Partner payouts use a service-only locked database transaction and immutable milestone ledger; expected progress prevents duplicate confirmations and paid targets cannot be edited.
- Conversion payment and enquiry events originate from database transitions; public interaction tracking cannot report payments or identify callers, and aggregate reporting stays owner-gated.
- Credit bundles declare fixed-GHS or converted-USD prices in the shared catalog; checkout computes amounts server-side so display changes cannot control billing.
- Payment feedback uses allowlisted provider-state mappings and preserves pending references for rechecks; only terminal failures offer retry to reduce duplicate payments.
- CI installs with `bun install --frozen-lockfile` because bun.lock is the lockfile kept in sync with dependency changes; package-lock.json may lag.
- Signup school hints are validated and loaded through a fail-soft helper so malformed links or optional partnership lookup failures cannot block registration; verified email domains remain authoritative.
- `.env` stays committed (it holds only the public backend URL and publishable key); untracking it makes published builds crash with missing backend settings.
- Public (signed-out) server functions never read account records; lead alerts go only to the configured owner address so anonymous requests cannot trigger staff lookups.
- Donations close as failed only on the provider's final failure and only from pending, because the reference is the sole handle and callers are anonymous; donor names pass `safeDonorName` before storage and receipts.
- Donation receipts are emailed only when the donation was linked at checkout to the signed-in donor's own account address; all other donors get the receipt on screen, so typed addresses never receive mail.
- School administrators cannot grant survey tracking to their own account; the grant gate requires a different recipient.
