# API endpoint inventory recovered from the compiled frontend

Base URL: `https://chutki-api.nurhussainpramanik15.workers.dev`

The following route strings were found in the production JavaScript bundle. This is not a live health check, and it does not confirm methods, authorization, or current availability.

- `/api/auth/login`
- `/api/auth/me`
- `/api/admin/actions`
- `/api/admin/cms-images/hero`
- `/api/admin/dashboard-data`
- `/api/admin/documents`
- `/api/admin/financial-summary`
- `/api/admin/management-users`
- `/api/admin/orders/assign-rider`
- `/api/admin/orders/location`
- `/api/admin/orders/status`
- `/api/admin/referral-risk`
- `/api/admin/referral-risk/review`
- `/api/admin/referrals/management`
- `/api/admin/returns`
- `/api/admin/returns/assign-branch`
- `/api/admin/returns/branch-settings`
- `/api/admin/returns/close-quarantine`
- `/api/admin/returns/review-refund`
- `/api/admin/rider-earnings`
- `/api/admin/rider-kyc`
- `/api/admin/rider-security-logs`
- `/api/admin/rider-sos`
- `/api/admin/riders`
- `/api/admin/riders/reset-password`
- `/api/admin/riders/update`
- `/api/admin/store-applications`
- `/api/admin/store-applications/review`
- `/api/admin/stores/reset-password`
- `/api/admin/test`


## Return Management routes currently deployed — 30 December 2026

The routes below have been confirmed in the currently deployed `chutki-api` Worker source. Route presence is not the same as a completed authenticated device-to-backend test.

| Panel | Method | Route | Purpose |
|---|---|---|---|
| Admin | GET | `/api/admin/returns` | Return cases, eligible branches, counters and policy |
| Admin | POST | `/api/admin/returns/branch-settings` | Enable/disable receiving branch |
| Admin | POST | `/api/admin/returns/assign-branch` | Assign a refused return to an eligible nearby branch |
| Admin | POST | `/api/admin/returns/review-refund` | Approve/reject prepaid wallet refund |
| Admin | POST | `/api/admin/returns/close-quarantine` | Transfer sellable stock to original Store or write off |
| Rider | POST | `/api/rider/returns/contact-attempt` | Record server-timestamped customer contact attempt |
| Rider | POST | `/api/rider/returns/customer-unavailable` | Start return after required calls, wait and GPS checks |
| Rider | GET | `/api/rider/returns` | View Rider's return cases |
| Store | GET | `/api/store/returns` | View original/receiving Store return cases |
| Store | POST | `/api/store/returns/decision` | Accept or refuse return as original Store |
| Store | POST | `/api/store/returns/receive` | Record physical receipt and item inspection |

The Rider and Store routes are backend APIs only at this stage. Their existing installed clients have not been rebuilt to call them.

## Customer return tracking — 31 December 2026

| Panel | Method | Route | Purpose |
|---|---|---|---|
| Customer | GET | `/api/customer/returns` | List only the authenticated customer's return cases, item inspections and event timeline |

The endpoint is backed by `order_return_cases`, `order_return_case_items` and `order_return_events`. It uses the authenticated customer identity from the Bearer token; callers cannot provide another customer's ID. The Customer app's Orders tab now contains a Returns tracker that reads this endpoint and refreshes while the tab is open.

The endpoint returns case `id`, `items[]` and `events[]` for the tracker. A return record must already exist; this endpoint does not let the customer create or approve a customer-unavailable return. That flow is initiated by the assigned Rider only after the server validates contact attempts, waiting period, current GPS and distance to the saved delivery pin.

The Customer Android APK v1.1.684 was built by GitHub Actions and re-signed with the same permanent Chutki User signing certificate used by v1.1.683. Automated TypeScript and web build checks passed. Authenticated device-to-Worker testing is still pending.

