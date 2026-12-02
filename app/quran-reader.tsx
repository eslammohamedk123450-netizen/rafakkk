import { useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import {
  getQuranPage,
  getSurahStartPage,
  QURAN_PAGE_COUNT,
  QURAN_SURAHS,
} from "@/lib/quran";
import { getAyahTafsir, TAFSIR_SOURCE_LABEL } from "@/lib/quran/tafsir";
import { khatmaStatus } from "@/lib/quran/khatma-plan";
import { rowDir, startAlign, useLanguage, writingDir } from "@/lib/i18n";
import { ShareCardModal } from "@/components/share-card-modal";
import { canShareAsCard, type ShareCardData } from "@/lib/share-card";
import { getQuranVerse } from "@/lib/quran";
import { searchQuran, QURAN_SEARCH_MIN_CHARS } from "@/lib/quran/search";

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function arabicNumber(value: number) {
  return `${value}`.replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

function clampPage(value: number) {
  return Math.max(1, Math.min(QURAN_PAGE_COUNT, value));
}

export default function QuranReaderScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const num = (n: number) => (lang === "ar" ? arabicNumber(n) : String(n));
  const page = clampPage(store.quranReader.lastPage || 1);
  const [pageDraft, setPageDraft] = useState<string | null>(null);
  const [surahPickerVisible, setSurahPickerVisible] = useState(false);
  const [fontSize, setFontSize] = useState(27);
  const [notice, setNotice] = useState("");
  const [shareCard, setShareCard] = useState<ShareCardData | null>(null);
  const [searchText, setSearchText] = useState("");
  const [foundAyah, setFoundAyah] = useState<{ surah: number; ayah: number } | null>(null);
  const searchResult = useMemo(() => searchQuran(searchText), [searchText]);
  const [selectedAyah, setSelectedAyah] = useState<{ surah: number; ayah: number } | null>(null);
  const today = localDateKey(new Date(), store.location?.timeZone);
  const verses = useMemo(() => getQuranPage(page), [page]);
  const currentSurah = QURAN_SURAHS.find((surah) => surah.id === verses[0]?.surah);
  const pagesReadToday = store.quranReader.pagesReadByDate[today] ?? [];
  const pageIsRead = pagesReadToday.includes(page);
  const khatma = store.khatmaPlan ? khatmaStatus(store.khatmaPlan, today, store.quranReader.pagesReadByDate) : null;
  const khatmaPortion = khatma && !khatma.completed ? khatma.portion : null;
  const pageIsBookmarked = store.quranReader.bookmarkPage === page;

  const goToPage = (target: number) => {
    const nextPage = clampPage(target);
    setSelectedAyah(null);
    setFoundAyah(null);
    setPageDraft(null);
    setNotice("");
    updateStore((current) => ({
      ...current,
      quranReader: { ...current.quranReader, lastPage: nextPage },
    }));
  };

  const submitPage = () => {
    const parsed = Number.parseInt(pageDraft ?? `${page}`, 10);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > QURAN_PAGE_COUNT) {
      setNotice(`أدخل رقم صفحة من ١ إلى ${arabicNumber(QURAN_PAGE_COUNT)}.`);
      return;
    }
    goToPage(parsed);
  };

  const togglePageRead = () => {
    const nextPages = new Set(pagesReadToday);
    if (pageIsRead) nextPages.delete(page);
    else nextPages.add(page);
    updateStore((current) => ({
      ...current,
      quranReader: {
        ...current.quranReader,
        lastPage: page,
        pagesReadByDate: {
          ...current.quranReader.pagesReadByDate,
          [today]: [...nextPages].sort((a, b) => a - b),
        },
      },
    }));
    setNotice(pageIsRead ? "أُزيل تسجيل قراءة الصفحة لهذا اليوم." : "سُجلت الصفحة ضمن قراءة اليوم.");
  };

  const toggleBookmark = () => {
    updateStore((current) => ({
      ...current,
      quranReader: {
        ...current.quranReader,
        lastPage: page,
        bookmarkPage: current.quranReader.bookmarkPage === page ? null : page,
      },
    }));
    setNotice(pageIsBookmarked ? "أُزيلت العلامة المرجعية." : "حُفظت هذه الصفحة كعلامة مرجعية.");
  };

  const openSurah = (surahNumber: number) => {
    const startPage = getSurahStartPage(surahNumber);
    setSurahPickerVisible(false);
    if (startPage) goToPage(startPage);
  };

  return (
    <AppScreen floatingBackOnPress={null} scrollTopKey={page}>
      <ScreenHeading
        title="المصحف الشريف"
        subtitle="قراءة محلية محفوظة على هذا الجهاز"
        showBack
      />

      <SulyCard>
        <View style={{ flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center" }}>
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: 18 }}>{currentSurah?.name ?? "سورة"}</Text>
          <Text style={{ color: colors.muted }}>الصفحة {arabicNumber(page)} من {arabicNumber(QURAN_PAGE_COUNT)}</Text>
        </View>
        <View style={{ flexDirection: rowDir(), gap: 8 }}>
          <View style={{ flex: 1 }}><SulyButton title="السورة" secondary onPress={() => setSurahPickerVisible(true)} /></View>
        </View>
        <View style={{ flexDirection: rowDir(), alignItems: "flex-end", gap: 8 }}>
          <View style={{ flex: 1 }}><SulyInput label="اذهب إلى صفحة" value={pageDraft ?? `${page}`} onChangeText={setPageDraft} keyboardType="number-pad" returnKeyType="go" onSubmitEditing={submitPage} /></View>
          <View style={{ width: 105 }}><SulyButton title="انتقل" onPress={submitPage} /></View>
        </View>
        <View style={{ flexDirection: rowDir(), gap: 8 }}>
          <View style={{ flex: 1 }}><SulyButton title={pageIsRead ? "إلغاء تسجيل الصفحة" : "سجّل الصفحة مقروءة"} secondary onPress={togglePageRead} /></View>
          <View style={{ flex: 1 }}><SulyButton title={pageIsBookmarked ? "إزالة العلامة" : "احفظ علامة"} secondary onPress={toggleBookmark} /></View>
        </View>
        {store.quranReader.bookmarkPage !== null ? <SulyButton title={`العودة إلى العلامة · الصفحة ${arabicNumber(store.quranReader.bookmarkPage)}`} secondary onPress={() => goToPage(store.quranReader.bookmarkPage!)} /> : null}
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 13 }}>
          قرأت {arabicNumber(pagesReadToday.length)} صفحة اليوم. {store.quranReader.bookmarkPage ? `علامتك عند الصفحة ${arabicNumber(store.quranReader.bookmarkPage)}.` : "يمكنك وضع علامة للعودة إلى موضع تختاره."}
        </Text>
        {notice ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{notice}</Text> : null}
      </SulyCard>

      {khatmaPortion ? (
        <SulyCard style={{ gap: 6 }}>
          <Text style={{ color: colors.gold, fontWeight: "800", textAlign: startAlign(), fontSize: 14 }}>{t("reader.khatma.title")}</Text>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 15 }}>
            {t("khatma.fromTo", { from: num(khatmaPortion.fromPage), to: num(khatmaPortion.toPage) })}
          </Text>
          <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>
            {khatma?.portionDoneToday
              ? t("reader.khatma.done")
              : t("reader.khatma.progress", { read: num(khatma?.portionReadToday ?? 0), total: num(khatmaPortion.pages) })}
          </Text>
          <SulyButton title={t("reader.khatma.goto")} secondary onPress={() => goToPage(khatmaPortion.fromPage)} />
        </SulyCard>
      ) : null}
      <SulyCard>
        <SulyInput label={t("quranSearch.label")} value={searchText} onChangeText={setSearchText} placeholder={t("quranSearch.placeholder")} returnKeyType="search" />
        {searchText.trim().length > 0 && searchResult.total === 0 ? (
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 13 }}>
            {searchText.trim().length < QURAN_SEARCH_MIN_CHARS ? t("quranSearch.short") : t("quranSearch.none")}
          </Text>
        ) : null}
        {searchResult.total > 0 ? (
          <>
            <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: 13, fontWeight: "700" }}>
              {searchResult.total > searchResult.hits.length
                ? t("quranSearch.countMore", { n: arabicNumber(searchResult.total), shown: arabicNumber(searchResult.hits.length) })
                : t("quranSearch.count", { n: arabicNumber(searchResult.total) })}
            </Text>
            <ScrollView nestedScrollEnabled style={{ maxHeight: 340 }} keyboardShouldPersistTaps="handled">
              {searchResult.hits.map((hit) => (
                <Pressable
                  key={`${hit.surah}:${hit.ayah}`}
                  onPress={() => {
                    goToPage(hit.page);
                    setFoundAyah({ surah: hit.surah, ayah: hit.ayah });
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={t("quranSearch.open", { surah: QURAN_SURAHS.find((x) => x.id === hit.surah)?.name ?? "", ayah: arabicNumber(hit.ayah), page: arabicNumber(hit.page) })}
                  style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 4 }}
                >
                  <Text numberOfLines={3} style={{ color: colors.text, fontFamily: "Amiri", fontSize: 19, lineHeight: 32, textAlign: "right", writingDirection: "rtl" }}>{hit.text}</Text>
                  <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>
                    {t("quranSearch.ref", { surah: QURAN_SURAHS.find((x) => x.id === hit.surah)?.name ?? "", ayah: arabicNumber(hit.ayah), page: arabicNumber(hit.page) })}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </>
        ) : null}
      </SulyCard>

      <SulyCard style={{ backgroundColor: colors.card, paddingHorizontal: 18, paddingVertical: 24 }}>
        <View style={{ alignItems: "center", marginBottom: 16, gap: 4 }}>
          <Text style={{ color: colors.text, fontWeight: "700", fontSize: 18 }}>{currentSurah?.name ?? ""}</Text>
          <Text style={{ color: colors.muted, fontSize: 13 }}>صفحة {arabicNumber(page)}</Text>
        </View>
        <Text style={{ color: colors.muted, textAlign: "center", fontSize: 13, marginBottom: 12 }}>
          اضغط على أي آية ليظهر تفسيرها.
        </Text>
        <Text
          style={{
            color: colors.text,
            fontFamily: "Amiri",
            fontSize,
            lineHeight: Math.round(fontSize * 2.05),
            textAlign: "justify",
            writingDirection: writingDir(),
          }}
        >
          {verses.map((verse) => (
            <Text
              key={`${verse.surah}:${verse.ayah}`}
              onPress={() => setSelectedAyah(selectedAyah?.surah === verse.surah && selectedAyah.ayah === verse.ayah ? null : { surah: verse.surah, ayah: verse.ayah })}
              style={(selectedAyah?.surah === verse.surah && selectedAyah.ayah === verse.ayah) || (foundAyah?.surah === verse.surah && foundAyah.ayah === verse.ayah) ? { backgroundColor: colors.border } : undefined}
            >
              {verse.text}{" "}
              <Text style={{ color: colors.gold, fontSize: Math.round(fontSize * 0.72) }}>
                ﴿{arabicNumber(verse.ayah)}﴾
              </Text>{" "}
            </Text>
          ))}
        </Text>
        {selectedAyah ? (
          <View style={{ marginTop: 16, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
            <Text style={{ color: colors.gold, fontWeight: "700", textAlign: startAlign() }}>
              تفسير الآية {arabicNumber(selectedAyah.ayah)} من سورة {QURAN_SURAHS.find((surah) => surah.id === selectedAyah.surah)?.name ?? ""}
            </Text>
            <Text style={{ color: colors.text, textAlign: startAlign(), writingDirection: writingDir(), fontSize: 17, lineHeight: 30 }}>
              {getAyahTafsir(selectedAyah.surah, selectedAyah.ayah) ?? "لا يتوفر تفسير لهذه الآية."}
            </Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>المصدر: {TAFSIR_SOURCE_LABEL}</Text>
            {(() => {
              const verse = getQuranVerse(selectedAyah.surah, selectedAyah.ayah);
              if (!verse) return null;
              if (!canShareAsCard(verse.text)) return <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>{t("shareCard.tooLong")}</Text>;
              return (
                <SulyButton
                  title={t("shareCard.button")}
                  secondary
                  onPress={() => setShareCard({
                    kind: "ayah",
                    text: verse.text,
                    heading: t("shareCard.heading.ayah"),
                    reference: t("shareCard.ref.ayah", { surah: QURAN_SURAHS.find((x) => x.id === verse.surah)?.name ?? "", ayah: arabicNumber(verse.ayah) }),
                  })}
                />
              );
            })()}
            <Pressable onPress={() => setSelectedAyah(null)} accessibilityRole="button" style={{ alignSelf: "flex-start", padding: 6 }}>
              <Text style={{ color: colors.gold, fontWeight: "700" }}>إغلاق</Text>
            </Pressable>
          </View>
        ) : null}
        {verses.length === 0 ? <Text style={{ color: colors.muted, textAlign: "center" }}>تعذر تحميل هذه الصفحة من البيانات المحلية.</Text> : null}
        <View style={{ flexDirection: rowDir(), justifyContent: "center", alignItems: "center", gap: 12, marginTop: 18 }}>
          <Pressable onPress={() => setFontSize((size) => Math.max(20, size - 2))} accessibilityRole="button" style={{ padding: 8 }}><Text style={{ color: colors.gold, fontWeight: "700" }}>أصغر</Text></Pressable>
          <Text style={{ color: colors.muted }}>حجم الخط</Text>
          <Pressable onPress={() => setFontSize((size) => Math.min(36, size + 2))} accessibilityRole="button" style={{ padding: 8 }}><Text style={{ color: colors.gold, fontWeight: "700" }}>أكبر</Text></Pressable>
        </View>
      </SulyCard>

      <View style={{ flexDirection: rowDir(), gap: 8 }}>
        <View style={{ flex: 1 }}><SulyButton title="السابقة" secondary disabled={page <= 1} onPress={() => goToPage(page - 1)} /></View>
        <View style={{ flex: 1 }}><SulyButton title="التالية" disabled={page >= QURAN_PAGE_COUNT} onPress={() => goToPage(page + 1)} /></View>
      </View>

      <Modal visible={surahPickerVisible} transparent animationType="slide" onRequestClose={() => setSurahPickerVisible(false)}>
        <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.55)", padding: 12 }}>
          <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, maxHeight: "84%", overflow: "hidden" }}>
            <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center" }}>
              <Text style={{ color: colors.text, fontWeight: "800", fontSize: 18 }}>اختر سورة</Text>
              <Pressable onPress={() => setSurahPickerVisible(false)}><Text style={{ color: colors.gold, fontWeight: "700" }}>إغلاق</Text></Pressable>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              {QURAN_SURAHS.map((surah) => (
                <Pressable
                  key={surah.id}
                  onPress={() => openSurah(surah.id)}
                  style={{ paddingHorizontal: 18, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center" }}
                >
                  <Text style={{ color: colors.text, fontSize: 16, fontWeight: "700" }}>{arabicNumber(surah.id)}. {surah.name}</Text>
                  <Text style={{ color: colors.muted, fontSize: 12 }}>{arabicNumber(surah.verseCount)} آية · صفحة {arabicNumber(surah.startPage)}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
      <ShareCardModal card={shareCard} onClose={() => setShareCard(null)} />
    </AppScreen>
  );
}
