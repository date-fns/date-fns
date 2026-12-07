import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { tr } from "./index.ts";

describe("tr locale", () => {
  it.each(["MMM", "MMMM", "LLL", "LLLL"])(
    "parses uppercase Turkish month names with %s",
    (token) => {
      const pattern = `d ${token} yyyy`;
      const options = { locale: tr };
      const referenceDate = new Date(2000, 0, 1);

      for (let month = 0; month < 12; month++) {
        const date = new Date(2024, month, 7);
        const input = format(date, pattern, options).toLocaleUpperCase("tr");
        expect(parse(input, pattern, referenceDate, options), input).toEqual(
          date,
        );
      }
    },
  );
});
