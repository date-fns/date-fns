import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ar } from "./index.ts";

describe("ar locale", () => {
  it("round-trips both eras at every label width", () => {
    const reference = new Date(2000, 0, 1);
    for (const year of [-43, 2026]) {
      const date = new Date(year, 0, 1);
      for (const pattern of ["y G", "y GGGG", "y GGGGG"]) {
        const text = format(date, pattern, { locale: ar });
        expect(parse(text, pattern, reference, { locale: ar })).toEqual(date);
      }
    }
  });

  it("only matches an era at the start of the input", () => {
    for (const width of ["narrow", "abbreviated", "wide"] as const) {
      const label = ar.localize.era(1, { width });
      expect(ar.match.era("x" + label, { width })).toBeNull();
    }
  });
});
