import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { isMatch } from "../../isMatch/index.ts";
import { isValid } from "../../isValid/index.ts";
import { parse } from "../../parse/index.ts";
import { es } from "./index.ts";

describe("es locale", () => {
  describe("parsing Saturday", () => {
    // Monday, Jan 1, 2024 (weekStartsOn in es is 1 / Monday)
    const referenceDate = new Date(2024, 0 /* Jan */, 1);
    const expectedSaturday = new Date(2024, 0 /* Jan */, 6);

    it('parses accented "sábado", "sáb", and "sá"', () => {
      for (const token of ["EEEE", "eeee", "cccc", "iiii"]) {
        expect(parse("sábado", token, referenceDate, { locale: es })).toEqual(
          expectedSaturday,
        );
      }

      for (const token of ["EEE", "eee", "ccc", "iii"]) {
        expect(parse("sáb", token, referenceDate, { locale: es })).toEqual(
          expectedSaturday,
        );
      }

      for (const token of ["EEEEEE", "eeeeee", "cccccc", "iiiiii"]) {
        expect(parse("sá", token, referenceDate, { locale: es })).toEqual(
          expectedSaturday,
        );
      }
    });

    it("parses unaccented and capitalized Saturday variants", () => {
      expect(parse("sabado", "EEEE", referenceDate, { locale: es })).toEqual(
        expectedSaturday,
      );
      expect(parse("sab", "EEE", referenceDate, { locale: es })).toEqual(
        expectedSaturday,
      );
      expect(parse("sa", "EEEEEE", referenceDate, { locale: es })).toEqual(
        expectedSaturday,
      );
      expect(parse("Sábado", "EEEE", referenceDate, { locale: es })).toEqual(
        expectedSaturday,
      );
      expect(parse("SÁB", "EEE", referenceDate, { locale: es })).toEqual(
        expectedSaturday,
      );
    });

    it("handles month/year and leap-day boundaries and rejects invalid strings", () => {
      // Dec 30, 2024 (Monday) -> Saturday Jan 4, 2025
      const yearEnd = new Date(2024, 11 /* Dec */, 30);
      expect(parse("sábado", "EEEE", yearEnd, { locale: es })).toEqual(
        new Date(2025, 0 /* Jan */, 4),
      );

      // Feb 29, 2024 (Thursday, leap day) -> Saturday Mar 2, 2024
      const leapDay = new Date(2024, 1 /* Feb */, 29);
      expect(parse("sáb", "EEE", leapDay, { locale: es })).toEqual(
        new Date(2024, 2 /* Mar */, 2),
      );

      expect(isMatch("xyz", "EEEE", { locale: es })).toBe(false);
      const invalid = parse("xyz", "EEEE", referenceDate, { locale: es });
      expect(isValid(invalid)).toBe(false);
    });

    it("round-trips format and parse for Saturday", () => {
      for (const token of ["EEEE", "EEE", "EEEEEE"]) {
        const formatted = format(expectedSaturday, token, { locale: es });
        expect(isMatch(formatted, token, { locale: es })).toBe(true);
        expect(parse(formatted, token, referenceDate, { locale: es })).toEqual(
          expectedSaturday,
        );
      }
    });
  });
});
