import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { ht } from "./index.ts";

describe("ht locale", () => {
  const referenceDate = new Date(1986, 3, 4);

  it.each([
    ["8 AM", "h aaaaa", 8],
    ["2 PM", "h aaaaa", 14],
    ["8 maten", "h B", 8],
    ["2 aprèmidi", "h B", 14],
    ["2 ap.m.", "h BBBBB", 14],
    ["8 swa", "h B", 20],
  ])("parses Haitian Creole day periods in %s", (input, pattern, hour) => {
    const result = parse(input, pattern, referenceDate, { locale: ht });
    expect(result).toEqual(new Date(1986, 3, 4, hour));
  });
});
