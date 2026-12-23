import { fs } from "@/lib/typography";
import { getLang } from "@/lib/i18n/core";
import { useEffect, useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import {
  getQuranPage,
  getSurahStartPage,
  QURAN_PAGE_COUNT,
  QURAN_SURAHS,
} from "@/lib/quran";
import { getAyahTafsir, TAFSIR_SOURCE_LABEL } from "@/lib/quran/tafsir";
import { khatmaStatus } from "@/lib/quran/khatma-plan";
import { getTradDetail, GHARIB_TRAD_BOOKS } from "@/lib/quran/gharib-trad";
import { getAyahGharib, GHARIB_BOOKS, splitVerse, type GharibEntry } from "@/lib/quran/gharib";
import { rowDir, startAlign, useLanguage, writingDir } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";
import { SURAH_NAMES_EN } from "@/lib/content/en/surah-names";
import { PICKTHALL } from "@/lib/content/en/quran-pickthall";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { MushafImagesModal } from "@/components/mushaf-images-modal";
import { QuranListenBar } from "@/components/quran-listen-bar";
import { ShareCardModal } from "@/components/share-card-modal";
import { canShareAsCard, type ShareCardData } from "@/lib/share-card";
import { getQuranVerse } from "@/lib/quran";
import { searchQuran, QURAN_SEARCH_MIN_CHARS } from "@/lib/quran/search";
import { AYAH_AUDIO_RECITERS, REPEAT_OPTIONS, ayahAudioUrl } from "@/lib/quran/ayah-audio";

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function arabicNumber(value: number) {
  if (getLang() === "en") return `${value}`;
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
  const SURAHS = useMemo(() => QURAN_SURAHS.map((x) => (lang === "en" ? { ...x, name: SURAH_NAMES_EN[x.id - 1] ?? x.name } : x)), [lang]);
  const page = clampPage(store.quranReader.lastPage || 1);
  const [pageDraft, setPageDraft] = useState<string | null>(null);
  const [surahPickerVisible, setSurahPickerVisible] = useState(false);
  const [fontSize, setFontSize] = useState(27);
  const [notice, setNotice] = useState("");
  const [imagesOpen, setImagesOpen] = useState(false);
  const [listenOpen, setListenOpen] = useState(false);
  const [shareCard, setShareCard] = useState<ShareCardData | null>(null);
  const [searchText, setSearchText] = useState("");
  const [foundAyah, setFoundAyah] = useState<{ surah: number; ayah: number } | null>(null);
  const searchResult = useMemo(() => searchQuran(searchText), [searchText]);
  const [selectedAyah, setSelectedAyah] = useState<{ surah: number; ayah: number } | null>(null);
  const [repeatReciter, setRepeatReciter] = useState(AYAH_AUDIO_RECITERS[0].id);
  const [repeatCount, setRepeatCount] = useState<number>(REPEAT_OPTIONS[1]);
  const [repeatJob, setRepeatJob] = useState<{ key: string; remaining: number; total: number } | null>(null);
  const [repeatError, setRepeatError] = useState(false);
  const ayahPlayer = useAudioPlayer(null, { updateInterval: 500 });
  const ayahStatus = useAudioPlayerStatus(ayahPlayer);
  const [showGharib, setShowGharib] = useState(true);
  const [selectedWord, setSelectedWord] = useState<{ phrase: string; entry: GharibEntry; surah: number; ayah: number } | null>(null);
  const [showTrad, setShowTrad] = useState(false);
  const today = localDateKey(new Date(), store.location?.timeZone);

  useEffect(() => {
    void setAudioModeAsync({ playsInSilentMode: true }).catch(() => undefined);
  }, []);

  const stopRepeat = () => {
    setRepeatJob(null);
    ayahPlayer.pause();
  };

  const startRepeat = () => {
    if (!selectedAyah) return;
    const reciter = AYAH_AUDIO_RECITERS.find((r) => r.id === repeatReciter) ?? AYAH_AUDIO_RECITERS[0];
    const url = ayahAudioUrl(reciter.edition, selectedAyah.surah, selectedAyah.ayah);
    if (!url) return;
    setRepeatError(false);
    try {
      ayahPlayer.replace(url);
      ayahPlayer.play();
      setRepeatJob({ key: `${selectedAyah.surah}:${selectedAyah.ayah}:${reciter.id}:${repeatCount}`, remaining: repeatCount, total: repeatCount });
    } catch {
      setRepeatError(true);
    }
  };

  useEffect(() => {
    if (!ayahStatus.didJustFinish || !repeatJob) return;
    if (repeatJob.remaining > 1) {
      setRepeatJob({ ...repeatJob, remaining: repeatJob.remaining - 1 });
      ayahPlayer.seekTo(0).then(() => ayahPlayer.play()).catch(() => setRepeatError(true));
    } else {
      setRepeatJob(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ayahStatus.didJustFinish]);

  // إيقاف التكرار عند إغلاق الآية أو تغييرها أو تغيير الصفحة.
  useEffect(() => {
    if (!repeatJob) return;
    const keyAyah = repeatJob.key.split(":").slice(0, 2).join(":");
    if (!selectedAyah || `${selectedAyah.surah}:${selectedAyah.ayah}` !== keyAyah) stopRepeat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAyah, page]);
  const verses = useMemo(() => getQuranPage(page), [page]);
  const currentSurah = SURAHS.find((surah) => surah.id === verses[0]?.surah);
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
      setNotice(pick(`أدخل رقم صفحة من ١ إلى ${arabicNumber(QURAN_PAGE_COUNT)}.`, `Enter a page number from 1 to ${QURAN_PAGE_COUNT}.`));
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
    setNotice(pageIsRead ? pick("أُزيل تسجيل قراءة الصفحة لهذا اليوم.", "This page is no longer marked as read today.") : pick("سُجلت الصفحة ضمن قراءة اليوم.", "The page is counted in today's reading."));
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
    setNotice(pageIsBookmarked ? pick("أُزيلت العلامة المرجعية.", "Bookmark removed.") : pick("حُفظت هذه الصفحة كعلامة مرجعية.", "This page is saved as a bookmark."));
  };

  const openSurah = (surahNumber: number) => {
    const startPage = getSurahStartPage(surahNumber);
    setSurahPickerVisible(false);
    if (startPage) goToPage(startPage);
  };

  return (
    <AppScreen floatingBackOnPress={null} scrollTopKey={page}>
      <ScreenHeading
        title={pick("المصحف الشريف", "The Noble Mushaf")}
        subtitle={pick("قراءة محلية محفوظة على هذا الجهاز", "Reading saved locally on this device")}
        showBack
      />

      <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 8, paddingVertical: 2 }}>
        <Pressable onPress={() => setSurahPickerVisible(true)} accessibilityRole="button" accessibilityLabel={t("reader.nav")} style={{ flex: 1 }}>
          <Text numberOfLines={1} style={{ color: colors.text, fontWeight: "800", fontSize: fs(15), textAlign: startAlign() }}>{currentSurah?.name ?? ""}</Text>
          <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: startAlign() }}>{t("reader.pageOf", { page: num(page), total: num(QURAN_PAGE_COUNT) })}</Text>
        </Pressable>
        {([
          { icon: "image-multiple-outline", label: t("reader.images"), on: false, press: () => setImagesOpen(true) },
          { icon: pageIsBookmarked ? "bookmark" : "bookmark-outline", label: pageIsBookmarked ? t("reader.bookmark.remove") : t("reader.bookmark.save"), on: pageIsBookmarked, press: toggleBookmark },
          { icon: "headphones", label: t("quranListen.title"), on: listenOpen, press: () => setListenOpen((open) => !open) },
          { icon: pageIsRead ? "check-circle" : "check-circle-outline", label: pageIsRead ? t("reader.read.undo") : t("reader.read.mark"), on: pageIsRead, press: togglePageRead },
        ] as const).map((item) => (
          <Pressable key={item.icon} onPress={item.press} accessibilityRole="button" accessibilityLabel={item.label} style={{ width: 42, height: 42, borderRadius: 13, borderWidth: 1, borderColor: item.on ? colors.gold : colors.border, backgroundColor: item.on ? colors.gold + "22" : colors.card, alignItems: "center", justifyContent: "center" }}>
            <MaterialCommunityIcons name={item.icon} size={22} color={item.on ? colors.gold : colors.text} />
          </Pressable>
        ))}
      </View>
      {notice ? <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(13) }}>{notice}</Text> : null}
      {store.quranReader.bookmarkPage !== null && store.quranReader.bookmarkPage !== page ? (
        <Pressable onPress={() => goToPage(store.quranReader.bookmarkPage!)} accessibilityRole="button"><Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(13), fontWeight: "700" }}>{pick(`العودة إلى العلامة · الصفحة ${arabicNumber(store.quranReader.bookmarkPage)}`, `Back to bookmark · page ${store.quranReader.bookmarkPage}`)}</Text></Pressable>
      ) : null}
      {listenOpen ? <QuranListenBar page={page} onPage={goToPage} onAyah={setFoundAyah} /> : null}

      {khatmaPortion ? (
        <SulyCard style={{ gap: 6 }}>
          <Text style={{ color: colors.gold, fontWeight: "800", textAlign: startAlign(), fontSize: fs(14) }}>{t("reader.khatma.title")}</Text>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(15) }}>
            {t("khatma.fromTo", { from: num(khatmaPortion.fromPage), to: num(khatmaPortion.toPage) })}
          </Text>
          <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>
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
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>
            {searchText.trim().length < QURAN_SEARCH_MIN_CHARS ? t("quranSearch.short") : t("quranSearch.none")}
          </Text>
        ) : null}
        {searchResult.total > 0 ? (
          <>
            <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(13), fontWeight: "700" }}>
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
                  accessibilityLabel={t("quranSearch.open", { surah: SURAHS.find((x) => x.id === hit.surah)?.name ?? "", ayah: arabicNumber(hit.ayah), page: arabicNumber(hit.page) })}
                  style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 4 }}
                >
                  <Text numberOfLines={3} style={{ color: colors.text, fontFamily: "Amiri", fontSize: fs(19), lineHeight: fs(32), textAlign: "right", writingDirection: "rtl" }}>{hit.text}</Text>
                  <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>
                    {t("quranSearch.ref", { surah: SURAHS.find((x) => x.id === hit.surah)?.name ?? "", ayah: arabicNumber(hit.ayah), page: arabicNumber(hit.page) })}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </>
        ) : null}
      </SulyCard>

      <SulyCard style={{ backgroundColor: colors.card, paddingHorizontal: 18, paddingVertical: 24 }}>
        <View style={{ alignItems: "center", marginBottom: 16, gap: 4 }}>
          <Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(18) }}>{currentSurah?.name ?? ""}</Text>
          <Text style={{ color: colors.muted, fontSize: fs(13) }}>{pick("صفحة", "Page")} {num(page)}</Text>
        </View>
        <Text style={{ color: colors.muted, textAlign: "center", fontSize: fs(13), marginBottom: 12 }}>
          {pick("اضغط على أي آية ليظهر تفسيرها.", "Tap any verse to see its translation and tafsir.")}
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
              onPress={() => { setSelectedWord(null); setSelectedAyah(selectedAyah?.surah === verse.surah && selectedAyah.ayah === verse.ayah ? null : { surah: verse.surah, ayah: verse.ayah }); }}
              style={(selectedAyah?.surah === verse.surah && selectedAyah.ayah === verse.ayah) || (foundAyah?.surah === verse.surah && foundAyah.ayah === verse.ayah) ? { backgroundColor: colors.border } : undefined}
            >
              {showGharib
                ? splitVerse(verse.text, getAyahGharib(verse.surah, verse.ayah)).map((part, index) =>
                    part.entry ? (
                      <Text
                        key={index}
                        onPress={() => { setSelectedAyah(null); setShowTrad(false); setSelectedWord(selectedWord?.entry === part.entry ? null : { phrase: part.text, entry: part.entry!, surah: verse.surah, ayah: verse.ayah }); }}
                        style={{ textDecorationLine: "underline", textDecorationStyle: "dotted", textDecorationColor: colors.gold, backgroundColor: selectedWord?.entry === part.entry ? colors.border : undefined }}
                      >
                        {part.text}
                      </Text>
                    ) : (
                      part.text
                    ),
                  )
                : verse.text}{" "}
              <Text style={{ color: colors.gold, fontSize: Math.round(fontSize * 0.72) }}>
                ﴿{num(verse.ayah)}﴾
              </Text>{" "}
            </Text>
          ))}
        </Text>
        <Pressable onPress={() => { setShowGharib((value) => !value); setSelectedWord(null); }} accessibilityRole="button" style={{ alignSelf: "center", padding: 6 }}>
          <Text style={{ color: colors.gold, fontWeight: "700", fontSize: fs(13) }}>{showGharib ? t("reader.gharib.hide") : t("reader.gharib.show")}</Text>
        </Pressable>
        {selectedWord ? (
          <View style={{ marginTop: 8, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
            <Text style={{ color: colors.gold, fontWeight: "700", textAlign: startAlign() }}>{t("reader.gharib.title")}</Text>
            <Text style={{ color: colors.text, textAlign: startAlign(), writingDirection: "rtl", fontFamily: "Amiri", fontSize: fs(22) }}>{selectedWord.phrase}</Text>
            <Text style={{ color: colors.text, textAlign: startAlign(), writingDirection: "rtl", fontSize: fs(17), lineHeight: fs(30) }}>{selectedWord.entry[2]}</Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>
              {t("reader.gharib.source", { book: GHARIB_BOOKS[selectedWord.entry[3]].name, author: GHARIB_BOOKS[selectedWord.entry[3]].author })}
            </Text>
            {getTradDetail(selectedWord.surah, selectedWord.ayah, selectedWord.entry).length > 0 ? (
              <Pressable onPress={() => setShowTrad((value) => !value)} accessibilityRole="button" style={{ alignSelf: "flex-start", padding: 6 }}>
                <Text style={{ color: colors.gold, fontWeight: "700" }}>{showTrad ? t("reader.gharib.lessDetail") : t("reader.gharib.moreDetail")}</Text>
              </Pressable>
            ) : null}
            {showTrad
              ? getTradDetail(selectedWord.surah, selectedWord.ayah, selectedWord.entry).map((item, index) => (
                  <View key={index} style={{ gap: 4, paddingTop: 6, borderTopWidth: 1, borderTopColor: colors.border }}>
                    <Text style={{ color: colors.text, textAlign: startAlign(), writingDirection: "rtl", fontSize: fs(16), lineHeight: fs(28) }}>{item[2]}</Text>
                    <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>
                      {t("reader.gharib.source", { book: GHARIB_TRAD_BOOKS[item[3]].name, author: GHARIB_TRAD_BOOKS[item[3]].author })}
                    </Text>
                  </View>
                ))
              : null}
            <Pressable onPress={() => { setSelectedWord(null); setShowTrad(false); }} accessibilityRole="button" style={{ alignSelf: "flex-start", padding: 6 }}>
              <Text style={{ color: colors.gold, fontWeight: "700" }}>{t("reader.gharib.close")}</Text>
            </Pressable>
          </View>
        ) : null}
        {selectedAyah ? (
          <View style={{ marginTop: 16, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
            <Text style={{ color: colors.gold, fontWeight: "700", textAlign: startAlign() }}>
              {pick(`تفسير الآية ${arabicNumber(selectedAyah.ayah)} من سورة ${SURAHS.find((surah) => surah.id === selectedAyah.surah)?.name ?? ""}`, `Verse ${selectedAyah.ayah} of Surah ${SURAHS.find((surah) => surah.id === selectedAyah.surah)?.name ?? ""}`)}
            </Text>
            {lang === "en" && PICKTHALL[selectedAyah.surah - 1]?.[selectedAyah.ayah - 1] ? (
              <>
                <Text style={{ color: colors.text, textAlign: "left", writingDirection: "ltr", fontSize: fs(16), lineHeight: fs(26) }}>{PICKTHALL[selectedAyah.surah - 1][selectedAyah.ayah - 1]}</Text>
                <Text style={{ color: colors.muted, textAlign: "left", fontSize: fs(12) }}>Translation: Marmaduke Pickthall (public domain).</Text>
              </>
            ) : null}
            <Text style={{ color: colors.text, textAlign: "right", writingDirection: "rtl", fontSize: fs(17), lineHeight: fs(30) }}>
              {getAyahTafsir(selectedAyah.surah, selectedAyah.ayah) ?? pick("لا يتوفر تفسير لهذه الآية.", "No tafsir is available for this verse.")}
            </Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick(`المصدر: ${TAFSIR_SOURCE_LABEL}`, "Tafsir (in Arabic): al-Tafsir al-Muyassar, King Fahd Complex for the Printing of the Holy Qur'an")}</Text>
            {(() => {
              const verse = getQuranVerse(selectedAyah.surah, selectedAyah.ayah);
              if (!verse) return null;
              if (!canShareAsCard(verse.text)) return <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("shareCard.tooLong")}</Text>;
              return (
                <SulyButton
                  title={t("shareCard.button")}
                  secondary
                  onPress={() => setShareCard({
                    kind: "ayah",
                    text: verse.text,
                    heading: t("shareCard.heading.ayah"),
                    reference: t("shareCard.ref.ayah", { surah: SURAHS.find((x) => x.id === verse.surah)?.name ?? "", ayah: arabicNumber(verse.ayah) }),
                  })}
                />
              );
            })()}
            <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, gap: 8 }}>
              <Text style={{ color: colors.text, fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{t("repeat.title")}</Text>
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), lineHeight: fs(20) }}>{t("repeat.hint")}</Text>
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), fontWeight: "800" }}>{t("repeat.reciter")}</Text>
              <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
                {AYAH_AUDIO_RECITERS.map((reciter) => (
                  <TinyTag
                    key={reciter.id}
                    title={t(("repeat.reciter." + reciter.id) as "repeat.reciter.alafasy")}
                    selected={repeatReciter === reciter.id}
                    onPress={() => setRepeatReciter(reciter.id)}
                  />
                ))}
              </View>
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), fontWeight: "800" }}>{t("repeat.count")}</Text>
              <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
                {REPEAT_OPTIONS.map((n) => (
                  <TinyTag key={n} title={num(n)} selected={repeatCount === n} onPress={() => setRepeatCount(n)} />
                ))}
              </View>
              {repeatJob ? (
                <View style={{ gap: 6 }}>
                  <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "800" }}>
                    {t("repeat.progress", { done: num(repeatJob.total - repeatJob.remaining + 1), total: num(repeatJob.total) })}
                  </Text>
                  <SulyButton title={t("repeat.stop")} secondary onPress={stopRepeat} />
                </View>
              ) : (
                <SulyButton title={t("repeat.play", { n: num(repeatCount) })} onPress={startRepeat} />
              )}
              {repeatError ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>{t("repeat.error")}</Text> : null}
            </View>
            <Pressable onPress={() => setSelectedAyah(null)} accessibilityRole="button" style={{ alignSelf: "flex-start", padding: 6 }}>
              <Text style={{ color: colors.gold, fontWeight: "700" }}>{pick("إغلاق", "Close")}</Text>
            </Pressable>
          </View>
        ) : null}
        {verses.length === 0 ? <Text style={{ color: colors.muted, textAlign: "center" }}>{pick("تعذر تحميل هذه الصفحة من البيانات المحلية.", "This page could not be loaded from the local data.")}</Text> : null}
        <View style={{ flexDirection: rowDir(), justifyContent: "center", alignItems: "center", gap: 12, marginTop: 18 }}>
          <Pressable onPress={() => setFontSize((size) => Math.max(20, size - 2))} accessibilityRole="button" style={{ padding: 8 }}><Text style={{ color: colors.gold, fontWeight: "700" }}>{pick("أصغر", "Smaller")}</Text></Pressable>
          <Text style={{ color: colors.muted }}>{pick("حجم الخط", "Font size")}</Text>
          <Pressable onPress={() => setFontSize((size) => Math.min(36, size + 2))} accessibilityRole="button" style={{ padding: 8 }}><Text style={{ color: colors.gold, fontWeight: "700" }}>{pick("أكبر", "Larger")}</Text></Pressable>
        </View>
      </SulyCard>

      <View style={{ flexDirection: rowDir(), gap: 8 }}>
        <View style={{ flex: 1 }}><SulyButton title={pick("السابقة", "Previous")} secondary disabled={page <= 1} onPress={() => goToPage(page - 1)} /></View>
        <View style={{ flex: 1 }}><SulyButton title={pick("التالية", "Next")} disabled={page >= QURAN_PAGE_COUNT} onPress={() => goToPage(page + 1)} /></View>
      </View>

      <Modal visible={surahPickerVisible} transparent animationType="slide" onRequestClose={() => setSurahPickerVisible(false)}>
        <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.55)", padding: 12 }}>
          <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, maxHeight: "84%", overflow: "hidden" }}>
            <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center" }}>
              <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(18) }}>{pick("اختر سورة", "Choose a surah")}</Text>
              <Pressable onPress={() => setSurahPickerVisible(false)}><Text style={{ color: colors.gold, fontWeight: "700" }}>{pick("إغلاق", "Close")}</Text></Pressable>
            </View>
            <View style={{ flexDirection: rowDir(), alignItems: "flex-end", gap: 8, padding: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
              <View style={{ flex: 1 }}><SulyInput label={pick("اذهب إلى صفحة", "Go to page")} value={pageDraft ?? `${page}`} onChangeText={setPageDraft} keyboardType="number-pad" returnKeyType="go" onSubmitEditing={() => { setSurahPickerVisible(false); submitPage(); }} /></View>
              <View style={{ width: 105 }}><SulyButton title={pick("انتقل", "Go")} onPress={() => { setSurahPickerVisible(false); submitPage(); }} /></View>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              {SURAHS.map((surah) => (
                <Pressable
                  key={surah.id}
                  onPress={() => openSurah(surah.id)}
                  style={{ paddingHorizontal: 18, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center" }}
                >
                  <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "700" }}>{num(surah.id)}. {surah.name}</Text>
                  <Text style={{ color: colors.muted, fontSize: fs(12) }}>{pick(`${arabicNumber(surah.verseCount)} آية · صفحة ${arabicNumber(surah.startPage)}`, `${surah.verseCount} verses · page ${surah.startPage}`)}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
      <MushafImagesModal visible={imagesOpen} page={page} onClose={() => setImagesOpen(false)} onPage={goToPage} />
      <ShareCardModal card={shareCard} onClose={() => setShareCard(null)} />
    </AppScreen>
  );
}
