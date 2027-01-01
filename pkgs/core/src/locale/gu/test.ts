import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { gu } from "./index.ts";

describe("gu locale", () => {
  const options = { locale: gu };
  const referenceDate = new Date(2000, 0, 1);

  for (const pattern of ["MMMMM d yyyy", "LLLLL d yyyy"]) {
    it(`parses unambiguous narrow month names in ${pattern}`, () => {
      for (const month of [0, 1, 2, 3, 4, 5, 6, 8, 10, 11]) {
        const date = new Date(2025, month, 15);
        const text = format(date, pattern, options);
        expect(parse(text, pattern, referenceDate, options)).toEqual(date);
      }
    });
  }

  it("rejects the shared narrow name for August and October", () => {
    const result = parse("ઓ", "MMMMM", referenceDate, options);
    expect(result.getTime()).toBeNaN();
  });
});
