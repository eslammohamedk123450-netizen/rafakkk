import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "quiz.points.v1";

export async function loadTotalPoints(): Promise<number> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

export async function saveTotalPoints(points: number): Promise<void> {
  await AsyncStorage.setItem(KEY, String(points));
}
