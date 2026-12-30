# Android source recovery status

## Recovered APK metadata

- Package ID: com.gossaigaonbazar.admin
- Version: 1.1.289 / versionCode 289
- minSdk 24, targetSdk 36, compileSdk 36
- Android Gradle Plugin 8.13.0
- Capacitor runtime and Local Notifications plugin declaration
- Android manifest, DEX bytecode, compiled resources and packaged web frontend

## Reconstructed shell

- Capacitor 8.7.2 Android Gradle shell.
- JDK 21, AGP 8.13.0, Gradle 8.14.3, SDK 36.
- MainActivity extends Capacitor BridgeActivity.
- App ID/name and Local Notifications plugin wiring.
- Hardened manifest: backups disabled, cleartext disabled, no forced debuggable flag.
- Debug variant uses applicationIdSuffix '.recovery'.

This is a newly reconstructed shell, not the missing original Java/Kotlin source project.

## Missing or unverified

- Original Gradle wrapper JAR/scripts.
- Original React/Vite JSX/TSX source and source maps.
- Original Android app source project.
- Original upload/release signing keystore and passwords.
- Full Android Gradle build in the recovery container.
- Device tests for login, Admin actions, APIs and notifications.

Do not claim update compatibility unless the original APK signing certificate can be matched.
