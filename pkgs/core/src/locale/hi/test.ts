import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { hi } from "./index.ts";

describe("hi locale", () => {
  it.each(["QQQQ", "qqqq"])("parses formatted %s quarter names", (token) => {
    const referenceDate = new Date(2000, 0, 1);
    const pattern = token + " yyyy";
    for (const month of [0, 3, 6, 9]) {
      const date = new Date(2024, month, 1);
      const label = format(date, pattern, { locale: hi });
      expect(parse(label, pattern, referenceDate, { locale: hi })).toEqual(
        date,
      );
    }
  });

  it("still accepts numeric quarter labels", () => {
    expect(
      parse("3 तिमाही", "QQQQ", new Date(2024, 0, 1), { locale: hi }),
    ).toEqual(new Date(2024, 6, 1));
  });
});
