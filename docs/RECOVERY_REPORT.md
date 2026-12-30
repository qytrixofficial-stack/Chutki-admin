# GB Admin APK recovery report

## Application identity

- App: GB Admin
- Application ID: com.gossaigaonbazar.admin
- Supplied APK: 1.1.289 / versionCode 289
- Minimum SDK: 24
- Target/compile SDK: 36
- Android Gradle Plugin metadata: 8.13.0
- Runtime: Capacitor
- Web directory: dist
- Notification small icon: ic_stat_gb_admin

## Frontend

The APK packaged a compiled/minified JavaScript frontend and CSS. The original editable React/Vite component tree and source maps were not found. The supplied recovery archive contains the extracted web distribution.

## Android wrapper

A new Capacitor Android shell was reconstructed from package identity, manifest metadata, Capacitor configuration and plugin declarations. It uses Capacitor 8.7.2, AGP 8.13.0, Gradle 8.14.3, JDK 21 and Android SDK 36. Static Android configuration checks passed 17/17 in the recovery environment.

The debug variant uses com.gossaigaonbazar.admin.recovery so it cannot overwrite the production installation. A full Gradle APK build has not been run in the local recovery environment.

## Backend

The frontend references https://chutki-api.nurhussainpramanik15.workers.dev. The deployed chutki-api Worker was inspected read-only and exposed 16 source modules. It was not modified or redeployed. No Worker source or secrets are included in this repository import.

## Not recoverable from the APK alone

- Original React/Vite JSX/TSX component source.
- Original Java/Kotlin project.
- Source maps.
- Original private signing keystore.
- Backend secrets and database contents.

## Security

The uploaded APK manifest included debuggable=true and allowBackup=true. The reconstructed manifest disables backups and cleartext traffic and does not force debuggability. Release signing remains unconfigured until the original signing certificate is verified.
