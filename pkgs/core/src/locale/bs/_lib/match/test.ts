import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { bs } from "../../index.ts";

describe("bs day periods", () => {
  const dateOptions = { locale: bs };
  const ref = new Date(2024, 0, 7, 6);

  it.each(["b", "bb", "bbb", "bbbb", "bbbbb"])(
    "round-trips midnight, noon and PM with %s",
    (token) => {
      const pattern = "h:mm " + token;
      for (const hour of [0, 7, 12, 19]) {
        const date = new Date(2024, 0, 7, hour);
        expect(
          parse(format(date, pattern, dateOptions), pattern, ref, dateOptions),
        ).toEqual(date);
      }
    },
  );

  it.each([
    ["ponoc", "midnight"],
    ["ponoć", "midnight"],
    ["podne", "noon"],
    ["popodne", "afternoon"],
    ["poslije podne", "afternoon"],
    ["PM", "pm"],
    ["AM", "am"],
  ] as const)("reads %s as %s", (label, period) => {
    expect(bs.match.dayPeriod(label)).toEqual({ value: period, rest: "" });
  });
});
