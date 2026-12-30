import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { ru } from "../../index.ts";

describe("ru locale", () => {
  it("preserves the comma after an abbreviated weekday", () => {
    const date = new Date(2024, 0, 1);
    const pattern = "EEE, d MMMM yyyy";
    const text = format(date, pattern, { locale: ru });
    expect(parse(text, pattern, new Date(2000, 0, 1), { locale: ru })).toEqual(
      date,
    );
  });

  it("still accepts a period after an abbreviated weekday", () => {
    const day = ru.match.day("пнд.,", { width: "abbreviated" });
    expect(day).toEqual({ value: 1, rest: "," });
  });
});
