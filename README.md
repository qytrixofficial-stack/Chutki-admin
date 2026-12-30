# GB Admin Recovery — staging import

This repository is the destination explicitly selected for the GB Admin APK recovery on 30 December 2026.

## Recovery identity

- App: GB Admin
- Android application ID: `com.gossaigaonbazar.admin`
- Uploaded APK version: `1.1.289` (versionCode 289)
- Recovery test version: `1.1.290-recovery` (versionCode 290)
- Runtime: Capacitor
- Backend URL recovered from the frontend: `https://chutki-api.nurhussainpramanik15.workers.dev`

## What this initial repository commit contains

- Reconstructed Capacitor Android Gradle shell and Android manifest.
- Android security-hardening changes (backup disabled, cleartext disabled, no hardcoded debuggable flag).
- Frontend build/verification scripts and source metadata.
- Recovery and backend inventory documentation.
- The exact recovered web distribution and original binary Android launcher assets remain in the supplied recovery archive and are not yet represented as Git blobs in this initial staging commit. Therefore this repository is **not yet a complete runnable import** until those assets are added.

## Important limitations

The APK contains a compiled/minified JavaScript frontend, not the original editable React/Vite component source. The original Java/Kotlin project, Gradle wrapper JAR/scripts, and private signing keystore were not present in the APK. This is a reconstructed shell around recovered compiled assets, not a byte-for-byte restoration of the lost source repository.

The connected Cloudflare account exposed the deployed `chutki-api` Worker source as 16 modules in a read-only inspection. The Worker was not modified, and its source or secrets are not included here.

No update-compatible production APK can be created until the original signing certificate/keystore is recovered and verified. The debug variant is deliberately isolated as `com.gossaigaonbazar.admin.recovery`.

## Next import step

Add the recovered `web/` distribution and the binary Android `mipmap/` assets from the recovery archive, then run:

```bash
npm install --no-audit --no-fund
npm run build
npx cap sync android
node scripts/verify-android.mjs
gradle -p android assembleDebug
```

Do not deploy or modify the production Cloudflare Worker as part of frontend recovery.
