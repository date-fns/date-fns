import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { arDZ } from "./index.ts";

describe("ar-DZ locale", () => {
  it.each(["QQQQ", "qqqq"])(
    "parses spelled-out and numeric quarter names with %s",
    (token) => {
      const pattern = `${token} yyyy`;
      const options = { locale: arDZ };
      const reference = new Date(2020, 1, 29);

      for (const quarter of [1, 2, 3, 4]) {
        const date = new Date(2024, (quarter - 1) * 3, 1);
        const name = format(date, pattern, options);

        expect(parse(name, pattern, reference, options)).toEqual(date);
        expect(
          parse(`الربع ${quarter} 2024`, pattern, reference, options),
        ).toEqual(date);
      }
    },
  );
});
