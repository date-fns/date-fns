import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { hi } from "./index.ts";

describe("hi locale", () => {
  it.each(["EEEEE", "EEEEEE"])(
    "round-trips Hindi weekdays with %s",
    (token) => {
      const sunday = new Date(2024, 0, 7);
      for (let day = 0; day < 7; day++) {
        const date = new Date(2024, 0, 7 + day);
        const label = format(date, token, { locale: hi });
        expect(parse(label, token, sunday, { locale: hi })).toEqual(date);
      }
    },
  );

  it("still accepts abbreviated weekdays with the short token", () => {
    expect(
      parse("शुक्र", "EEEEEE", new Date(2024, 0, 7), { locale: hi }),
    ).toEqual(new Date(2024, 0, 12));
  });
});
