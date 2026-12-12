import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { mt } from "./index.ts";

describe("mt locale", () => {
  describe.each(["BBB", "BBBB", "BBBBB"])("%s", (token) => {
    it.each([0, 2, 6, 12, 15, 18, 22])(
      "parses the formatted day period at hour %i",
      (hour) => {
        const date = new Date(2026, 0, 1, hour, 35);
        const pattern = token + " h:mm";

        expect(
          parse(format(date, pattern, { locale: mt }), pattern, date, {
            locale: mt,
          }),
        ).toEqual(date);
      },
    );
  });

  it("still parses a previously accepted morning label", () => {
    const date = new Date(2026, 0, 1, 6, 35);
    expect(parse("ta' għodwa 6:35", "BBBB h:mm", date, { locale: mt })).toEqual(
      date,
    );
  });
});
