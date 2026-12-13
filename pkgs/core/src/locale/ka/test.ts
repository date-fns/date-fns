import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ka } from "./index.ts";

describe("ka locale", () => {
  it.each([
    "d MMM yyyy",
    "d MMMM yyyy",
    "d MMMMM yyyy",
    "d LLL yyyy",
    "d LLLL yyyy",
    "d LLLLL yyyy",
    "PP",
    "PPP",
    "PPPP",
  ])("parses all Georgian months formatted with %s", (pattern) => {
    const options = { locale: ka };
    const reference = new Date(2023, 0, 1);

    for (let month = 0; month < 12; month++) {
      const date = new Date(2024, month, 15);
      const formatted = format(date, pattern, options);
      expect(parse(formatted, pattern, reference, options), formatted).toEqual(
        date,
      );
    }
  });
});
