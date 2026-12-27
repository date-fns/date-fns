import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { vi } from "./index.ts";

describe("vi locale", () => {
  it.each(["Y-wo-e", "R-Io-i"])(
    "round-trips ordinal weeks with %s",
    (pattern) => {
      const options = { locale: vi, useAdditionalWeekYearTokens: true };
      for (const date of [new Date(2024, 0, 1), new Date(2024, 10, 24)]) {
        const text = format(date, pattern, options);
        expect(parse(text, pattern, new Date(2000, 0, 1), options)).toEqual(
          date,
        );
      }
    },
  );

  it("preserves numeric ordinals and limits week labels to weeks", () => {
    expect(vi.match.ordinalNumber("12!", { unit: "week" })).toEqual({
      value: 12,
      rest: "!",
    });
    expect(vi.match.ordinalNumber("thứ 2", { unit: "month" })).toBeNull();
    expect(vi.match.ordinalNumber("thứ", { unit: "week" })).toBeNull();
  });
});
