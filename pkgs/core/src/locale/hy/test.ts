import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { hy } from "./index.ts";

describe("hy locale", () => {
  it.each(["MMMM", "LLLL"])("round-trips full month names with %s", (token) => {
    const pattern = `${token} d, yyyy`;
    const referenceDate = new Date(2025, 11, 31);

    for (let month = 0; month < 12; month++) {
      const date = new Date(2025, month, 12);
      const formatted = format(date, pattern, { locale: hy });

      expect(parse(formatted, pattern, referenceDate, { locale: hy })).toEqual(
        date,
      );
    }
  });

  it.each(["MMM", "LLL"])("distinguishes July with %s", (token) => {
    const july = new Date(2025, 6, 12);
    const pattern = `${token} d, yyyy`;

    expect(parse("հուլ 12, 2025", pattern, july, { locale: hy })).toEqual(july);
    expect(parse("հուն 12, 2025", pattern, july, { locale: hy })).toEqual(
      new Date(2025, 0, 12),
    );
  });
});
