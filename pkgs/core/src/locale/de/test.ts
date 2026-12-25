import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { de } from "./index.ts";

describe("de locale", () => {
  it.each([
    [8, "h a", "8 AM"],
    [20, "h a", "8 PM"],
    [8, "h aa", "8 AM"],
    [20, "h aa", "8 PM"],
    [8, "h aaa", "8 am"],
    [20, "h aaa", "8 pm"],
  ] as const)("round-trips %i:00 using %s", (hour, pattern, text) => {
    const date = new Date(2024, 0, 1, hour);
    expect(format(date, pattern, { locale: de })).toBe(text);
    expect(parse(text, pattern, date, { locale: de })).toEqual(date);
  });

  it("still parses the previous German abbreviations", () => {
    const date = new Date(2024, 0, 1);
    expect(parse("8 vorm.", "h a", date, { locale: de }).getHours()).toBe(8);
    expect(parse("8 nachm.", "h a", date, { locale: de }).getHours()).toBe(20);
  });
});
