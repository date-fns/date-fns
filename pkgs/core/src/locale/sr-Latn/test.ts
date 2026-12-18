import { expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { srLatn } from "./index.ts";

it.each(["B", "BB", "BBB", "BBBB", "BBBBB"])(
  "parses ujutru as morning with %s",
  (token) => {
    const reference = new Date(2024, 0, 15, 8);
    const options = { locale: srLatn };
    const label = format(reference, token, options);
    expect(label).toBe("ujutru");
    expect(parse(label, token, reference, options)).toEqual(
      new Date(2024, 0, 15, 4),
    );
  },
);
