# GB Admin Android recovery shell

This Android shell is reconstructed around the frontend extracted from the supplied GB Admin APK v1.1.289. It retains the original Android application ID, app name, Capacitor runtime configuration and Local Notifications plugin declaration.

## Debug package isolation

The original signing keystore was not present in the APK. The debug build adds .recovery to the application ID so it installs alongside the production app and cannot overwrite it. It is not a production update package. Release signing is intentionally unconfigured.

Do not remove the debug applicationIdSuffix unless the original signing certificate is recovered and verified against an installed production APK.

## Build environment

- Node.js 22
- JDK 21
- Android SDK Platform 36 and build tools
- Android Gradle Plugin 8.13.0
- Gradle 8.14.3
- Capacitor 8.7.2
- @capacitor/local-notifications 8.3.2

After the recovered web assets and Android launcher resources are imported:

    npm install --no-audit --no-fund
    npm run build
    npx cap sync android
    node scripts/verify-android.mjs
    gradle -p android assembleDebug

Expected debug package: com.gossaigaonbazar.admin.recovery.

## Security changes

- android:allowBackup=false
- android:fullBackupContent=false
- android:usesCleartextTraffic=false
- No hardcoded android:debuggable=true.
- REQUEST_INSTALL_PACKAGES permission was omitted.

The exact recovered web bundle and raster launcher assets remain in the separately supplied recovery archive; this Git repository's first import is a staging source shell, not yet a complete build input.
