import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ar } from "./index.ts";

describe("ar locale", () => {
  it("round-trips localized quarter names", () => {
    const referenceDate = new Date(2024, 0, 1);
    for (const month of [0, 3, 6, 9]) {
      const date = new Date(2024, month, 1);
      for (const token of ["QQQ", "QQQQ", "QQQQQ", "qqq", "qqqq", "qqqqq"]) {
        const name = format(date, token, { locale: ar });
        expect(parse(name, token, referenceDate, { locale: ar })).toEqual(date);
      }
    }
  });

  it("rejects leading characters before a wide quarter name", () => {
    const result = parse("xالربع الأول", "QQQQ'ل'", new Date(2024, 0, 1), {
      locale: ar,
    });
    expect(result.getTime()).toBeNaN();
  });
});
