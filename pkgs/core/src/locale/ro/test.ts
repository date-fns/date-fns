import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ro } from "./index.ts";

const periods = [
  "am",
  "pm",
  "midnight",
  "noon",
  "morning",
  "afternoon",
  "evening",
  "night",
] as const;
const widths = ["narrow", "abbreviated", "wide"] as const;

describe("ro day periods", () => {
  for (const context of ["standalone", "formatting"] as const) {
    for (const width of widths) {
      it.each(periods)(`matches %s in ${context} ${width} form`, (period) => {
        const text = ro.localize.dayPeriod(period, { context, width });
        expect(ro.match.dayPeriod(`${text} remaining`, { width })).toEqual({
          value: period,
          rest: " remaining",
        });
      });
    }
  }

  for (const token of ["a", "aaaa", "aaaaa", "b", "bbbb", "bbbbb"]) {
    it.each([0, 9, 12, 15, 19, 23])(
      `round-trips ${token} at hour %i`,
      (hour) => {
        const date = new Date(2025, 0, 15, hour);
        const pattern = `${token} h:mm`;
        const text = format(date, pattern, { locale: ro });
        expect(parse(text, pattern, date, { locale: ro })).toEqual(date);
      },
    );
  }

  for (const token of ["B", "BBBB", "BBBBB"]) {
    it.each([2, 9, 15, 19])(`round-trips ${token} at hour %i`, (hour) => {
      const date = new Date(2025, 0, 15, hour, 30);
      const pattern = `${token} h:mm`;
      const text = format(date, pattern, { locale: ro });
      expect(parse(text, pattern, date, { locale: ro })).toEqual(date);
    });
  }

  it.each([
    ["amiaza", "noon"],
    ["dimineaţa", "morning"],
    ["după-amiaza", "afternoon"],
    ["seara", "evening"],
    ["noaptea", "night"],
  ])("keeps accepting the legacy spelling %s", (text, period) => {
    expect(ro.match.dayPeriod(text)).toEqual({ value: period, rest: "" });
  });
});
