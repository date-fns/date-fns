import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { faIR } from "./index.ts";

describe("fa-IR day periods", () => {
  const options = { locale: faIR };
  const referenceDate = new Date(2026, 10, 23);

  it.each(["B", "BB", "BBB", "BBBB", "BBBBB"])(
    "round-trips 12-hour times with %s",
    (token) => {
      const pattern = `h:mm ${token}`;
      for (const hour of [0, 2, 8, 12, 14, 19, 23]) {
        const date = new Date(2026, 10, 23, hour, 15);
        expect(
          parse(
            format(date, pattern, options),
            pattern,
            referenceDate,
            options,
          ),
        ).toEqual(date);
      }
    },
  );

  it.each(["a", "aaaa", "aaaaa", "b", "bbbb", "bbbbb"])(
    "round-trips AM, PM, noon and midnight with %s",
    (token) => {
      const pattern = `h:mm ${token}`;
      for (const hour of [0, 2, 12, 14]) {
        const date = new Date(2026, 10, 23, hour);
        expect(
          parse(
            format(date, pattern, options),
            pattern,
            referenceDate,
            options,
          ),
        ).toEqual(date);
      }
    },
  );
});
