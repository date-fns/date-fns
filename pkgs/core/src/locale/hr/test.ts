import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { hr } from "./index.ts";

describe("hr locale", () => {
  it.each(["PPP", "d LLLL yyyy", "d MMMMM yyyy", "d LLLLL yyyy"])(
    "parses all twelve months formatted with %s",
    (pattern) => {
      for (let month = 0; month < 12; month++) {
        const date = new Date(2024, month, 16);
        const value = format(date, pattern, { locale: hr });
        expect(
          parse(value, pattern, new Date(2000, 0, 1), { locale: hr }),
        ).toEqual(date);
      }
    },
  );
});
