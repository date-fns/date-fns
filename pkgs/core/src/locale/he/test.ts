import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { he } from "./index.ts";

describe("he locale", () => {
  describe("ordinal year", () => {
    it("round-trips the feminine ordinal years produced by format", () => {
      const referenceDate = new Date(2020, 0 /* Jan */, 1, 12);
      for (let year = 1; year <= 10; year++) {
        const date = new Date(2020, 0 /* Jan */, 1, 12);
        date.setFullYear(year);
        const label = format(date, "yo", { locale: he });
        const parsed = parse(label, "yo", referenceDate, { locale: he });
        expect(parsed.getFullYear()).toBe(year);
      }
    });

    it("keeps parsing numeric ordinal years", () => {
      const referenceDate = new Date(2020, 0 /* Jan */, 1, 12);
      const parsed = parse("1987", "yo", referenceDate, { locale: he });
      expect(parsed.getFullYear()).toBe(1987);
    });
  });
});
