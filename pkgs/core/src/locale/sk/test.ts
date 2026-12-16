import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { sk } from "./index.ts";

describe("sk locale", () => {
  const date = new Date(2024, 0, 1, 14);

  it.each(["B", "BB", "BBB"])(
    "parses the formatted afternoon with %s",
    (token) => {
      const pattern = "h " + token;
      const label = format(date, pattern, { locale: sk });

      expect(parse(label, pattern, date, { locale: sk })).toEqual(date);
    },
  );

  it("still accepts the shorter afternoon abbreviation", () => {
    expect(parse("2 pop.", "h B", date, { locale: sk })).toEqual(date);
  });

  it.each(["abbreviated", "wide"] as const)(
    "matches the %s night period",
    (width) => {
      expect(sk.match.dayPeriod("v noci", { width })).toEqual({
        value: "night",
        rest: "",
      });
    },
  );
});
