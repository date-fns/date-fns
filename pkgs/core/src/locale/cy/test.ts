import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { cy } from "./index.ts";

describe("cy locale", () => {
  describe("narrow months", () => {
    it("parses the narrow month labels produced by format", () => {
      const referenceDate = new Date(2019, 0 /* Jan */, 1);
      ["MMMMM", "LLLLL"].forEach((token) => {
        [
          [0, "I"],
          [1, "Ch"],
          [2, "Ma"],
          [3, "E"],
          [4, "Mi"],
          [5, "Me"],
          [6, "G"],
          [7, "A"],
          [8, "Md"],
          [9, "H"],
          [10, "T"],
          [11, "Rh"],
        ].forEach(([month, expected]) => {
          const date = new Date(2019, month as number, 11);
          const label = format(date, token, { locale: cy });
          expect(label).toBe(expected);

          const parsed = parse(label, token, referenceDate, { locale: cy });
          expect(parsed.getMonth()).toBe(month);
        });
      });
    });
  });
});
