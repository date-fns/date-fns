import { expect, it } from "vitest";
import { format } from "../../../../../format/index.ts";
import { parse } from "../../../../../parse/index.ts";
import { bs } from "../../../index.ts";

it.each(["B", "BB", "BBB", "BBBB", "BBBBB"])(
  "parses ujutru as morning with %s",
  (token) => {
    const reference = new Date(2024, 0, 7, 8);
    const options = { locale: bs };
    const value = format(reference, token, options);

    expect(value).toBe("ujutru");
    expect(parse(value, token, reference, options)).toEqual(
      new Date(2024, 0, 7, 4),
    );
  },
);
