/** Minimal Google Drive v3 client for the app's private appDataFolder. No SDK: plain fetch, so it is testable and works on web and Android. */
export const BACKUP_FILE_NAME = "rafeeq-backup.json";
const API = "https://www.googleapis.com/drive/v3";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3";

export type DriveErrorKind = "auth" | "quota" | "rate" | "network" | "http";
export class DriveError extends Error {
  constructor(public kind: DriveErrorKind, public status?: number, message?: string) {
    super(message ?? `drive-${kind}${status ? `-${status}` : ""}`);
  }
}

export type DriveFile = { id: string; name: string; modifiedTime: string; size?: string };
type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

async function toError(res: Response): Promise<DriveError> {
  let reason = "";
  try {
    const body = await res.json();
    reason = body?.error?.errors?.[0]?.reason ?? body?.error?.status ?? "";
  } catch {
    /* body is optional */
  }
  if (res.status === 401) return new DriveError("auth", 401);
  if (res.status === 403 && /storageQuotaExceeded|quota/i.test(reason) && !/rate/i.test(reason)) return new DriveError("quota", 403);
  if (res.status === 429 || (res.status === 403 && /rate|userRateLimit/i.test(reason))) return new DriveError("rate", res.status);
  if (res.status === 403) return new DriveError("auth", 403, "drive-forbidden");
  return new DriveError("http", res.status);
}

/** `getToken(true)` must return a freshly refreshed token; it is called once after a 401. */
export function createDriveClient(getToken: (forceRefresh?: boolean) => Promise<string>, fetchImpl: FetchLike = (u, i) => fetch(u, i)) {
  async function call(url: string, init: RequestInit = {}): Promise<Response> {
    const run = async (force: boolean) => {
      const token = await getToken(force);
      try {
        return await fetchImpl(url, { ...init, headers: { ...(init.headers as Record<string, string> | undefined), Authorization: `Bearer ${token}` } });
      } catch {
        throw new DriveError("network");
      }
    };
    let res = await run(false);
    if (res.status === 401) res = await run(true);
    if (!res.ok) throw await toError(res);
    return res;
  }

  async function find(): Promise<DriveFile | null> {
    const q = encodeURIComponent(`name = '${BACKUP_FILE_NAME}' and trashed = false`);
    const url = `${API}/files?spaces=appDataFolder&q=${q}&orderBy=modifiedTime%20desc&pageSize=10&fields=${encodeURIComponent("files(id,name,modifiedTime,size)")}`;
    const body = (await (await call(url)).json()) as { files?: DriveFile[] };
    return body.files?.[0] ?? null;
  }

  async function download(id: string): Promise<string> {
    return (await call(`${API}/files/${encodeURIComponent(id)}?alt=media`)).text();
  }

  /** Creates the file in appDataFolder, or replaces the content of `existingId`. Returns the new modifiedTime. */
  async function upload(text: string, existingId?: string): Promise<DriveFile> {
    const boundary = "rafeeq" + Math.random().toString(36).slice(2);
    const meta = existingId ? { name: BACKUP_FILE_NAME } : { name: BACKUP_FILE_NAME, parents: ["appDataFolder"] };
    const body = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${text}\r\n--${boundary}--`;
    const url = existingId
      ? `${UPLOAD}/files/${encodeURIComponent(existingId)}?uploadType=multipart&fields=id,name,modifiedTime,size`
      : `${UPLOAD}/files?uploadType=multipart&fields=id,name,modifiedTime,size`;
    const res = await call(url, { method: existingId ? "PATCH" : "POST", headers: { "Content-Type": `multipart/related; boundary=${boundary}` }, body });
    return (await res.json()) as DriveFile;
  }

  async function remove(id: string): Promise<void> {
    await call(`${API}/files/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  return { find, download, upload, remove };
}
export type DriveClient = ReturnType<typeof createDriveClient>;
