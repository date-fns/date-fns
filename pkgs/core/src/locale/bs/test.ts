import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { bs } from "./index.ts";

describe("bs locale", () => {
  const reference = new Date(2024, 0, 7);
  const options = { locale: bs };

  it.each([
    "EEE",
    "EEEE",
    "EEEEEE",
    "eee",
    "eeee",
    "eeeeee",
    "ccc",
    "cccc",
    "cccccc",
  ])("round-trips all seven weekdays with %s", (token) => {
    for (let weekday = 0; weekday < 7; weekday++) {
      const date = new Date(2024, 0, 7 + weekday);
      expect(
        parse(format(date, token, options), token, reference, options).getDay(),
      ).toBe(weekday);
    }
  });

  it.each([
    ["cet", "EEE"],
    ["cetvrtak", "EEEE"],
  ])("keeps accepting %s with %s", (value, token) => {
    expect(parse(value, token, reference, options).getDay()).toBe(4);
  });
});
