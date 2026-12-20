import { fs } from "@/lib/typography";
import { useState } from "react";
import { Platform, Share, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, useSulyTheme } from "@/components/suly-ui";
import { QrCode } from "@/components/qr-code";
import { useAppStore } from "@/lib/app-store";
import { BADGES } from "@/lib/growth/badges";
import { buildInviteUrl, inviteMessage } from "@/lib/growth/invite";
import { cleanName } from "@/lib/growth/state";
import { getLang, rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";
import { ad } from "@/lib/arabic-digits";
import { safeIcon } from "@/lib/safe-icon";

const L = (ar: string, en: string) => pick(ar, en);

export default function ProfileScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const g = store.growth;
  const [name, setName] = useState(g.name);
  const [note, setNote] = useState("");
  const url = g.inviteCode ? buildInviteUrl(g.inviteCode, g.name) : "";
  const earned = BADGES.filter((b) => b.id in g.badges);
  const num = (n: number) => (getLang() === "ar" ? ad(n) : `${n}`);

  const saveName = () => { updateStore((cur) => ({ ...cur, growth: { ...cur.growth, name: cleanName(name) } })); setNote(L("حُفظ الاسم على جهازك.", "Name saved on your device.")); };
  const countShare = () => updateStore((cur) => ({ ...cur, growth: { ...cur.growth, invitesShared: cur.growth.invitesShared + 1 } }));
  const share = async () => {
    if (!url) return;
    try {
      if (Platform.OS === "web" && typeof navigator !== "undefined" && !navigator.share) {
        await Clipboard.setStringAsync(inviteMessage(url, g.name));
        setNote(L("نُسخت الدعوة. الصقها في أي محادثة.", "Invite copied. Paste it into any chat."));
        countShare();
        return;
      }
      const result = await Share.share({ message: inviteMessage(url, g.name) });
      if (result.action === Share.sharedAction) countShare();
    } catch { setNote(L("تعذّرت المشاركة.", "Sharing failed.")); }
  };
  const copy = async () => {
    if (!url) return;
    try { await Clipboard.setStringAsync(url); setNote(L("نُسخ الرابط.", "Link copied.")); }
    catch { setNote(L("تعذّر نسخ الرابط. اضغط مطولًا على الرابط أعلاه لنسخه.", "Could not copy the link. Long-press the link above to copy it.")); }
  };

  return (
    <AppScreen>
      <ScreenHeading title={L("ملفي وشاراتي", "My profile and badges")} subtitle={L("كل شيء هنا محفوظ على جهازك فقط", "Everything here is stored on your device only")} showBack />
      <SulyCard>
        <SulyInput label={L("اسمك (اختياري، يظهر في رابط دعوتك)", "Your name (optional, appears in your invite link)")} value={name} onChangeText={setName} maxLength={24} />
        <SulyButton title={L("حفظ الاسم", "Save name")} secondary onPress={saveName} />
        {g.invitedBy ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>{g.invitedByName ? L(`جئت من دعوة ${g.invitedByName}.`, `You came from ${g.invitedByName}'s invite.`) : L("جئت من رابط دعوة.", "You came from an invite link.")}</Text> : null}
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{L("شاراتي", "My badges")} · {num(earned.length)}/{num(BADGES.length)}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{L("تُمنح من سجلاتك على الجهاز. هي تذكير لطيف وليست حكمًا على عبادتك.", "Earned from your logs on this device. A gentle reminder, not a judgment of your worship.")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 10 }}>
          {BADGES.map((b) => {
            const on = b.id in g.badges;
            return (
              <View key={b.id} style={{ width: "47%", flexGrow: 1, padding: 12, borderRadius: 16, backgroundColor: colors.surface, opacity: on ? 1 : 0.55, gap: 4, alignItems: "center" }}>
                <MaterialCommunityIcons name={safeIcon(b.icon)} size={28} color={on ? colors.gold : colors.muted} />
                <Text style={{ color: colors.text, fontWeight: "700", textAlign: "center" }}>{L(b.ar, b.en)}</Text>
                <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: "center" }}>{on ? g.badges[b.id] : L(b.hintAr, b.hintEn)}</Text>
              </View>
            );
          })}
        </View>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{L("ادعُ صديقًا", "Invite a friend")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{L("هذا رابطك الشخصي. يفتح الموقع ويتذكر التطبيق من دعاه على جهاز صديقك فقط. لا نعرف من ثبّت التطبيق، لأنه لا يوجد خادم يعدّ ذلك.", "This is your personal link. It opens the site and your friend's device remembers who invited them. We cannot count who installed the app, because there is no server to count it.")}</Text>
        {url ? <View style={{ alignItems: "center", paddingVertical: 8 }}><QrCode value={url} /></View> : null}
        <Text selectable style={{ color: colors.text, textAlign: "center", fontSize: fs(12) }}>{url}</Text>
        <SulyButton title={L("مشاركة الدعوة", "Share invite")} onPress={share} />
        <SulyButton title={L("نسخ الرابط", "Copy link")} secondary onPress={copy} />
        <Text style={{ color: colors.muted, textAlign: startAlign() }}>{L(`شاركتَ الدعوة ${num(g.invitesShared)} مرة من هذا الجهاز.`, `You shared your invite ${g.invitesShared} times from this device.`)}</Text>
      </SulyCard>
      {note ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{note}</Text> : null}
    </AppScreen>
  );
}
