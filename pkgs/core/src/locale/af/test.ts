import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { af } from "./index.ts";

describe("af locale", () => {
  const options = { locale: af };
  const referenceDate = new Date(2026, 0, 1);

  it.each([
    ["d MMMM yyyy", 2],
    ["d LLLL yyyy", 2],
    ["d MMM yyyy", 11],
    ["d LLL yyyy", 11],
    ["d MMMM yyyy", 11],
    ["d LLLL yyyy", 11],
  ])("round-trips %s for month index %i", (pattern, month) => {
    const date = new Date(2026, month, 15);
    expect(
      parse(format(date, pattern, options), pattern, referenceDate, options),
    ).toEqual(date);
  });

  it.each(["Dec", "Dec."])("still accepts %s for December", (month) => {
    expect(
      parse(`15 ${month} 2026`, "d MMM yyyy", referenceDate, options),
    ).toEqual(new Date(2026, 11, 15));
  });
});
