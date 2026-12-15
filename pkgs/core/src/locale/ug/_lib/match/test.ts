import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { ug } from "../../index.ts";

describe("Uyghur quarter parsing", () => {
  const referenceDate = new Date(2025, 6, 15);

  it.each(["QQQ", "qqq", "QQQQ", "qqqq"])(
    "parses the formatted quarter with %s",
    (token) => {
      for (const month of [0, 3, 6, 9]) {
        const quarterStart = new Date(2025, month, 1);
        const text = format(quarterStart, token, { locale: ug });
        expect(parse(text, token, referenceDate, { locale: ug })).toEqual(
          quarterStart,
        );
      }
    },
  );

  it.each([1, 2, 3, 4])("keeps the legacy labels for quarter %i", (quarter) => {
    const quarterStart = new Date(2025, (quarter - 1) * 3, 1);
    expect(parse(`چ${quarter}`, "QQQ", referenceDate, { locale: ug })).toEqual(
      quarterStart,
    );
    expect(
      parse(`چارەك ${quarter}`, "QQQQ", referenceDate, { locale: ug }),
    ).toEqual(quarterStart);
  });
});
