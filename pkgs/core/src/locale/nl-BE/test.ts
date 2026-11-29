import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { nlBE } from "./index.ts";

describe("nl-BE day periods", () => {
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
      `matches the localized %s period with ${width} width`,
      (period) => {
        const text = nlBE.localize.dayPeriod(period, { width });
        expect(nlBE.match.dayPeriod(text, { width })).toEqual({
          value: period,
          rest: "",
        });
      },
    );
  }

  for (const token of ["bbbb", "bbbbb", "BBBB", "BBBBB"]) {
    it.each([0, 4, 7, 11, 12, 15, 18, 23])(
      `parses hour %i formatted with ${token}`,
      (hour) => {
        const date = new Date(2024, 0, 15, hour);
        const pattern = `h ${token}`;
        const text = format(date, pattern, { locale: nlBE });
        expect(parse(text, pattern, date, { locale: nlBE })).toEqual(date);
      },
    );
  }

  it.each([
    ["het middaguur", "noon"],
    ["'s middags", "afternoon"],
  ] as const)("continues to accept %s", (text, period) => {
    expect(nlBE.match.dayPeriod(text)).toEqual({ value: period, rest: "" });
  });
});
