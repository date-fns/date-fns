import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ro } from "./index.ts";

describe("ro locale", () => {
  it.each(["G", "GGGG", "GGGGG"])("round-trips both eras with %s", (token) => {
    const pattern = `${token} y`;
    for (const year of [-1900, 1901]) {
      const date = new Date(year, 0, 1);
      const text = format(date, pattern, { locale: ro });
      expect(
        parse(text, pattern, new Date(2020, 0, 1), { locale: ro }),
      ).toEqual(date);
    }
  });

  it("recognizes the alternative era abbreviations", () => {
    const options = { width: "abbreviated" } as const;
    expect(ro.match.era("Î.e.n.", options)?.value).toBe(0);
    expect(ro.match.era("e.n.", options)?.value).toBe(1);
  });
});
