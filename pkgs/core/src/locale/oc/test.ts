import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { oc } from "./index.ts";

describe("oc day periods", () => {
  for (const context of ["standalone", "formatting"] as const) {
    for (const width of ["narrow", "abbreviated", "wide"] as const) {
      it.each([
        "am",
        "pm",
        "midnight",
        "noon",
        "morning",
        "afternoon",
        "evening",
        "night",
      ] as const)(
        `matches the ${context} %s period with ${width} width`,
        (period) => {
          const text = oc.localize.dayPeriod(period, { width, context });
          expect(oc.match.dayPeriod(text, { width })).toEqual({
            value: period,
            rest: "",
          });
        },
      );
    }
  }

  for (const token of ["bbbb", "bbbbb", "BBBB", "BBBBB"]) {
    it.each([0, 4, 7, 11, 12, 15, 18, 23])(
      `parses hour %i formatted with ${token}`,
      (hour) => {
        const date = new Date(2024, 0, 15, hour);
        const pattern = `h ${token}`;
        const text = format(date, pattern, { locale: oc });
        expect(parse(text, pattern, date, { locale: oc })).toEqual(date);
      },
    );
  }

  it.each([
    ["4 AM.", 4],
    ["4 A.M.", 4],
    ["4 PM.", 16],
    ["4 P.M.", 16],
  ] as const)(
    "keeps an explicit period after the label in %s",
    (text, hour) => {
      const reference = new Date(2024, 0, 15, 9);
      const expected = new Date(2024, 0, 15, hour);
      expect(parse(text, "h a'.'", reference, { locale: oc })).toEqual(
        expected,
      );
      expect(parse(text, "h a", reference, { locale: oc })).toEqual(expected);
    },
  );

  for (const token of ["a", "b", "B"]) {
    for (const [literal, suffix, day] of [
      [". local", "'. local'", 15],
      [". 2024", "'. 'yyyy", 1],
      ["..", "'..'", 15],
      [". 'local'", "'. ''local'''", 15],
    ] as const) {
      it.each([
        ["AM", 4],
        ["A.M", 4],
        ["PM", 16],
        ["P.M", 16],
      ] as const)(
        `keeps the full literal ${suffix} after ${token} in %s`,
        (label, hour) => {
          const reference = new Date(2024, 0, 15, 9);
          const pattern = `h ${token}${suffix}`;
          const expected = new Date(2024, 0, day, hour);
          expect(
            parse(`4 ${label}${literal}`, pattern, reference, { locale: oc }),
          ).toEqual(expected);
          expect(
            parse(`4 ${label}.${literal}`, pattern, reference, { locale: oc }),
          ).toEqual(expected);
        },
      );
    }
  }
});
