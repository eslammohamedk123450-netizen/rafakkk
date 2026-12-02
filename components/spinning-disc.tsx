import { useEffect, useRef, type ReactNode } from "react";
import { Animated, Easing, type StyleProp, type ViewStyle } from "react-native";

const TURN_MS = 9000;

/**
 * قرص يدور دورانًا متصلًا ما دامت `spinning` صحيحة، ويتوقف في مكانه فور أن تصبح خاطئة،
 * ثم يستأنف من الزاوية نفسها لا من الصفر.
 */
export function SpinningDisc({ spinning, style, children }: { spinning: boolean; style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  const angle = useRef(new Animated.Value(0)).current;
  const resting = useRef(0);
  const run = useRef(0);

  useEffect(() => {
    if (!spinning) return;
    const token = ++run.current;
    const turn = () => {
      if (run.current !== token) return;
      const from = resting.current % 360;
      angle.setValue(from);
      Animated.timing(angle, {
        toValue: from + 360,
        duration: Math.max(200, Math.round(((360 - from) / 360) * TURN_MS)),
        easing: Easing.linear,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished && run.current === token) {
          resting.current = 0;
          angle.setValue(0);
          resting.current = 0;
          turn();
        }
      });
    };
    turn();
    return () => {
      run.current += 1;
      angle.stopAnimation((value) => {
        resting.current = ((value % 360) + 360) % 360;
        angle.setValue(resting.current);
      });
    };
  }, [spinning, angle]);

  const rotate = angle.interpolate({ inputRange: [0, 360], outputRange: ["0deg", "360deg"], extrapolate: "extend" });
  return <Animated.View style={[style, { transform: [{ rotate }] }]}>{children}</Animated.View>;
}
