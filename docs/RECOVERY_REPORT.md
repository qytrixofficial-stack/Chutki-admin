# GB Admin APK recovery report

## Recovered application identity

- Display name: GB Admin
- Android application ID: `com.gossaigaonbazar.admin`
- Uploaded APK version name: `1.1.289`
- Uploaded APK version code: `289`
- Minimum SDK: 24
- Target SDK: 36
- Compile SDK: 36
- Android Gradle Plugin metadata: 8.13.0
- Runtime: Capacitor
- Web directory: `dist`
- Notification small icon: `ic_stat_gb_admin`
- Notification icon tint: `#16a34a`

## Frontend

The exact packaged web directory was extracted under `web/`. It includes `index.html`, the main minified JavaScript bundle, CSS, code-split chunks, fonts, icons, PWA manifest, and service worker. The primary bundle is approximately 1.66 MB. The static frontend build and server smoke test passed: HTML, JS, CSS, and manifest returned HTTP 200.

The original editable React/Vite component tree and source maps were not found in the APK. The minified bundle is preserved unchanged.

## Android wrapper

A new Capacitor Android shell was reconstructed from the package identity, manifest metadata, Capacitor configuration, and plugin list. It uses Capacitor 8.7.2, AGP 8.13.0, Gradle 8.14.3, JDK 21, and Android SDK 36. The Android configuration verification script passed 17/17 checks.

The debug variant uses `com.gossaigaonbazar.admin.recovery` so it cannot overwrite the production installation. A full Gradle APK build has not been run in this container because Android SDK/Gradle are not installed. The GitHub Actions workflow is included to build the debug APK on an Android-enabled runner.

## Backend integration

The bundled frontend references `https://chutki-api.nurhussainpramanik15.workers.dev`. The worker name `chutki-api` was found in the connected Cloudflare account and its source download succeeded read-only during this recovery. The deployed Worker contained 16 source modules and was last modified on 2026-12-30. Its source was inspected but not redeployed or modified. This archive does not include the Worker source files or any secrets/database contents.

## Not recoverable from the APK alone

- Original React/Vite component source (`src/`, JSX/TSX/TS modules).
- Original package manifest and lockfile.
- Source maps.
- Original Android Gradle project and maintainable Java/Kotlin source.
- Original private signing keystore.
- Cloudflare D1 data and secret values.

## Security observations

The uploaded APK manifest had `debuggable=true` and `allowBackup=true`. The reconstructed manifest disables backups and cleartext traffic and does not force a debuggable release. The broad `REQUEST_INSTALL_PACKAGES` permission from the uploaded APK was not copied into the new shell because no reviewed installer flow was recovered.

The debug APK is not a production update. Release signing remains blocked until the original signing certificate is verified.
