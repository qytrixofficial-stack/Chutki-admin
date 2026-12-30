# GB Admin recovery — verification update (30 December 2026)

## Verified in the current runtime

- Node.js runtime: v22.16.0.
- Rebuilt the recovered web distribution with `node scripts/build.mjs`.
- Frontend integrity checks: **7/7 passed** (`node scripts/verify.mjs`).
- Android shell static checks: **17/17 passed** (`node scripts/verify-android.mjs`).
- Android XML resources: **7/7 parsed successfully**.
- Recovered JavaScript bundles and service worker passed Node syntax checks.
- Local preview HTTP smoke test: `/`, the main JS bundle, CSS, PWA manifest, and 512px PWA icon returned HTTP 200; a missing `.js` asset returned HTTP 404 as expected.
- Original APK SHA-256 recorded in `checksums/original-apk.sha256`.

## Build blockers — not passed

- No Android SDK, `sdkmanager`, `aapt`, `apksigner`, or Gradle executable is installed in this runtime.
- `npm install --no-audit --no-fund` timed out, and no `node_modules` or lockfile was created. The Node-based frontend copy and verification scripts do not require third-party packages; the Capacitor Android sync/build does.
- Therefore, **no APK was compiled in this runtime**. The GitHub Actions workflow is configured to install Node 22, JDK 21, Android SDK, Gradle 8.14.3, install Capacitor dependencies, sync Android, and build the isolated debug APK.

## GitHub destination status

The connected GitHub account can currently see `qytrixofficial-stack/Chutki-admin`, but that repository is empty and is not the canonical Master Admin repository. The required repository `loanwisurau16-dot/chutki-admin-upgrade-` returns 404 from the connected GitHub integration. The similarly remembered `loanwisurau16-dot/Admin-panel-cloud` is also not accessible. No source was pushed to an alternative repository, and no unrelated repository was overwritten.

## Signing and release safety

- The debug variant uses `applicationIdSuffix '.recovery'`, so it installs separately and cannot overwrite the production package.
- The release variant keeps `com.gossaigaonbazar.admin` but has no signing config.
- The original APK does not contain the original private signing keystore. The recovery bundle therefore cannot produce an update-compatible production APK without recovery of that keystore or an explicit migration/reinstall plan.

## Backend

- The APK frontend references `https://chutki-api.nurhussainpramanik15.workers.dev`.
- The connected Cloudflare account lists Worker `chutki-api`; it was inspected read-only. The source response exposed 16 modules. No Worker was modified or redeployed during this recovery.


## Superseding recovery and backend update — 30 December 2026

The earlier sections above record the state before the GitHub import and Cloudflare return-workflow deployment. Current status:

- The recovered web frontend assets are now present in `qytrixofficial-stack/Chutki-admin` on `main`.
- GitHub Actions run [52753515736](https://github.com/qytrixofficial-stack/Chutki-admin/actions/runs/52753515736) completed successfully and produced the isolated debug artifact `GB-Admin-1.1.290-recovery-debug`.
- The artifact package is `com.gossaigaonbazar.admin.recovery`; it is not an update for the installed production package. The original release signing key remains unavailable.
- Cloudflare Worker `chutki-api` was updated. Latest deployed Worker version: `483b44ef-5740-4b44-bd4c-f17b9b287f0e` (100% traffic), created 2026-12-30T15:23:16Z. Existing 16 Worker modules and DB/R2/secrets bindings were preserved.
- Deployed Return Management routes now cover Admin case listing, branch settings/assignment, prepaid refund review, quarantine closure, Rider contact-attempt logging/customer-unavailable reporting, and Store return decision/receipt.
- New D1 return tables were created without populating test cases. The latest read-only audit reported 0 return cases, 0 contact attempts, 0 stock credits and 0 leftover write guards; the pre-existing 109 orders, 209 products and 23 delivery-earning rows remained unchanged.
- `PRAGMA foreign_key_check` returned no rows after the schema update.

## Test boundary

Worker route strings, deployed version metadata, bindings, and D1 schema/integrity were verified. Authenticated end-to-end API calls and a real Rider-to-Store-to-Admin return were not run. No production order, wallet or product stock was changed for testing.

The Admin APK frontend already contains the Return Management screen and its Admin API calls. However, the connected Rider Management repository is not available, and the Store repository contains DEX recovery indexes rather than editable Kotlin source. The new Rider and Store API endpoints are deployed, but their currently installed APK screens have not yet been updated or runtime-tested against them.