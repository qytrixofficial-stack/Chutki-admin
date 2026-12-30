# GB Admin recovery — verification update (30 December 2026)

## Verified in the local recovery environment

- Node.js v22.16.0.
- Recovered web distribution copied and validated.
- Frontend integrity checks: 7/7 passed.
- Android shell static checks: 17/17 passed.
- Android XML resources: 7/7 parsed successfully.
- JavaScript bundles and service worker passed Node syntax checks.
- Local HTTP preview: index, JavaScript, CSS, manifest and PWA icon returned HTTP 200; missing asset returned 404 as expected.

## Build blockers

- Android SDK, sdkmanager, aapt, apksigner and Gradle were not installed in the local recovery environment.
- npm dependency installation timed out in that environment.
- Therefore no Android APK was compiled there.

## Repository import status

The user selected qytrixofficial-stack/Chutki-admin as the GitHub destination. This staging import contains textual Android shell configuration, verification scripts and recovery documentation. The recovered web distribution and raster launcher assets remain in the separately supplied recovery archive and are not yet in Git. The repo is not yet a complete runnable import.

## Signing and release safety

The debug variant uses applicationIdSuffix '.recovery' so it installs separately. The release variant retains com.gossaigaonbazar.admin but has no signing config. The original private signing keystore was not recovered. Do not claim update compatibility without verifying the original signing certificate.

## Backend

The APK frontend references https://chutki-api.nurhussainpramanik15.workers.dev. The connected Cloudflare account listed Worker chutki-api; a read-only source download exposed 16 modules. The Worker was not modified or redeployed.
