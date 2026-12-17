import { describe, expect, it } from "vitest";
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
});
