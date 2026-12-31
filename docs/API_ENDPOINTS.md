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

## Customer panel scope — 31 December 2026

A dedicated Customer Returns tab is not part of the requested workflow and has been removed from the Customer app source. Customers do not initiate, approve, reject, or manage customer-unavailable returns.

The deployed `GET /api/customer/returns` endpoint remains read-only and is not used by a Customer Returns UI. The return workflow is initiated only by the assigned Rider after server-side contact-attempt, waiting-period, fresh-GPS and saved-delivery-pin checks. The operational hand-offs are Rider → Original Store → Admin (alternate branch if refused) → Receiving Store → Admin final disposition.

