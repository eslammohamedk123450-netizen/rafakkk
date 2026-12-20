import { fs } from "@/lib/typography";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { AppScreen, ScreenHeading, SectionTitle, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { calculateMawarith, heirName, type MawarithInput } from "@/lib/mawarith/calc";
import { rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

function parseCount(raw: string): number {
  const latin = raw.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim();
  if (!/^\d+$/.test(latin)) return 0;
  return Number(latin);
}

function YesNo({ label, value, onChange }: { label: string; value: boolean; onChange: (next: boolean) => void }) {
  const { colors } = useSulyTheme();
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: colors.text, fontSize: fs(14), fontWeight: "700", textAlign: startAlign(), fontFamily: "Amiri" }}>{label}</Text>
      <View style={{ flexDirection: rowDir(), gap: 10 }}>
        <TinyTag title={pick("نعم", "Yes")} selected={value} onPress={() => onChange(true)} />
        <TinyTag title={pick("لا", "No")} selected={!value} onPress={() => onChange(false)} />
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
        title={pick("حاسبة المواريث المبسطة", "Simple Inheritance Calculator")}
        subtitle={pick("تقدير لأنصبة الورثة الأقربين: الزوجين والأبوين والأبناء والبنات.", "An estimate of the shares of the closest heirs: spouses, parents, sons and daughters.")}
        showBack
      />
      <SulyCard>
        <Text style={{ color: colors.gold, fontSize: fs(14), fontWeight: "900", textAlign: startAlign(), lineHeight: fs(26) }}>{pick("تنبيه مهم", "Important note")}</Text>
        <Text style={{ color: colors.text, fontSize: fs(14), lineHeight: fs(28), textAlign: startAlign(), fontFamily: "Amiri" }}>
          {pick("هذه الحاسبة للاسترشاد فقط في أبسط الحالات. الحالات المركبة، كوجود الجد أو الإخوة أو الديون والوصايا أو حجب بعض الورثة، تحتاج عالمًا بالفرائض، ولا يُبنى على نتيجتها قسمة حقيقية.", "This calculator is for guidance only, in the simplest cases. Complex cases, such as a grandfather, siblings, debts and bequests, or some heirs being blocked, need a scholar of inheritance law, and no real division should be based on its result.")}
        </Text>
        <Pressable accessibilityRole="button" onPress={() => router.push("/mawarith" as never)}>
          <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "800", textAlign: startAlign() }}>{pick("اقرأ شرح المواريث في قسم المواريث", "Read the inheritance explanation in the Inheritance section")}</Text>
        </Pressable>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "900", textAlign: startAlign() }}>{pick("المتوفى", "The deceased")}</Text>
        <View style={{ flexDirection: rowDir(), gap: 10 }}>
          <TinyTag title={pick("رجل", "Man")} selected={gender === "male"} onPress={() => setGender("male")} />
          <TinyTag title={pick("امرأة", "Woman")} selected={gender === "female"} onPress={() => setGender("female")} />
        </View>
        <YesNo label={gender === "male" ? pick("هل ترك زوجة؟", "Did he leave a wife?") : pick("هل تركت زوجًا؟", "Did she leave a husband?")} value={spouse} onChange={setSpouse} />
        <YesNo label={pick("هل أبوه حي يرث؟", "Is his or her father alive and inheriting?")} value={father} onChange={setFather} />
        <YesNo label={pick("هل أمه حية ترث؟", "Is his or her mother alive and inheriting?")} value={mother} onChange={setMother} />
        <SulyInput label={pick("عدد الأبناء", "Number of sons")} value={sons} onChangeText={setSons} placeholder={pick("٠", "0")} keyboardType="number-pad" />
        <SulyInput label={pick("عدد البنات", "Number of daughters")} value={daughters} onChangeText={setDaughters} placeholder={pick("٠", "0")} keyboardType="number-pad" />
      </SulyCard>

      {result.ok ? (
        <>
          <SectionTitle>{pick("الأنصبة", "Shares")}</SectionTitle>
          <SulyCard>
            {result.shares.map((share) => (
              <View key={share.heir} style={{ gap: 2 }}>
                <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>
                  {heirName(share.heir)}{share.count > 1 ? " (" + ad(share.count) + pick("، لهم معًا)", " together)") : ""}: {ad(share.numerator)}/{ad(share.denominator)}
                  {" — " + ad(Math.round((share.numerator / share.denominator) * 1000) / 10) + pick("٪", "%")}
                </Text>
                <Text style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(24), textAlign: startAlign(), fontFamily: "Amiri" }}>{share.reason}</Text>
              </View>
            ))}
            {result.notes.map((note) => (
              <Text key={note} style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(26), textAlign: startAlign(), fontFamily: "Amiri" }}>{note}</Text>
            ))}
            <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(24), textAlign: startAlign(), fontFamily: "Amiri" }}>
              {pick("نصيب الورثة من المال يكون بعد تسديد الديون وتنفيذ الوصية في حدود الثلث، وقبل أي قسمة راجع عالمًا بالفرائض.", "The heirs' share comes after debts are paid and the bequest is carried out within one third. Before any actual division, consult a scholar of inheritance law.")}
            </Text>
          </SulyCard>
        </>
      ) : (
        <SulyCard>
          <Text style={{ color: colors.text, fontSize: fs(15), lineHeight: fs(28), textAlign: startAlign(), fontFamily: "Amiri" }}>
            {result.error ?? pick("أجب عن الأسئلة لتظهر الأنصبة.", "Answer the questions to see the shares.")}
          </Text>
        </SulyCard>
      )}
    </AppScreen>
  );
}
