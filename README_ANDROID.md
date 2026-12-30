# GB Admin Android recovery shell

This Android shell is reconstructed around the byte-for-byte frontend extracted from `GB Admin.apk` v1.1.289.
It uses the original Android application ID, app name, app icon, Capacitor runtime configuration and Local Notifications plugin declaration.

## Why the debug build uses a different package ID

The original signing keystore was not present in the uploaded APK. The debug build adds `.recovery` to the application ID so it installs alongside the existing production app and cannot overwrite it. It is **not** a production update package. The `release` build keeps `com.gossaigaonbazar.admin`, but no release keystore has been configured.

Do not remove the debug `applicationIdSuffix` unless the original signing certificate has been recovered and verified against an installed production APK. A new signing key cannot update an installation signed by the old key.

## Build environment

- Node.js 22
- JDK 21
- Android SDK Platform 36 and build tools
- Android Gradle Plugin 8.13.0
- Gradle 8.14.3
- Capacitor `8.7.2`
- `@capacitor/local-notifications` `8.3.2`

```bash
npm install
npm run build
npx cap sync android
node scripts/verify-android.mjs
gradle -p android assembleDebug
```

The APK output is `android/app/build/outputs/apk/debug/app-debug.apk` and its package ID is `com.gossaigaonbazar.admin.recovery`.

## Security changes versus uploaded APK

- `android:allowBackup` is now `false`.
- `android:fullBackupContent` is now `false`.
- `android:usesCleartextTraffic` is now `false`.
- No `android:debuggable="true"` is set in the manifest. Android tooling sets debuggability for the debug variant only.
- The broad `REQUEST_INSTALL_PACKAGES` permission found in the uploaded APK is omitted; add it back only if a reviewed, user-consented installer flow actually requires it.

## What is not yet verified

- A full Android Gradle build in this current container (Android SDK/Gradle are not installed here).
- Live login/API workflows on a physical device.
- Notification scheduling/delivery after device reboot and after Android 13+ permission prompts.
- Release signing/update compatibility with current production installations.

GitHub Actions workflow `.github/workflows/build-android-recovery.yml` performs the Android debug build on a runner with the required Android toolchain.
