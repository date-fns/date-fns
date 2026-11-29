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
});
