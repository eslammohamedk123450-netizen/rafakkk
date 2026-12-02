import { useEffect, useRef } from "react";
import { BackHandler, Platform } from "react-native";
import { useIsFocused } from "expo-router";

/**
 * يجعل زر الرجوع في الجهاز والمتصفح يغلق المستوى الداخلي المفتوح (قصة، موضوع، قارئ)
 * بدل الخروج من الشاشة كلها. active: هل يوجد مستوى داخلي مفتوح الآن. onBack: يغلق مستوى واحدًا.
 *
 * يعمل فقط والشاشة في المقدمة: الشاشات التي تحتها في المكدس تبقى مثبّتة، ومعالجها لا يجوز أن
 * يعترض زر الرجوع فيغلق مستوى داخليًا في شاشة مخفية بدل إغلاق الشاشة العليا.
 */
export function useInnerBack(activeRequested: boolean, onBack: () => void) {
  const focused = useIsFocused();
  const active = activeRequested && focused;
  const backRef = useRef(onBack);
  const activeRef = useRef(active);
  backRef.current = onBack;
  activeRef.current = active;

  useEffect(() => {
    if (!active) return;
    if (Platform.OS !== "web") {
      const sub = BackHandler.addEventListener("hardwareBackPress", () => {
        backRef.current();
        return true;
      });
      return () => sub.remove();
    }
    if (typeof window === "undefined") return;
    const push = () => window.history.pushState({ ...(window.history.state ?? {}), innerBack: true }, "");
    let popped = false;
    push();
    const onPop = () => {
      popped = true;
      backRef.current();
      // بقي مستوى داخلي مفتوح بعد الإغلاق: أضف مدخلًا جديدًا ليرجع الزر مستوى آخر.
      setTimeout(() => {
        if (activeRef.current) {
          popped = false;
          push();
        }
      }, 0);
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      // أُغلق المستوى بزر الشاشة لا بزر المتصفح: أزل المدخل الذي أضفناه.
      if (!popped && window.history.state?.innerBack) window.history.back();
    };
  }, [active]);
}
