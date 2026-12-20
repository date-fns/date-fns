import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { is } from "./index.ts";

describe("is locale", () => {
  const options = { locale: is };
  const reference = new Date(2024, 0, 1);

  it.each(["MMM", "MMMM", "LLL", "LLLL"])(
    "parses all formatted month names with %s",
    (token) => {
      const pattern = `dd ${token} yyyy`;
      for (let month = 0; month < 12; month++) {
        const date = new Date(2024, month, 15);
        const label = format(date, pattern, options);
        expect(parse(label, pattern, reference, options), label).toEqual(date);
      }
    },
  );

  it.each([
    ["mars.", 2],
    ["apríl.", 3],
    ["águst", 7],
    ["sep.", 8],
    ["oct.", 9],
    ["nov.", 10],
    ["dec.", 11],
  ] as const)("accepts the alias %s with MMM", (label, month) => {
    expect(parse(label, "MMM", reference, options)).toEqual(
      new Date(2024, month, 1),
    );
  });
});
