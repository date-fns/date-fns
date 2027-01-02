import { describe, expect, it } from "vitest";
import { be, beTarask, kk, ru, uk } from "./index.ts";

describe("localize.dayPeriod", () => {
  for (const [locale, evening] of [
    [be, "вечар"],
    [beTarask, "вечар"],
    [kk, "кеш"],
    [ru, "вечер"],
    [uk, "вечір"],
  ] as const) {
    it(`defaults to the wide standalone form in ${locale.code}`, () => {
      expect(locale.localize.dayPeriod("evening")).toBe(evening);
      expect(locale.localize.dayPeriod("evening", { width: "short" })).toBe(
        evening,
      );
    });
  }
});
