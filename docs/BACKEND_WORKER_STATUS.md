# Backend Worker recovery status

## Verified Worker

- Worker name: `chutki-api`
- The Worker name matches the backend host referenced by the recovered frontend: `chutki-api.nurhussainpramanik15.workers.dev`.
- Last modified (Cloudflare API): `2026-12-30T05:13:05.717468Z` (10:43:05 IST).
- Cloudflare reports a module-based Worker with a `fetch` handler.
- A read-only script download from Cloudflare succeeded and returned 16 source modules.

## Source module inventory

- `index.js`
- `delivery-pricing.mjs`
- `management-rbac.mjs`
- `phone-verification.mjs`
- `paytm-checksum.mjs`
- `store-payout-limits.mjs`
- `referral-abuse.mjs`
- `store-earnings-ledger.mjs`
- `checkout-math.mjs`
- `customer-cod-restriction.mjs`
- `hero-banner-images.mjs`
- `maintenance-access.mjs`
- `trip-earnings.mjs`
- `pickup-code-crypto.mjs`
- `rider-dispatch.mjs`
- `store-schedule.mjs`

The Worker was not edited, deployed, or rolled back during recovery. The module source is **not embedded in this ZIP**; it remains available in the connected Cloudflare account. Do not substitute an older Worker or change production bindings based only on frontend extraction.


## Return Management integration — deployed 30 December 2026

The deployed `chutki-api` Worker was updated through its script-content endpoint while preserving the existing 16 modules and Worker settings/bindings.

Added D1-backed routes:

- Admin: `GET /api/admin/returns`
- Admin: `POST /api/admin/returns/assign-branch`
- Admin: `POST /api/admin/returns/branch-settings`
- Admin: `POST /api/admin/returns/review-refund`
- Admin: `POST /api/admin/returns/close-quarantine`
- Rider: `POST /api/rider/returns/contact-attempt`
- Rider: `POST /api/rider/returns/customer-unavailable`
- Rider: `GET /api/rider/returns`
- Store: `GET /api/store/returns`
- Store: `POST /api/store/returns/decision`
- Store: `POST /api/store/returns/receive`

New D1 tables:

- `order_return_cases`
- `order_return_case_items`
- `order_return_events`
- `order_return_contact_attempts`
- `store_return_settings`
- `order_return_inventory_credits`
- `order_return_write_guards`

Safety rules implemented:

- Admin branch assignment is limited to active, approved, open, GPS-enabled Stores with return receiving enabled, within the configured branch radius. A missing original-Store GPS pin blocks distance-based assignment.
- Rider contact attempts are timestamped by the Worker, not trusted from client-supplied timestamps. Customer-unavailable reports require the configured attempt count, elapsed wait, fresh Rider GPS and proximity to the customer delivery pin.
- Return cases snapshot the order's item lines. Original Stores can accept or refuse; an Admin can route refused cases to another eligible branch.
- Prepaid refunds are credited to the customer wallet once, with a ledger reference and audit event. COD refunds are not automatically approved.
- Sellable item quantities are credited to the original Store only after Admin confirms physical transfer. Write-off does not add stock. Quarantine closure is serialized so conflicting dispositions cannot both apply.
- Rider return compensation is calculated from the normal checkout-trip earning configuration. Existing pending Rider earnings are incremented; a settled earning blocks return creation for manual review.

Verification boundary:

- Worker deployment and route strings were confirmed through the Cloudflare API. Existing bindings and seven secret bindings remained present.
- D1 return tables exist, are initially empty, and `PRAGMA foreign_key_check` returned no rows.
- No production order, wallet balance, product stock, or return-case row was changed as a test.
- Authenticated end-to-end requests from the Admin, Rider and Store apps have not yet been exercised. The Rider and Store original editable clients are not available in the connected GitHub workspace; adding backend routes does not by itself update those installed APKs.
- The Admin APK's recovered compiled frontend already contains the Return Management calls, but the recovered project does not include its original editable React/TypeScript source.
