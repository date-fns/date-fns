import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { is } from "./index.ts";

describe("is locale", () => {
  describe("abbreviated quarter parsing", () => {
    it("round-trips QQQ and qqq labels produced by format", () => {
      const referenceDate = new Date(2024, 0, 15, 12);

      [0, 3, 6, 9].forEach((month) => {
        const date = new Date(2024, month, 1, 0, 0, 0, 0);
        (["QQQ", "qqq"] as const).forEach((token) => {
          const formatted = format(date, token, { locale: is });
          const parsed = parse(formatted, token, referenceDate, { locale: is });
          expect(parsed).toEqual(date);
        });
      });
    });

    it("keeps parsing legacy q1-q4 quarter aliases", () => {
      const referenceDate = new Date(2024, 0, 15, 12);

      [
        ["q1", 0],
        ["q2", 3],
        ["q3", 6],
        ["q4", 9],
      ].forEach(([label, month]) => {
        expect(
          parse(label as string, "QQQ", referenceDate, { locale: is }),
        ).toEqual(new Date(2024, month as number, 1, 0, 0, 0, 0));
      });
    });
  });
});
