import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { th } from "./index.ts";

describe("th locale", () => {
  const referenceDate = new Date(2026, 11, 12);

  it.each(["B h:mm", "BBBB h:mm", "BBBBB h:mm"])(
    "parses its formatted afternoon with %s",
    (pattern) => {
      const date = new Date(2026, 11, 12, 14, 35);
      const formatted = format(date, pattern, { locale: th });

      expect(formatted).toBe("ตอนกลางวัน 2:35");
      expect(parse(formatted, pattern, referenceDate, { locale: th })).toEqual(
        date,
      );
    },
  );

  it("still parses the standalone afternoon label", () => {
    expect(
      parse("บ่าย 2:35", "BBBB h:mm", referenceDate, { locale: th }),
    ).toEqual(new Date(2026, 11, 12, 14, 35));
  });
});
