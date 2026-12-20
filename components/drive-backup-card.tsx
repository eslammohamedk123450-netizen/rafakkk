import { fs } from "@/lib/typography";
import { useCallback, useEffect, useState } from "react";
import { Text } from "react-native";
import { SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { defaultStore, useAppStore } from "@/lib/app-store";
import { DriveError } from "@/lib/backup/drive";
import * as auth from "@/lib/backup/drive-auth";
import { clearDriveMeta, loadDriveMeta, saveDriveMeta } from "@/lib/backup/drive-meta";
import { driveClient } from "@/lib/backup/drive-runner";
import { backupNow, DEFAULT_DRIVE_META, fetchRemote, metaAfterRestore, type DriveMeta, type RemoteCheck } from "@/lib/backup/drive-sync";
import { getLang, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

const L = (ar: string, en: string) => pick(ar, en);

function errorText(e: unknown): string {
  const kind = e instanceof DriveError ? e.kind : "other";
  const m = e instanceof DriveError ? e.message : "";
  if (m === "cancelled" || m === "popup-closed") return L("أُلغي تسجيل الدخول.", "Sign-in was cancelled.");
  if (kind === "network") return L("لا يوجد اتصال بالإنترنت أو تعذّر الوصول إلى Google.", "No connection, or Google could not be reached.");
  if (kind === "quota") return L("مساحة Google Drive ممتلئة. افرّغ مساحة ثم أعد المحاولة.", "Your Google Drive is full. Free some space and try again.");
  if (kind === "rate") return L("طلبات كثيرة. حاول بعد قليل.", "Too many requests. Try again shortly.");
  if (kind === "auth") return L("انتهت صلاحية الربط. اربط الحساب من جديد.", "The connection expired. Connect the account again.");
  return L("حدث خطأ غير متوقع. حاول لاحقًا.", "Something went wrong. Try again later.");
}

function fmt(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleString(getLang() === "ar" ? "ar-EG" : undefined);
}

export function DriveBackupCard() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const [meta, setMeta] = useState<DriveMeta>(DEFAULT_DRIVE_META);
  const [signedIn, setSignedIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [conflict, setConflict] = useState(false);
  const [remote, setRemote] = useState<Extract<RemoteCheck, { found: true }> | null>(null);
  const configured = auth.isDriveConfigured();

  const refresh = useCallback(async () => {
    setMeta(await loadDriveMeta());
    setSignedIn(configured && (await auth.hasSession()));
  }, [configured]);
  useEffect(() => { void refresh(); }, [refresh]);

  const update = async (next: DriveMeta) => { setMeta(next); await saveDriveMeta(next); };
  const guard = async (fn: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setNote("");
    try { await fn(); } catch (e) { setNote(errorText(e)); } finally { setBusy(false); }
  };

  const connect = () => guard(async () => {
    const { email } = await auth.signIn();
    await update({ ...meta, email, lastError: undefined });
    setSignedIn(true);
    setNote(L("تم ربط الحساب. اضغط «احفظ الآن» أو «استعد».", "Account connected. Tap Back up now or Restore."));
  });
  const disconnect = () => guard(async () => {
    await auth.signOut();
    await clearDriveMeta();
    setMeta(DEFAULT_DRIVE_META);
    setSignedIn(false);
    setRemote(null);
    setConflict(false);
    setNote(L("فُصل الحساب. تبقى نسختك في Drive ولن يصل إليها التطبيق حتى تربط من جديد.", "Account disconnected. Your copy stays in Drive and the app cannot reach it until you connect again."));
  });
  const deleteCloud = () => guard(async () => {
    const drive = driveClient();
    const file = await drive.find();
    if (file) await drive.remove(file.id);
    await update({ ...meta, lastBackupAt: undefined, lastRemoteModified: undefined, lastChecksum: undefined });
    setNote(L("حُذفت النسخة من Drive.", "The copy was deleted from Drive."));
  });
  const run = (force: boolean) => guard(async () => {
    const out = await backupNow(driveClient(), store, meta, { force });
    if (out.status === "conflict") { setConflict(true); return; }
    if (out.status === "uploaded") { await update(out.meta); setConflict(false); setNote(L("تم الحفظ في Google Drive.", "Saved to Google Drive.")); }
  });
  const check = () => guard(async () => {
    const r = await fetchRemote(driveClient(), store, defaultStore);
    if (!r.found) { setNote(L("لا توجد نسخة في Drive بعد.", "There is no backup in Drive yet.")); return; }
    if (!r.result.ok) { setNote(L("النسخة في Drive غير صالحة أو من إصدار أحدث. حدّث التطبيق.", "The Drive copy is invalid or from a newer app version. Update the app.")); return; }
    setRemote(r);
  });
  const applyRemote = async () => {
    if (!remote || !remote.result.ok) return;
    updateStore(() => (remote.result as Extract<typeof remote.result, { ok: true }>).store);
    await update(metaAfterRestore(meta, remote));
    setRemote(null);
    setConflict(false);
    setNote(L("تمت الاستعادة من Drive.", "Restored from Drive."));
  };

  const s = remote?.summary;
  const num = (n: number) => `${n}`;
  return (
    <SulyCard>
      <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{L("نسخة على Google Drive", "Google Drive backup")}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>
        {L("تُحفظ نسختك في حسابك على Google Drive داخل مجلد خاص بالتطبيق. لا يصل التطبيق إلى ملفاتك الأخرى، ولا تمر البيانات عبر خادم لنا. تستطيع استعادتها على أي جهاز.", "Your backup is saved in your own Google Drive, in a private folder for this app. The app cannot see your other files and nothing passes through a server of ours. Restore it on any device.")}
      </Text>
      {!configured ? (
        <Text style={{ color: colors.gold, textAlign: startAlign(), lineHeight: fs(22) }}>{L("هذه الميزة لم تُفعَّل بعد في هذا الإصدار.", "This feature is not set up in this version yet.")}</Text>
      ) : !signedIn ? (
        <SulyButton title={L("ربط حساب Google", "Connect Google account")} onPress={connect} disabled={busy} />
      ) : (
        <>
          <Text style={{ color: colors.text, textAlign: startAlign() }}>{L("الحساب: ", "Account: ")}{meta.email ?? L("مرتبط", "connected")}</Text>
          <Text style={{ color: colors.muted, textAlign: startAlign() }}>{meta.lastBackupAt ? L(`آخر حفظ: ${fmt(meta.lastBackupAt)}`, `Last backup: ${fmt(meta.lastBackupAt)}`) : L("لم يُحفظ شيء بعد.", "Nothing saved yet.")}</Text>
          {meta.lastError === "conflict" ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{L("وُجدت نسخة أحدث من جهاز آخر، فتوقف الحفظ التلقائي. افتح «استعد» أو احفظ يدويًا.", "A newer copy from another device was found, so auto backup paused. Use Restore or back up by hand.")}</Text> : null}
          <SulyButton title={busy ? L("جارٍ العمل...", "Working...") : L("احفظ الآن", "Back up now")} onPress={() => run(false)} disabled={busy} />
          {conflict ? (
            <>
              <Text style={{ color: colors.gold, textAlign: startAlign(), lineHeight: fs(22) }}>{L("في Drive نسخة أحدث من جهاز آخر. الحفظ الآن يستبدلها بنسخة هذا الجهاز.", "Drive holds a newer copy from another device. Saving now replaces it with this device's data.")}</Text>
              <SulyButton title={L("استبدلها بنسخة هذا الجهاز", "Replace with this device")} secondary onPress={() => run(true)} disabled={busy} />
            </>
          ) : null}
          <SulyButton title={L("استعد من Drive", "Restore from Drive")} secondary onPress={check} disabled={busy} />
          {s ? (
            <>
              <Text style={{ color: colors.text, textAlign: startAlign(), lineHeight: fs(22) }}>
                {L(`نسخة سليمة (${fmt(remote?.modifiedTime)}): ${num(s.prayerDays)} يومًا من الصلاة، و${num(s.quranPages)} صفحة، و${num(s.favorites)} مفضلة، و${num(s.plans)} خطة.`, `Valid copy (${fmt(remote?.modifiedTime)}): ${s.prayerDays} prayer days, ${s.quranPages} Quran pages, ${s.favorites} favorites, ${s.plans} plans.`)}
              </Text>
              <SulyButton title={L("استعادة الآن (يستبدل التقدم الحالي)", "Restore now (replaces current progress)")} onPress={applyRemote} />
            </>
          ) : null}
          <SulyButton title={meta.auto ? L("الحفظ التلقائي اليومي: مفعّل", "Daily auto backup: on") : L("الحفظ التلقائي اليومي: متوقف", "Daily auto backup: off")} secondary onPress={() => update({ ...meta, auto: !meta.auto })} disabled={busy} />
          {meta.auto ? <SulyButton title={meta.wifiOnly ? L("على Wi-Fi فقط: نعم", "Wi-Fi only: yes") : L("على Wi-Fi فقط: لا", "Wi-Fi only: no")} secondary onPress={() => update({ ...meta, wifiOnly: !meta.wifiOnly })} disabled={busy} /> : null}
          <SulyButton title={L("حذف النسخة من Drive", "Delete the copy from Drive")} secondary onPress={deleteCloud} disabled={busy} />
          <SulyButton title={L("فصل الحساب", "Disconnect account")} secondary onPress={disconnect} disabled={busy} />
        </>
      )}
      {note ? <Text style={{ color: colors.gold, textAlign: startAlign(), lineHeight: fs(22) }}>{note}</Text> : null}
    </SulyCard>
  );
}
