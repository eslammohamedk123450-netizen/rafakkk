import { useEffect, useState, type ReactNode } from "react";

/** Prevent server/client markup mismatches for UI that depends on browser-local time or Intl. */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? children : null;
}
