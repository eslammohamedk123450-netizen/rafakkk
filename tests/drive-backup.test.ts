import { describe, expect, it } from "vitest";
import type { AppStore } from "../lib/app-store";
import { DEFAULT_FASTING_STATE } from "../lib/fasting/plan";
import { DEFAULT_QADA_STATE } from "../lib/qada/plan";
import { DEFAULT_PATHS_STATE } from "../lib/paths/progress";
import { DEFAULT_MEMORIZE_STATE } from "../lib/memorize/plan";
import { BACKUP_FILE_NAME, createDriveClient, DriveError } from "../lib/backup/drive";
import { AUTO_BACKUP_INTERVAL_MS, backupNow, DEFAULT_DRIVE_META, fetchRemote, metaAfterRestore, shouldAutoBackup } from "../lib/backup/drive-sync";

const prayer = { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false };
const defaults = {
  theme: "system", location: null, prayerLogs: {}, quranReader: { lastPage: 1, bookmarkPage: null, pagesReadByDate: {} },
  dailyLesson: { lastDate: null, streak: 0, best: 0 }, favorites: [], scoreEnabled: false,
  notificationPrefs: { enabled: false, prayers: { fajr: prayer }, messageCategories: { prayer: false }, dailyLimit: 3 },
  memorize: DEFAULT_MEMORIZE_STATE, fasting: DEFAULT_FASTING_STATE, qada: DEFAULT_QADA_STATE, paths: DEFAULT_PATHS_STATE, khatmaPlan: null,
} as unknown as AppStore;
const store = { ...defaults, favorites: ["a"], prayerLogs: { "2026-12-01": { fajr: "completed" } } } as unknown as AppStore;

type Call = { url: string; method: string; body?: string; auth?: string };
/** In-memory fake of the Drive endpoints the client uses. */
function fakeDrive(opts: { file?: { id: string; modifiedTime: string; content: string }; failWith?: number; first401?: boolean } = {}) {
  const state = { file: opts.file ?? null as null | { id: string; modifiedTime: string; content: string }, calls: [] as Call[], clock: 0, tokens: [] as boolean[] };
  let sent401 = false;
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status });
  const fetchImpl = async (url: string, init: RequestInit = {}) => {
    const headers = (init.headers ?? {}) as Record<string, string>;
    state.calls.push({ url, method: init.method ?? "GET", body: init.body as string | undefined, auth: headers.Authorization });
    if (opts.first401 && !sent401) { sent401 = true; return json({}, 401); }
    if (opts.failWith) return json({ error: { errors: [{ reason: opts.failWith === 403 ? "storageQuotaExceeded" : "x" }] } }, opts.failWith);
    const method = init.method ?? "GET";
    if (url.includes("/upload/")) {
      const parts = (init.body as string).split(/\r\n--rafeeq[a-z0-9]+(?:--)?/).filter((x) => x.includes("\r\n\r\n"));
      const content = parts[1].split("\r\n\r\n")[1];
      state.clock++;
      state.file = { id: state.file?.id ?? "f1", modifiedTime: `2026-12-03T00:00:0${state.clock}Z`, content };
      return json({ id: state.file.id, name: BACKUP_FILE_NAME, modifiedTime: state.file.modifiedTime });
    }
    if (method === "DELETE") { state.file = null; return new Response(null, { status: 204 }); }
    if (url.includes("alt=media")) return new Response(state.file!.content);
    return json({ files: state.file ? [{ id: state.file.id, name: BACKUP_FILE_NAME, modifiedTime: state.file.modifiedTime }] : [] });
  };
  const client = createDriveClient(async (force) => { state.tokens.push(!!force); return force ? "fresh" : "tok"; }, fetchImpl);
  return { state, client };
}

describe("drive client", () => {
  it("lists only the appDataFolder backup and sends the bearer token", async () => {
    const { state, client } = fakeDrive();
    expect(await client.find()).toBeNull();
    expect(state.calls[0].url).toContain("spaces=appDataFolder");
    expect(decodeURIComponent(state.calls[0].url)).toContain(`name = '${BACKUP_FILE_NAME}'`);
    expect(state.calls[0].auth).toBe("Bearer tok");
  });
  it("creates in appDataFolder, then updates the same file", async () => {
    const { state, client } = fakeDrive();
    const a = await client.upload('{"x":1}');
    expect(state.calls[0].method).toBe("POST");
    expect(state.calls[0].body).toContain('"parents":["appDataFolder"]');
    await client.upload('{"x":2}', a.id);
    expect(state.calls[1].method).toBe("PATCH");
    expect(state.calls[1].body).not.toContain("parents");
    expect(state.file?.content).toBe('{"x":2}');
  });
  it("retries once with a fresh token after 401", async () => {
    const { state, client } = fakeDrive({ first401: true });
    await client.find();
    expect(state.tokens).toEqual([false, true]);
    expect(state.calls[1].auth).toBe("Bearer fresh");
  });
  it("maps errors", async () => {
    await expect(fakeDrive({ failWith: 403 }).client.find()).rejects.toMatchObject({ kind: "quota" });
    await expect(fakeDrive({ failWith: 429 }).client.find()).rejects.toMatchObject({ kind: "rate" });
    await expect(fakeDrive({ failWith: 500 }).client.find()).rejects.toMatchObject({ kind: "http", status: 500 });
    const offline = createDriveClient(async () => "t", async () => { throw new Error("offline"); });
    await expect(offline.find()).rejects.toBeInstanceOf(DriveError);
    await expect(offline.find()).rejects.toMatchObject({ kind: "network" });
  });
});

describe("drive backup logic", () => {
  it("first backup uploads and records what this device saw", async () => {
    const { client, state } = fakeDrive();
    const out = await backupNow(client, store, DEFAULT_DRIVE_META, { now: new Date("2026-12-03T10:00:00Z") });
    expect(out.status).toBe("uploaded");
    if (out.status !== "uploaded") return;
    expect(out.meta.lastRemoteModified).toBe(state.file!.modifiedTime);
    expect(JSON.parse(state.file!.content).app).toBe("rafeeq");
    expect(JSON.parse(state.file!.content).data.location).toBeNull();
  });
  it("skips an unchanged auto backup", async () => {
    const { client, state } = fakeDrive();
    const first = await backupNow(client, store, DEFAULT_DRIVE_META);
    if (first.status !== "uploaded") throw new Error("x");
    const before = state.calls.length;
    const second = await backupNow(client, store, first.meta, { skipIfUnchanged: true });
    expect(second.status).toBe("unchanged");
    expect(state.calls.slice(before).some((c) => c.url.includes("/upload/"))).toBe(false);
  });
  it("does not overwrite a newer copy from another device, unless forced", async () => {
    const { client, state } = fakeDrive();
    const first = await backupNow(client, store, DEFAULT_DRIVE_META);
    if (first.status !== "uploaded") throw new Error("x");
    state.file!.modifiedTime = "2026-12-04T00:00:00Z"; // another device wrote
    const mine = { ...store, favorites: ["a", "b"] } as AppStore;
    const blocked = await backupNow(client, mine, first.meta);
    expect(blocked).toEqual({ status: "conflict", remoteModified: "2026-12-04T00:00:00Z" });
    const forced = await backupNow(client, mine, first.meta, { force: true });
    expect(forced.status).toBe("uploaded");
  });
  it("a fresh install with a cloud copy cannot wipe it by backing up first", async () => {
    const { client } = fakeDrive({ file: { id: "f1", modifiedTime: "2026-12-01T00:00:00Z", content: "{}" } });
    expect((await backupNow(client, defaults, DEFAULT_DRIVE_META)).status).toBe("conflict");
  });
  it("restore: validates the cloud copy, summarises it, applies nothing by itself", async () => {
    const { client } = fakeDrive();
    await backupNow(client, store, DEFAULT_DRIVE_META);
    const r = await fetchRemote(client, defaults, defaults);
    expect(r.found && r.result.ok).toBe(true);
    if (!r.found || !r.result.ok) return;
    expect(r.summary?.prayerDays).toBe(1);
    expect(r.summary?.favorites).toBe(1);
    expect(metaAfterRestore(DEFAULT_DRIVE_META, r).lastRemoteModified).toBe(r.modifiedTime);
  });
  it("restore reports a corrupt cloud copy and an empty Drive", async () => {
    expect((await fetchRemote(fakeDrive().client, defaults, defaults))).toEqual({ found: false });
    const bad = fakeDrive({ file: { id: "f1", modifiedTime: "t", content: "{not json" } });
    const r = await fetchRemote(bad.client, defaults, defaults);
    expect(r.found && !r.result.ok).toBe(true);
  });
});

describe("auto backup schedule", () => {
  const now = new Date("2026-12-03T10:00:00Z");
  const base = { now, wifi: true as boolean | "unknown", configured: true, signedIn: true };
  const on = { ...DEFAULT_DRIVE_META, auto: true };
  it("needs configuration, sign-in and the toggle", () => {
    expect(shouldAutoBackup({ ...base, meta: on })).toBe(true);
    expect(shouldAutoBackup({ ...base, meta: on, configured: false })).toBe(false);
    expect(shouldAutoBackup({ ...base, meta: on, signedIn: false })).toBe(false);
    expect(shouldAutoBackup({ ...base, meta: DEFAULT_DRIVE_META })).toBe(false);
  });
  it("runs about once a day", () => {
    const recent = new Date(now.getTime() - AUTO_BACKUP_INTERVAL_MS + 60000).toISOString();
    const old = new Date(now.getTime() - AUTO_BACKUP_INTERVAL_MS - 60000).toISOString();
    expect(shouldAutoBackup({ ...base, meta: { ...on, lastBackupAt: recent } })).toBe(false);
    expect(shouldAutoBackup({ ...base, meta: { ...on, lastBackupAt: old } })).toBe(true);
  });
  it("honours Wi-Fi only, but not when Wi-Fi cannot be detected", () => {
    expect(shouldAutoBackup({ ...base, meta: on, wifi: false })).toBe(false);
    expect(shouldAutoBackup({ ...base, meta: on, wifi: "unknown" })).toBe(true);
    expect(shouldAutoBackup({ ...base, meta: { ...on, wifiOnly: false }, wifi: false })).toBe(true);
  });
});
