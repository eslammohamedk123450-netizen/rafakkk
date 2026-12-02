// الاستخدام: npx tsx scripts/make-latest-json.ts --version-name 1.0.4 --version-code 1234 --apk-url <رابط> [--size <بايت>] > latest.json
import { buildLatestJson } from "../lib/updates/latest-json";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}
const versionName = arg("version-name");
const versionCode = Number(arg("version-code"));
const apkUrl = arg("apk-url");
const size = arg("size");
if (!versionName || !Number.isInteger(versionCode) || versionCode <= 0 || !apkUrl) {
  console.error("usage: make-latest-json.ts --version-name X --version-code N --apk-url URL [--size BYTES]");
  process.exit(1);
}
process.stdout.write(JSON.stringify(buildLatestJson({ versionName, versionCode, apkUrl, size: size ? Number(size) : undefined }), null, 2) + "\n");
