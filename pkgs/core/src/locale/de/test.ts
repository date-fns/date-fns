import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { deAT } from "../de-AT/index.ts";
import { de } from "./index.ts";

for (const locale of [de, deAT]) {
  describe(locale.code, () => {
    const reference = new Date(2026, 0, 15, 12);

    it("round-trips nighttime hours with a flexible day period", () => {
      for (const token of ["B", "BBBB", "BBBBB"]) {
        for (const hour of [0, 1, 2, 3]) {
          const date = new Date(2026, 0, 15, hour, 30);
          const pattern = `h:mm ${token}`;
          const text = format(date, pattern, { locale });

          expect(parse(text, pattern, reference, { locale })).toEqual(date);
        }
      }
    });

    it("distinguishes nighttime from the other day periods", () => {
      for (const [hour, period] of [
        [3, "nachts"],
        [4, "morgens"],
        [12, "nachmittags"],
        [17, "abends"],
      ] as const) {
        const date = new Date(2026, 0, 15, hour);
        expect(format(date, "BBBB", { locale })).toBe(period);
      }

      expect(
        parse("1:30 Nachts", "h:mm BBBB", reference, { locale }).getHours(),
      ).toBe(1);
      expect(parse("Morgens", "BBBB", reference, { locale }).getHours()).toBe(
        4,
      );
    });

    it("still recognizes afternoon and PM labels", () => {
      const afternoon = new Date(2026, 0, 15, 14, 30);
      for (const pattern of ["h:mm BBBB", "h:mm a", "h:mm aaaaa"]) {
        const text = format(afternoon, pattern, { locale });

        expect(parse(text, pattern, reference, { locale })).toEqual(afternoon);
      }
    });
  });
}
