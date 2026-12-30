import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const checks = [];
function check(name, condition, detail = '') {
  checks.push({ name, pass: Boolean(condition), detail });
}

const config = JSON.parse(read('capacitor.config.json'));
const appGradle = read('android/app/build.gradle');
const manifest = read('android/app/src/main/AndroidManifest.xml');
const capSettings = read('android/capacitor.settings.gradle');
const capBuild = read('android/app/capacitor.build.gradle');

check('Capacitor app ID', config.appId === 'com.gossaigaonbazar.admin', config.appId);
check('webDir', config.webDir === 'dist', config.webDir);
check('AGP 8.13.0', read('android/build.gradle').includes("com.android.tools.build:gradle:8.13.0"));
check('Android compile/target SDK 36', read('android/build.gradle').includes('compileSdkVersion = 36') && read('android/build.gradle').includes('targetSdkVersion = 36'));
check('min SDK 24', read('android/build.gradle').includes('minSdkVersion = 24'));
check('Recovered versionCode 289 -> next test build 290', /versionCode\s+290/.test(appGradle));
check('Debug package isolated', /applicationIdSuffix\s+'\.recovery'/.test(appGradle));
check('Original release ID retained', /applicationId\s*=\s*'com\.gossaigaonbazar\.admin'/.test(appGradle));
check('Backups disabled', /android:allowBackup="false"/.test(manifest) && /android:fullBackupContent="false"/.test(manifest));
check('Cleartext network disabled', /android:usesCleartextTraffic="false"/.test(manifest));
check('No forced debuggable flag', !/android:debuggable="true"/.test(manifest));
check('Notification permission', /android\.permission\.POST_NOTIFICATIONS/.test(manifest));
check('Exact-alarm permission', /android\.permission\.SCHEDULE_EXACT_ALARM/.test(manifest));
check('Notification status icon', fs.existsSync(path.join(root, 'android/app/src/main/res/drawable/ic_stat_gb_admin.xml')));
check('Local notifications native module', capSettings.includes('capacitor-local-notifications') && capBuild.includes('capacitor-local-notifications'));
check('MainActivity extends Capacitor BridgeActivity', /extends BridgeActivity/.test(read('android/app/src/main/java/com/gossaigaonbazar/admin/MainActivity.java')));
check('Release signing deliberately not configured', !/signingConfig\s*=/.test(appGradle));

for (const c of checks) console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
const failed = checks.filter(c => !c.pass);
console.log(`\n${checks.length - failed.length}/${checks.length} Android recovery checks passed.`);
if (failed.length) process.exitCode = 1;
