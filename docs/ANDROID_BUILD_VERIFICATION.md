# Android recovery configuration verification

The local static verification script passed 17/17 checks in the recovery environment, covering:

- Application ID and dist web directory.
- AGP 8.13.0; minSdk 24; compileSdk/targetSdk 36.
- Test versionCode 290 and debug-only .recovery application ID suffix.
- Original release application ID retained.
- Backup and cleartext traffic disabled.
- No hardcoded debuggable flag.
- Notification and exact-alarm permissions.
- Notification icon resource and Local Notifications plugin wiring.
- Capacitor BridgeActivity.
- No release signing configuration without the original key.

The recovered frontend passed 7/7 checks in the local recovery environment.

No Android APK artifact was produced in that environment. Android SDK and Gradle were not installed there. This repository staging import also needs the recovered web assets and launcher resources before it can build.
