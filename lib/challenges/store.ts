import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ChallengeRun } from "./logic";

const KEY = "challenges.v1";

export async function loadRuns(): Promise<Record<string, ChallengeRun>> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export async function saveRuns(runs: Record<string, ChallengeRun>): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(runs));
}
