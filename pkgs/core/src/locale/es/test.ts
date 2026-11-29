import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { es } from "./index.ts";

describe("es locale", () => {
  it.each(["b", "bbbb", "bbbbb"])(
    "round-trips noon and midnight with %s",
    (token) => {
      const pattern = `h:mm ${token}`;
      const options = { locale: es };

      for (const hours of [0, 12]) {
        const date = new Date(2024, 0, 7, hours);
        const formatted = format(date, pattern, options);

        expect(parse(formatted, pattern, date, options)).toEqual(date);
      }
    },
  );

  it("matches the full midnight label as midnight", () => {
    expect(es.match.dayPeriod("medianoche", { width: "wide" })).toEqual({
      value: "midnight",
      rest: "",
    });
  });
});
