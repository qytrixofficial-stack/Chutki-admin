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
