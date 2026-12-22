import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { sl } from "./index.ts";

describe("sl locale", () => {
  describe.each([
    { year: -1, abbreviated: "pr. n. št.", wide: "pred našim štetjem" },
    { year: 2026, abbreviated: "po n. št.", wide: "po našem štetju" },
  ])("era parsing for year $year", ({ year, abbreviated, wide }) => {
    it.each([
      ["G", abbreviated],
      ["GGGG", wide],
      ["GGGGG", abbreviated],
    ])("round-trips the formatted %s era", (token, label) => {
      const date = new Date(year, 6 /* Jul */, 15);
      const formatString = `yyyy-MM-dd ${token}`;
      const formatted = format(date, formatString, { locale: sl });

      expect(formatted).toBe(`${format(date, "yyyy-MM-dd")} ${label}`);
      expect(
        parse(formatted, formatString, new Date(0), { locale: sl }),
      ).toEqual(date);
    });
  });

  it.each([
    ["PR. N. ŠT.", 0],
    ["PO N. ŠT.", 1],
  ])(
    "matches the complete narrow era %s without consuming following text",
    (label, value) => {
      expect(sl.match.era(`${label} 2026`, { width: "narrow" })).toEqual({
        value,
        rest: " 2026",
      });
    },
  );

  it("rejects an unrecognized narrow era", () => {
    expect(sl.match.era("invalid", { width: "narrow" })).toBeNull();
  });
});
