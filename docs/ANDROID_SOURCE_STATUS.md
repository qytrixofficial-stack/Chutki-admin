# Android source recovery status

## What was recovered from the APK

- Package ID: `com.gossaigaonbazar.admin`.
- Version: `1.1.289` / versionCode `289`.
- minSdk 24, targetSdk 36, compileSdk 36.
- Android Gradle Plugin metadata: 8.13.0.
- Capacitor runtime and the `@capacitor/local-notifications` Android plugin declaration.
- Original app icon artwork, notification small-icon path, and app resource metadata.
- Binary Android manifest, DEX bytecode, compiled resources, and packaged web frontend.

## What is reconstructed in this project

- A clean Capacitor 8.7.2 Android Gradle shell using JDK 21, AGP 8.13.0, Gradle 8.14.3, compile/target SDK 36, min SDK 24.
- `MainActivity.java` extending Capacitor `BridgeActivity`.
- App ID/name, launcher icon, notification icon, and Local Notifications plugin wiring.
- Security-hardened manifest: backups disabled, cleartext traffic disabled, and no forced debuggable flag.
- Debug variant uses `applicationIdSuffix '.recovery'` to avoid overwriting production installs.

This is a newly reconstructed shell based on the APK's runtime and manifest metadata; it is not the missing original Java/Kotlin source project.

## Still missing / not verified

- Original `settings.gradle`, Gradle wrapper JAR/scripts, and original app module source project.
- Original maintainable Java/Kotlin source files.
- Original React/Vite JSX/TSX source and source maps; only compiled JS/CSS bundles were packaged.
- Original upload/release signing keystore and passwords.
- A full Android Gradle build in this container (Android SDK and Gradle are not installed here).
- Device tests for login, admin actions, API permissions, notifications, battery restrictions, and network loss.

## Release safety

The original APK was marked `debuggable=true` and `allowBackup=true`. Those settings are not carried into the reconstructed manifest. Release signing is intentionally unconfigured. Do not claim update compatibility unless the original APK signing certificate can be matched.
