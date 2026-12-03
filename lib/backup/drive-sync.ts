import type { AppStore } from "../app-store";
import { createBackup, restoreBackup, summarizeStore, type RestoreResult } from "./backup";
import type { DriveClient } from "./drive";

/** Per-device sync state. Kept outside the app store on purpose, so it is never part of a backup. */
export type DriveMeta = {
  email?: string;
  auto: boolean;
  wifiOnly: boolean;
  lastBackupAt?: string;
  /** Drive modifiedTime of the remote file as this device last saw it (after upload or restore). */
  lastRemoteModified?: string;
  /** Checksum of the data last uploaded, to skip uploads when nothing changed. */
  lastChecksum?: string;
  lastError?: string;
};
export const DEFAULT_DRIVE_META: DriveMeta = { auto: false, wifiOnly: true };

export const AUTO_BACKUP_INTERVAL_MS = 20 * 60 * 60 * 1000;

export type BackupOutcome =
  | { status: "uploaded"; meta: DriveMeta }
  | { status: "unchanged"; meta: DriveMeta }
  /** Another device uploaded since this device last synced. Nothing was overwritten. */
  | { status: "conflict"; remoteModified: string };

function checksumOfBackup(text: string): string {
  return (JSON.parse(text) as { checksum: string }).checksum;
}

/** `force` = the user confirmed replacing a newer copy from another device. */
export async function backupNow(drive: DriveClient, store: AppStore, meta: DriveMeta, opts: { force?: boolean; now?: Date; skipIfUnchanged?: boolean } = {}): Promise<BackupOutcome> {
  const now = opts.now ?? new Date();
  const text = createBackup(store, now);
  const checksum = checksumOfBackup(text);
  const remote = await drive.find();
  if (remote && meta.lastRemoteModified && remote.modifiedTime !== meta.lastRemoteModified && !opts.force) {
    return { status: "conflict", remoteModified: remote.modifiedTime };
  }
  // A remote copy this device never synced with (new install, new device) is also a conflict, so a fresh install cannot wipe the cloud copy.
  if (remote && !meta.lastRemoteModified && !opts.force) return { status: "conflict", remoteModified: remote.modifiedTime };
  if (opts.skipIfUnchanged && remote && meta.lastChecksum === checksum) return { status: "unchanged", meta };
  const saved = await drive.upload(text, remote?.id);
  return { status: "uploaded", meta: { ...meta, lastBackupAt: now.toISOString(), lastRemoteModified: saved.modifiedTime, lastChecksum: checksum, lastError: undefined } };
}

export type RemoteCheck = { found: false } | { found: true; fileId: string; modifiedTime: string; result: RestoreResult; summary: ReturnType<typeof summarizeStore> | null };

/** Downloads and validates the cloud copy. Nothing is applied: the UI shows the summary and asks first. */
export async function fetchRemote(drive: DriveClient, current: AppStore, defaults: AppStore): Promise<RemoteCheck> {
  const remote = await drive.find();
  if (!remote) return { found: false };
  const text = await drive.download(remote.id);
  const result = restoreBackup(text, current, defaults);
  return { found: true, fileId: remote.id, modifiedTime: remote.modifiedTime, result, summary: result.ok ? summarizeStore(result.store) : null };
}

/** After the user applied a restore, this device is in sync with that remote version. */
export function metaAfterRestore(meta: DriveMeta, remote: { modifiedTime: string }, now = new Date()): DriveMeta {
  return { ...meta, lastRemoteModified: remote.modifiedTime, lastBackupAt: now.toISOString(), lastChecksum: undefined, lastError: undefined };
}

export function shouldAutoBackup(args: { meta: DriveMeta; now: Date; wifi: boolean | "unknown"; configured: boolean; signedIn: boolean }): boolean {
  const { meta, now, wifi, configured, signedIn } = args;
  if (!configured || !signedIn || !meta.auto) return false;
  if (meta.wifiOnly && wifi === false) return false;
  if (!meta.lastBackupAt) return true;
  const last = Date.parse(meta.lastBackupAt);
  return !Number.isFinite(last) || now.getTime() - last >= AUTO_BACKUP_INTERVAL_MS;
}
