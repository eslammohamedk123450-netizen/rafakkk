import { afterEach, describe, expect, it, vi } from "vitest";
import { scheduleCoalesced } from "../lib/notifications/coalesce";

afterEach(() => vi.useRealTimers());

describe("scheduleCoalesced", () => {
  it("runs only the last task when re-scheduled quickly", () => {
    vi.useFakeTimers();
    const calls: number[] = [];
    let cancel = scheduleCoalesced(() => calls.push(1), 1000);
    vi.advanceTimersByTime(300);
    cancel();
    cancel = scheduleCoalesced(() => calls.push(2), 1000);
    vi.advanceTimersByTime(1000);
    expect(calls).toEqual([2]);
  });
});
