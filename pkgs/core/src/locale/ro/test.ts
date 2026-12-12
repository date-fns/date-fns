import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ro } from "./index.ts";

describe("ro locale", () => {
  const options = { locale: ro };
  const reference = new Date(2023, 0, 1);

  it.each(["QQQ", "QQQQ", "QQQQQ", "qqq", "qqqq", "qqqqq"])(
    "parses formatted quarters with %s",
    (token) => {
      const pattern = `${token} yyyy`;

      for (let quarter = 0; quarter < 4; quarter++) {
        const date = new Date(2024, quarter * 3, 1);
        const formatted = format(date, pattern, options);
        expect(
          parse(formatted, pattern, reference, options),
          formatted,
        ).toEqual(date);
      }
    },
  );

  it.each([1, 2, 3, 4])("keeps accepting trimestrul %s", (quarter) => {
    const date = parse(
      `trimestrul ${quarter} 2024`,
      "QQQQ yyyy",
      reference,
      options,
    );

    expect(date).toEqual(new Date(2024, (quarter - 1) * 3, 1));
  });
});
