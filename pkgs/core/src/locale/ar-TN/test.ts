import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { arTN } from "./index.ts";

describe("ar-TN locale", () => {
  it.each(["Q", "QQQ", "QQQQ", "q", "qqq", "qqqq"])(
    "parses all four quarters formatted with %s",
    (token) => {
      const pattern = `${token} yyyy`;
      const options = { locale: arTN };
      const reference = new Date(2020, 1, 29);

      for (const month of [0, 3, 6, 9]) {
        const date = new Date(2024, month, 1);
        const label = format(date, pattern, options);

        expect(parse(label, pattern, reference, options)).toEqual(date);
      }
    },
  );
});
