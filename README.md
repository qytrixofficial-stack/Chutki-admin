# GB Admin recovered project

This is a recovered frontend and reconstructed Capacitor Android shell based on the supplied GB Admin APK v1.1.289 (versionCode 289).

## What is included

- The original compiled web frontend and static assets extracted from the APK.
- A reconstructed Capacitor Android project with package ID `com.gossaigaonbazar.admin`.
- Recovered launcher icon and notification small icon resources.
- Android manifest hardening (`allowBackup=false`, cleartext disabled, no forced `debuggable=true`).
- A separate debug package ID (`com.gossaigaonbazar.admin.recovery`) and GitHub Actions workflow for compiling it.
- Verification scripts and reports.

## Important limitations

The original React/Vite source files, original Android Java/Kotlin project, original Gradle wrapper, and original private signing keystore were not present in the APK. The main JavaScript bundle is compiled/minified; it is not the original editable component source. This project is therefore an editable build shell around the recovered web distribution, not a byte-for-byte restoration of the lost original repository.

The local runtime lacked Android SDK/Gradle, but GitHub Actions subsequently built the isolated recovery debug APK successfully. See `docs/FINAL_VERIFICATION_2026-12-30.md` for the current build, signing and backend status.

`qytrixofficial-stack/Chutki-admin` is the active GB Admin recovery/build workspace used for this APK recovery. It contains the extracted compiled frontend and reconstructed Android wrapper; it is not a restoration of the lost original React/Kotlin source repository.

## Build on a configured runner

```bash
npm install --no-audit --no-fund
npm run build
npx cap sync android
node scripts/verify-android.mjs
gradle -p android assembleDebug
```

The workflow `.github/workflows/build-android-recovery.yml` automates the isolated debug build on GitHub Actions.


## Backend integration status

The deployed `chutki-api` Worker now contains the D1-backed Admin Return Management routes and supporting Rider/Store return APIs. See `docs/BACKEND_WORKER_STATUS.md` and `docs/API_ENDPOINTS.md`. Authenticated end-to-end testing in the installed Rider and Store apps remains outstanding because their editable client sources are not available in the connected workspace.
