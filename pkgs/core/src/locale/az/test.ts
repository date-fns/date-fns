import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { az } from "./index.ts";

describe("az locale", () => {
  it.each([
    ["yo-MM-dd", "2060-ıncı-02-29", new Date(2060, 1, 29)],
    ["yyyy Do", "2024 90-ıncı", new Date(2024, 2, 30)],
  ] as const)("round-trips the -ıncı suffix with %s", (pattern, text, date) => {
    expect(format(date, pattern, { locale: az })).toBe(text);
    expect(parse(text, pattern, new Date(2000, 0, 1), { locale: az })).toEqual(
      date,
    );
  });
});
