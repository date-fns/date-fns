import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { ar } from "../../index.ts";

describe("ar day periods", () => {
  const referenceDate = new Date(2024, 0, 1);

  it.each(["b", "bbbb", "bbbbb"])("parses midnight with %s", (token) => {
    const result = parse("12:30 منتصف الليل", "h:mm " + token, referenceDate, {
      locale: ar,
    });
    expect(result).toEqual(new Date(2024, 0, 1, 0, 30));
  });

  it("keeps the single-letter PM marker", () => {
    expect(parse("2 م", "h b", referenceDate, { locale: ar })).toEqual(
      new Date(2024, 0, 1, 14),
    );
  });

  it("distinguishes the afternoon from noon", () => {
    expect(ar.match.dayPeriod("بعد الظهر")?.value).toBe("afternoon");
    expect(ar.match.dayPeriod("الظهر")?.value).toBe("noon");
  });
});
