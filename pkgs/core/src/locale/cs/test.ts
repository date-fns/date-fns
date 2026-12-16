import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { cs } from "./index.ts";

describe("cs locale", () => {
  it.each(["EEEEE", "iiiii", "eeeee", "ccccc"])(
    "parses narrow weekdays formatted with %s",
    (token) => {
      for (let day = 0; day < 7; day++) {
        const date = new Date(2024, 0, 7 + day);
        const label = format(date, token, { locale: cs });
        expect(parse(label, token, date, { locale: cs }).getDay()).toBe(day);
      }
    },
  );

  it("keeps single-letter weekday inputs", () => {
    const date = new Date(2024, 0, 7);
    expect(parse("p", "EEEEE", date, { locale: cs }).getDay()).toBe(1);
    expect(parse("s", "EEEEE", date, { locale: cs }).getDay()).toBe(3);
  });
});
