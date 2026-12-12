import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { te } from "./index.ts";

describe("te locale", () => {
  const options = { locale: te };
  const referenceDate = new Date(2020, 0, 1);

  for (const token of ["MMM", "LLL", "MMMMM", "LLLLL"]) {
    it(`parses all months formatted with ${token}`, () => {
      for (let month = 0; month < 12; month++) {
        const date = new Date(2020, month, 1);
        const formatted = format(date, token, options);
        expect(parse(formatted, token, referenceDate, options)).toEqual(date);
      }
    });
  }

  it("still accepts shorter month abbreviations", () => {
    expect(parse("సెప్", "MMM", referenceDate, options)).toEqual(
      new Date(2020, 8 /* Sep */, 1),
    );
    expect(parse("నవ", "MMM", referenceDate, options)).toEqual(
      new Date(2020, 10 /* Nov */, 1),
    );
    expect(parse("డిసె", "MMM", referenceDate, options)).toEqual(
      new Date(2020, 11 /* Dec */, 1),
    );
  });
});
