import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { oc } from "./index.ts";

describe("oc locale", () => {
  it.each(["G", "GG", "GGG", "GGGG", "GGGGG"])(
    "parses the formatted %s era before a year",
    (token) => {
      const pattern = token + " y";
      const options = { locale: oc };

      for (const date of [new Date(-43, 0, 1), new Date(2024, 0, 1)]) {
        const text = format(date, pattern, options);
        expect(parse(text, pattern, new Date(2000, 0, 1), options)).toEqual(
          date,
        );
      }
    },
  );

  it("still accepts compact era abbreviations", () => {
    const options = { locale: oc };
    const reference = new Date(2000, 0, 1);

    expect(parse("ab.J.-C 44", "G y", reference, options)).toEqual(
      new Date(-43, 0, 1),
    );
    expect(parse("apr.J.C 2024", "GGGGG y", reference, options)).toEqual(
      new Date(2024, 0, 1),
    );
  });
});
