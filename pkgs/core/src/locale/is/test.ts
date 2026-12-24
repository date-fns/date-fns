import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { is } from "./index.ts";

describe("is locale", () => {
  describe("quarters", () => {
    it("parses the abbreviated quarter labels produced by format", () => {
      const referenceDate = new Date(2024, 0 /* Jan */, 15, 12);
      ["QQQ", "qqq"].forEach((token) => {
        [0, 3, 6, 9].forEach((month, index) => {
          const date = new Date(2024, month, 15, 12);
          const label = format(date, token, { locale: is });
          expect(label).toBe(`${index + 1}F`);

          const parsed = parse(label, token, referenceDate, { locale: is });
          expect(parsed.getMonth()).toBe(month);
        });
      });
    });

    it("keeps accepting the q1-style aliases", () => {
      [1, 2, 3, 4].forEach((quarter) => {
        const result = is.match.quarter(`q${quarter}`, {
          width: "abbreviated",
          context: "formatting",
        });
        expect(result?.value).toBe(quarter);
      });
    });
  });
});
