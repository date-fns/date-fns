import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { th } from "../../index.ts";

describe("Thai abbreviated month parsing", () => {
  const referenceDate = new Date(2026, 0, 1);

  it("leaves a following literal apostrophe for the next parse token", () => {
    const date = new Date(2026, 11, 1);
    const pattern = "MMM''yy";
    const input = format(date, pattern, { locale: th });

    expect(input).toBe("ธ.ค.'26");
    expect(parse(input, pattern, referenceDate, { locale: th })).toEqual(date);
  });

  it("matches December directly without requiring an apostrophe", () => {
    expect(th.match.month("ธ.ค.", { width: "abbreviated" })).toEqual({
      value: 11,
      rest: "",
    });
  });
});
