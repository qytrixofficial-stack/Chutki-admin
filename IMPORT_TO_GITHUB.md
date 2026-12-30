# Import this recovered project into GitHub

Destination repository: `qytrixofficial-stack/Chutki-admin`
Branch: `main`

This is a repository-root import. Extract the archive and upload its contents directly to the repository root (do not nest everything inside another folder).

1. Download `GB_Admin_repo_ready_import_1.1.290.zip` and extract it.
2. Open `https://github.com/qytrixofficial-stack/Chutki-admin` on branch `main`.
3. Choose **Add file → Upload files** and drag the extracted contents into the upload area. Include `web/`, `android/`, `scripts/`, `package.json`, `capacitor.config.json`, and `.github/`.
4. Commit the upload to `main`.
5. The `GB Admin Android Recovery Build` workflow will detect `web/index.html`, install Android 36 SDK / Build Tools, and build the recovery APK automatically.
6. In GitHub Actions, download artifact `GB-Admin-1.1.290-recovery-debug` from the successful run.

## Important limitations

- The debug APK uses application ID `com.gossaigaonbazar.admin.recovery`. It installs separately and does not overwrite production GB Admin.
- The original production signing keystore/private key was not recovered. This APK cannot update the production app.
- This archive contains recovered compiled frontend assets and a reconstructed Android shell, not the original React/TypeScript source project.
- The Cloudflare Worker was inspected but not changed or redeployed.
