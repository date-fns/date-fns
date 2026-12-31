import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { uzCyrl } from "./index.ts";

describe("uz-Cyrl locale", () => {
  const options = { locale: uzCyrl };
  const reference = new Date(2000, 0, 1);

  it.each(["G y", "GGGG y", "GGGGG y"])(
    "parses both formatted eras with %s",
    (pattern) => {
      for (const date of [new Date(-42, 0, 1), new Date(2026, 0, 1)]) {
        const text = format(date, pattern, options);
        expect(parse(text, pattern, reference, options)).toEqual(date);
      }
    },
  );

  it("distinguishes the previously accepted era spellings", () => {
    expect(parse("м. 2026", "G y", reference, options)).toEqual(
      new Date(2026, 0, 1),
    );
    expect(parse("милоддан кейин 2026", "GGGG y", reference, options)).toEqual(
      new Date(2026, 0, 1),
    );
    expect(parse("милоддан аввал 43", "GGGG y", reference, options)).toEqual(
      new Date(-42, 0, 1),
    );
  });
});
