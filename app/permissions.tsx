import { useRouter } from "expo-router";
import { AdhanGuaranteeCard } from "@/components/adhan-guarantee-card";
import { AppScreen, ScreenHeading, SulyButton } from "@/components/suly-ui";
import { useLanguage } from "@/lib/i18n";
import { readGuideAck, writeGuideAck } from "@/lib/permissions/guide";

export default function PermissionsScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const finish = async () => {
    await writeGuideAck({ ...(await readGuideAck()), seen: true });
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)");
  };
  return (
    <AppScreen floatingBackOnPress={null}>
      <ScreenHeading title={t("perm.screen.title")} subtitle={t("perm.screen.subtitle")} showBack onBack={() => void finish()} />
      <AdhanGuaranteeCard />
      <SulyButton title={t("perm.finish")} onPress={() => void finish()} />
    </AppScreen>
  );
}
