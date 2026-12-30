# Android recovery configuration verification

The local static verification script `node scripts/verify-android.mjs` passed **17/17** checks:

- application ID and `dist` web directory
- AGP 8.13.0
- minSdk 24, compileSdk/targetSdk 36
- versionCode 290 for the next test build
- debug-only `.recovery` application ID suffix
- original release application ID retained
- `allowBackup=false` and `fullBackupContent=false`
- `usesCleartextTraffic=false`
- no hardcoded `debuggable=true`
- notification and exact-alarm permissions
- notification status icon resource present
- Local Notifications plugin project wiring present
- Capacitor `BridgeActivity` present
- no release signing configuration without the original key

The recovered web build passed 7/7 checks. The local HTTP preview returned status 200 for `/`, the main JavaScript bundle, CSS, and PWA manifest.

**No Android APK artifact was produced by this container.** It has Java but no Android SDK or Gradle installation. The GitHub Actions workflow is configured to install the required JDK/Android SDK/Gradle toolchain and build an isolated debug APK.
