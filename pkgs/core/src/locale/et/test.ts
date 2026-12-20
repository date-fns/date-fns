import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { et } from "./index.ts";

describe("et locale", () => {
  const options = { locale: et };
  const monday = new Date(2024, 0, 1);

  it.each(["E", "EE", "EEE", "iii", "eee", "ccc"])(
    "parses the seven abbreviated weekdays formatted with %s",
    (token) => {
      for (let day = 1; day <= 7; day++) {
        const date = new Date(2024, 0, day);
        const pattern = token;
        const label = format(date, pattern, options);
        expect(parse(label, pattern, monday, options), label).toEqual(date);
      }
    },
  );

  it.each(["esm.", "esm", "es."])("keeps accepting %s for Monday", (alias) => {
    expect(parse(alias, "EEE", monday, options)).toEqual(monday);
  });
});
