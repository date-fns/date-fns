import { describe, expect, it } from "vitest";
import { format } from "../../../../../format/index.ts";
import { parse } from "../../../../../parse/index.ts";
import { eo } from "../../../index.ts";

describe("Esperanto narrow day periods", () => {
  const options = { locale: eo };
  const reference = new Date(2025, 0, 2);

  it.each(["aaaaa", "bbbbb", "BBBBB"])(
    "round-trips every hour with %s",
    (token) => {
      for (let hour = 0; hour < 24; hour++) {
        const date = new Date(2025, 0, 2, hour);
        const pattern = "h:mm " + token;
        const value = format(date, pattern, options);
        expect(parse(value, pattern, reference, options)).toEqual(date);
      }
    },
  );

  it.each(["p", "P"])("still accepts the short PM label %s", (label) => {
    expect(parse("2 " + label, "h aaaaa", reference, options)).toEqual(
      new Date(2025, 0, 2, 14),
    );
  });
});
