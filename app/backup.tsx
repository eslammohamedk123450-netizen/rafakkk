import { fs } from "@/lib/typography";
import { useState } from "react";
import { Platform, Share, Text } from "react-native";
import * as Clipboard from "expo-clipboard";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, useSulyTheme } from "@/components/suly-ui";
import { defaultStore, useAppStore } from "@/lib/app-store";
import { backupFileName, createBackup, restoreBackup, summarizeStore } from "@/lib/backup/backup";
import { getLang, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";
import { ad } from "@/lib/arabic-digits";
import { DriveBackupCard } from "@/components/drive-backup-card";

const L = (ar: string, en: string) => pick(ar, en);

function downloadOnWeb(text: string, name: string) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export default function BackupScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const [pending, setPending] = useState<ReturnType<typeof restoreBackup> | null>(null);

  const say = (ar: string, en: string) => setNote(L(ar, en));

  const exportNative = async () => {
    const code = createBackup(store);
    if (Platform.OS === "web") {
      downloadOnWeb(code, backupFileName());
      say("نُزِّلت النسخة كملف. احتفظ به في مكان آمن.", "The backup was downloaded as a file. Keep it somewhere safe.");
      return;
    }
    try {
      await Share.share({ message: code, title: backupFileName() });
    } catch {
      say("تعذّرت المشاركة. جرّب «نسخ النسخة».", "Sharing failed. Try Copy backup.");
    }
  };
  const copy = async () => {
    try {
      await Clipboard.setStringAsync(createBackup(store));
      say("نُسخت النسخة الاحتياطية. الصقها في ملاحظاتك أو أرسلها لنفسك.", "Backup copied. Paste it into your notes or send it to yourself.");
    } catch {
      say("تعذّر النسخ إلى الحافظة. جرّب مشاركة النسخة بدلًا من ذلك.", "Could not copy to the clipboard. Try sharing the backup instead.");
    }
  };
  const pasteFromClipboard = async () => {
    try {
      setText(await Clipboard.getStringAsync());
      setPending(null);
    } catch {
      say("تعذّر اللصق من الحافظة. اضغط مطولًا في الحقل والصق النص يدويًا.", "Could not paste from the clipboard. Long-press the field and paste the text by hand.");
    }
  };
  const readFileOnWeb = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json,text/plain";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (file) setText(await file.text());
    };
    input.click();
  };
  const check = () => {
    const result = restoreBackup(text, store, defaultStore);
    setPending(result);
    if (!result.ok) {
      const msg: Record<string, [string, string]> = {
        empty: ["الصق النسخة الاحتياطية أولًا.", "Paste the backup first."],
        "not-json": ["النص غير مكتمل أو ليس نسخة Rafeeq Al-Darb.", "The text is incomplete or is not a Rafeeq Al-Darb backup."],
        "not-rafeeq": ["هذه ليست نسخة احتياطية من Rafeeq Al-Darb.", "This is not a Rafeeq Al-Darb backup."],
        "newer-version": ["النسخة من إصدار أحدث من التطبيق. حدّث التطبيق أولًا.", "This backup is from a newer app version. Update the app first."],
        corrupt: ["النسخة ناقصة أو تغيّر فيها شيء. انسخها كاملة من جديد.", "The backup is cut off or was changed. Copy it again in full."],
      };
      const [ar, en] = msg[result.reason];
      say(ar, en);
    } else setNote("");
  };
  const apply = () => {
    if (!pending || !pending.ok) return;
    updateStore(() => pending.store);
    setPending(null);
    setText("");
    say("تمت الاستعادة. رجع تقدمك وإعداداتك.", "Restored. Your progress and settings are back.");
  };

  const summary = pending && pending.ok ? summarizeStore(pending.store) : null;
  const num = (n: number) => (getLang() === "ar" ? ad(n) : `${n}`);

  return (
    <AppScreen>
      <ScreenHeading title={L("نسخ احتياطي واستعادة", "Backup and restore")} subtitle={L("احفظ تقدمك قبل حذف التطبيق، واسترجعه بعد التثبيت", "Save your progress before uninstalling, bring it back after reinstalling")} showBack />
      <DriveBackupCard />
      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{L("حفظ نسخة", "Save a backup")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>
          {L("تشمل سجل الصلاة والورد والأذكار والتسبيح والمفضلة والخطط والإعدادات. لا تُرسل لأي خادم: تبقى معك.", "Includes prayer, Quran, adhkar and tasbeeh logs, favorites, plans and settings. Nothing goes to a server: it stays with you.")}
        </Text>
        <SulyButton title={Platform.OS === "web" ? L("تنزيل ملف النسخة", "Download backup file") : L("مشاركة النسخة (واتساب، ملفات، ملاحظات)", "Share backup (WhatsApp, Files, Notes)")} onPress={exportNative} />
        <SulyButton title={L("نسخ النسخة", "Copy backup")} secondary onPress={copy} />
      </SulyCard>
      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{L("استعادة نسخة", "Restore a backup")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>
          {L("الصق النص الذي حفظته. ستظهر لك خلاصة قبل أن يُستبدل أي شيء. الاستعادة تستبدل التقدم الحالي بما في النسخة.", "Paste the text you saved. You see a summary before anything is replaced. Restoring replaces current progress with the backup.")}
        </Text>
        <SulyInput label={L("نص النسخة", "Backup text")} value={text} onChangeText={(v) => { setText(v); setPending(null); }} multiline placeholder="{ ... }" />
        <SulyButton title={L("لصق من الحافظة", "Paste from clipboard")} secondary onPress={pasteFromClipboard} />
        {Platform.OS === "web" ? <SulyButton title={L("اختيار ملف", "Choose file")} secondary onPress={readFileOnWeb} /> : null}
        <SulyButton title={L("فحص النسخة", "Check backup")} onPress={check} />
        {summary ? (
          <>
            <Text style={{ color: colors.text, textAlign: startAlign(), lineHeight: fs(22) }}>
              {L(`نسخة سليمة. فيها ${num(summary.prayerDays)} يومًا من الصلاة، و${num(summary.quranPages)} صفحة قراءة، و${num(summary.favorites)} مفضلة، و${num(summary.plans)} خطة.`, `Valid backup: ${summary.prayerDays} prayer days, ${summary.quranPages} Quran pages read, ${summary.favorites} favorites, ${summary.plans} plans.`)}
            </Text>
            <SulyButton title={L("استعادة الآن (يستبدل التقدم الحالي)", "Restore now (replaces current progress)")} onPress={apply} />
          </>
        ) : null}
      </SulyCard>
      {note ? <Text style={{ color: colors.gold, textAlign: startAlign(), lineHeight: fs(22) }}>{note}</Text> : null}
    </AppScreen>
  );
}
