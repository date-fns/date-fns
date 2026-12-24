import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { gd } from "../../index.ts";

describe("gd quarters", () => {
  const referenceDate = new Date(2024, 0, 1);

  it.each([
    ["a' chiad chairteal", 0],
    ["an dàrna cairteal", 3],
    ["an treas cairteal", 6],
    ["an ceathramh cairteal", 9],
    ["2na cairteal", 3],
  ])("parses %s before a year", (label, month) => {
    for (const pattern of ["QQQQ y", "qqqq y"]) {
      expect(
        parse(label + " 2025", pattern, referenceDate, { locale: gd }),
      ).toEqual(new Date(2025, month, 1));
    }
  });
});
