import { describe, expect, it } from "vitest";
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

// Expo Router يرفض وجود app/x.tsx بجانب مجلد app/x/ ويترك الموقع أبيض بالكامل.
function dirs(root: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(root)) {
    const p = join(root, name);
    if (statSync(p).isDirectory()) {
      out.push(p, ...dirs(p));
    }
  }
  return out;
}

describe("app routes", () => {
  it("no file route shares a name with a route directory", () => {
    const root = join(__dirname, "..", "app");
    const clashes = dirs(root).filter((d) => !/\/\(.*\)$/.test(d) && [".tsx", ".ts", ".web.tsx", ".native.tsx", ".ios.tsx", ".android.tsx"].some((e) => existsSync(d + e)));
    expect(clashes).toEqual([]);
  });
});
