import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { tr } from "./index.ts";

describe("tr locale", () => {
  it.each(["MMM", "MMMM", "LLL", "LLLL"])(
    "parses uppercase Turkish month names with %s",
    (token) => {
      const pattern = `d ${token} yyyy`;
      const options = { locale: tr };
      const referenceDate = new Date(2000, 0, 1);

      for (let month = 0; month < 12; month++) {
        const date = new Date(2024, month, 7);
        const input = format(date, pattern, options).toLocaleUpperCase("tr");
        expect(parse(input, pattern, referenceDate, options), input).toEqual(
          date,
        );
      }
    },
  );

  it.each(["EEEE", "eeee", "cccc", "iiii", "PPPP"])(
    "parses uppercase Turkish weekdays with %s",
    (pattern) => {
      const options = { locale: tr };
      const referenceDate = new Date(2024, 4, 15);

      for (let day = 13; day <= 19; day++) {
        const date = new Date(2024, 4, day);
        const input = format(date, pattern, options).toLocaleUpperCase("tr");
        expect(parse(input, pattern, referenceDate, options), input).toEqual(
          date,
        );
      }
    },
  );

  it.each([
    ["GECE YARISI", "midnight", 0],
    ["SABAHLEYİN", "morning", 4],
    ["AKŞAMLEYİN", "evening", 17],
    ["GECELEYİN", "night", 0],
  ] as const)(
    "parses the uppercase Turkish day period %s",
    (input, period, hour) => {
      expect(tr.match.dayPeriod(input, { width: "wide" })).toEqual({
        value: period,
        rest: "",
      });
      expect(
        parse(input, "BBBB", new Date(2024, 0, 1), { locale: tr }),
      ).toEqual(new Date(2024, 0, 1, hour));
    },
  );
});
