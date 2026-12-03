import { useEffect, useRef } from "react";
import { AppState } from "react-native";
import { useAppStore } from "@/lib/app-store";
import { runAutoBackup } from "@/lib/backup/drive-runner";

/** Silent daily Drive backup: once the store is loaded, and again whenever the app returns to the foreground. */
export function DriveAutoBackup() {
  const { store, hydrated } = useAppStore();
  const ref = useRef(store);
  ref.current = store;
  useEffect(() => {
    if (!hydrated) return;
    void runAutoBackup(ref.current);
    const sub = AppState.addEventListener("change", (s) => { if (s === "active") void runAutoBackup(ref.current); });
    return () => sub.remove();
  }, [hydrated]);
  return null;
}
