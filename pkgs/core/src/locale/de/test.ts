import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { deAT } from "../de-AT/index.ts";
import { de } from "./index.ts";

describe.each([de, deAT])("$code locale", (locale) => {
  it.each([
    [10, "morgens 10:15"],
    [14, "nachmittags 2:15"],
  ])("parses a formatted flexible day period at hour %i", (hour, text) => {
    const date = new Date(2026, 1, 2, hour, 15);
    const pattern = "B h:mm";

    expect(format(date, pattern, { locale })).toBe(text);
    expect(parse(text, pattern, date, { locale })).toEqual(date);
  });
});
