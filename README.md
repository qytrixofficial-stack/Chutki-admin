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

No Android APK was compiled in the current runtime because Android SDK and Gradle are not installed and npm dependency installation timed out. See `docs/FINAL_VERIFICATION_2026-12-30.md`.

The canonical Master Admin GitHub repository is currently inaccessible through the connected account. Do not push into the empty `qytrixofficial-stack/Chutki-admin` repository or another app repository as a workaround. See `GITHUB_RECOVERY_STATUS.md`.

## Build on a configured runner

```bash
npm install --no-audit --no-fund
npm run build
npx cap sync android
node scripts/verify-android.mjs
gradle -p android assembleDebug
```

The workflow `.github/workflows/build-android-recovery.yml` automates the isolated debug build on GitHub Actions.
