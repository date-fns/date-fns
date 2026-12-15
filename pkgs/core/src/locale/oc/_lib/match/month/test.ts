import { expect, it } from "vitest";
import { format } from "../../../../../format/index.ts";
import { parse } from "../../../../../parse/index.ts";
import { oc } from "../../../index.ts";

it.each(["MMM", "MMMM", "MMMMM", "LLL", "LLLL", "LLLLL"])(
  "round-trips Occitan months with %s",
  (token) => {
    const reference = new Date(2024, 0, 1);
    const options = { locale: oc };
    const pattern = `d ${token} yyyy`;
    for (let month = 0; month < 12; month++) {
      const date = new Date(2025, month, 15);
      const value = format(date, pattern, options);
      expect(parse(value, pattern, reference, options), value).toEqual(date);
    }
  },
);
