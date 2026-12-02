import { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { AppScreen, ScreenHeading, SectionTitle, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { calculateMawarith, heirName, type MawarithInput } from "@/lib/mawarith/calc";

function parseCount(raw: string): number {
  const latin = raw.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim();
  if (!/^\d+$/.test(latin)) return 0;
  return Number(latin);
}

function YesNo({ label, value, onChange }: { label: string; value: boolean; onChange: (next: boolean) => void }) {
  const { colors } = useSulyTheme();
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: colors.text, fontSize: 14, fontWeight: "700", textAlign: "right", fontFamily: "Amiri" }}>{label}</Text>
      <View style={{ flexDirection: "row-reverse", gap: 10 }}>
        <TinyTag title="نعم" selected={value} onPress={() => onChange(true)} />
        <TinyTag title="لا" selected={!value} onPress={() => onChange(false)} />
      </View>
    </View>
  );
}

export default function MawarithCalcScreen() {
  const { colors } = useSulyTheme();
  const router = useRouter();
  const [gender, setGender] = useState<"male" | "female">("male");
  const [spouse, setSpouse] = useState(false);
  const [father, setFather] = useState(false);
  const [mother, setMother] = useState(false);
  const [sons, setSons] = useState("");
  const [daughters, setDaughters] = useState("");

  const input: MawarithInput = {
    husband: gender === "female" && spouse,
    wife: gender === "male" && spouse,
    father,
    mother,
    sons: parseCount(sons),
    daughters: parseCount(daughters),
  };
  const result = calculateMawarith(input);

  return (
    <AppScreen>
      <ScreenHeading
        title="حاسبة المواريث المبسطة"
        subtitle="تقدير لأنصبة الورثة الأقربين: الزوجين والأبوين والأبناء والبنات."
        showBack
      />
      <SulyCard>
        <Text style={{ color: colors.gold, fontSize: 14, fontWeight: "900", textAlign: "right", lineHeight: 26 }}>تنبيه مهم</Text>
        <Text style={{ color: colors.text, fontSize: 14, lineHeight: 28, textAlign: "right", fontFamily: "Amiri" }}>
          هذه الحاسبة للاسترشاد فقط في أبسط الحالات. الحالات المركبة، كوجود الجد أو الإخوة أو الديون والوصايا أو حجب بعض الورثة، تحتاج عالمًا بالفرائض، ولا يُبنى على نتيجتها قسمة حقيقية.
        </Text>
        <Pressable accessibilityRole="button" onPress={() => router.push("/mawarith" as never)}>
          <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "800", textAlign: "right" }}>اقرأ شرح المواريث في قسم المواريث</Text>
        </Pressable>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: "right" }}>المتوفى</Text>
        <View style={{ flexDirection: "row-reverse", gap: 10 }}>
          <TinyTag title="رجل" selected={gender === "male"} onPress={() => setGender("male")} />
          <TinyTag title="امرأة" selected={gender === "female"} onPress={() => setGender("female")} />
        </View>
        <YesNo label={gender === "male" ? "هل ترك زوجة؟" : "هل تركت زوجًا؟"} value={spouse} onChange={setSpouse} />
        <YesNo label="هل أبوه حي يرث؟" value={father} onChange={setFather} />
        <YesNo label="هل أمه حية ترث؟" value={mother} onChange={setMother} />
        <SulyInput label="عدد الأبناء" value={sons} onChangeText={setSons} placeholder="٠" keyboardType="number-pad" />
        <SulyInput label="عدد البنات" value={daughters} onChangeText={setDaughters} placeholder="٠" keyboardType="number-pad" />
      </SulyCard>

      {result.ok ? (
        <>
          <SectionTitle>الأنصبة</SectionTitle>
          <SulyCard>
            {result.shares.map((share) => (
              <View key={share.heir} style={{ gap: 2 }}>
                <Text style={{ color: colors.text, fontSize: 16, fontWeight: "800", textAlign: "right", fontFamily: "Amiri-Bold" }}>
                  {heirName(share.heir)}{share.count > 1 ? " (" + ad(share.count) + "، لهم معًا)" : ""}: {ad(share.numerator)}/{ad(share.denominator)}
                  {" — " + ad(Math.round((share.numerator / share.denominator) * 1000) / 10) + "٪"}
                </Text>
                <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 24, textAlign: "right", fontFamily: "Amiri" }}>{share.reason}</Text>
              </View>
            ))}
            {result.notes.map((note) => (
              <Text key={note} style={{ color: colors.muted, fontSize: 13, lineHeight: 26, textAlign: "right", fontFamily: "Amiri" }}>{note}</Text>
            ))}
            <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 24, textAlign: "right", fontFamily: "Amiri" }}>
              نصيب الورثة من المال يكون بعد تسديد الديون وتنفيذ الوصية في حدود الثلث، وقبل أي قسمة راجع عالمًا بالفرائض.
            </Text>
          </SulyCard>
        </>
      ) : (
        <SulyCard>
          <Text style={{ color: colors.text, fontSize: 15, lineHeight: 28, textAlign: "right", fontFamily: "Amiri" }}>
            {result.error ?? "أجب عن الأسئلة لتظهر الأنصبة."}
          </Text>
        </SulyCard>
      )}
    </AppScreen>
  );
}
