import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { vi } from "../../index.ts";

describe("Vietnamese ordinal quarters", () => {
  const reference = new Date(2000, 0, 1);
  const options = { locale: vi };

  it.each(["Qo", "qo"])("round-trips all quarters with %s", (token) => {
    const romans = ["I", "II", "III", "IV"];
    for (const year of [1999, 2000, 2024, 2025]) {
      for (let quarter = 0; quarter < 4; quarter++) {
        const date = new Date(year, quarter * 3, 1);
        const pattern = "yyyy " + token;
        const formatted = format(date, pattern, options);
        expect(formatted).toBe(year + " " + romans[quarter]);
        expect(parse(formatted, pattern, reference, options)).toEqual(date);
        expect(
          parse(formatted.toLowerCase(), pattern, reference, options),
        ).toEqual(date);
        expect(
          parse(year + " 0" + (quarter + 1), pattern, reference, options),
        ).toEqual(date);
      }
    }
  });

  it.each(["0", "5", "IIII", "VI", "IIX", "2x"])("rejects %s", (input) => {
    expect(parse(input, "Qo", reference, options).getTime()).toBeNaN();
  });

  it("does not accept Roman numerals in the month ordinal", () => {
    expect(parse("II", "Mo", reference, options).getTime()).toBeNaN();
    expect(parse("02", "Mo", reference, options)).toEqual(new Date(2000, 1, 1));
  });
});
