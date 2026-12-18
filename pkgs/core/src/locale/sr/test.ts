import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { srLatn } from "../sr-Latn/index.ts";
import { sr } from "./index.ts";

describe("Serbian wide month names", () => {
  it.each([
    ["мај", sr, 4],
    ["маја", sr, 4],
    ["јануара", sr, 0],
    ["maja", srLatn, 4],
    ["januara", srLatn, 0],
  ] as const)("consumes the full month name %s", (name, locale, value) => {
    expect(locale.match.month(name + " 2026", { width: "wide" })).toEqual({
      value,
      rest: " 2026",
    });
  });

  it.each([
    ["LLLL 'а' yyyy", sr],
    ["LLLL 'a' yyyy", srLatn],
  ] as const)("round-trips a separate literal with %s", (pattern, locale) => {
    const date = new Date(2026, 0, 1);
    const text = format(date, pattern, { locale });

    expect(parse(text, pattern, date, { locale })).toEqual(date);
  });
});
