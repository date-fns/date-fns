import { describe, expect, it } from "vitest";
import { af } from "./index.ts";

describe("af locale", () => {
  it.each(["noon", "morning", "afternoon", "evening", "night"] as const)(
    "matches the standalone %s label",
    (period) => {
      const label = af.localize.dayPeriod(period);
      expect(af.match.dayPeriod(label)).toEqual({ value: period, rest: "" });
    },
  );
});
