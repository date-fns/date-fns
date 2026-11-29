import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ptBR } from "../pt-BR/index.ts";
import { pt } from "./index.ts";

describe.each([pt, ptBR])("$code era parsing", (locale) => {
  for (const date of [new Date(2024, 0, 15), new Date(-100, 0, 15)]) {
    it.each(["G", "GG", "GGG", "GGGG", "GGGGG"])(
      `parses the formatted era and year ${date.getFullYear()} with %s`,
      (token) => {
        const pattern = `${token} y-MM-dd`;
        const text = format(date, pattern, { locale });

        expect(parse(text, pattern, date, { locale })).toEqual(date);
      },
    );
  }

  it.each([
    ["a.C.", -1999],
    ["a C", -1999],
    ["AC", -1999],
    ["d.C.", 2000],
    ["d C", 2000],
    ["DC", 2000],
  ])("parses the accepted era label %s", (era, year) => {
    expect(
      parse(`${era} 2000`, "GGG y", new Date(2024, 0, 1), {
        locale,
      }).getFullYear(),
    ).toBe(year);
  });
});

describe("pt common-era labels", () => {
  it.each([
    ["a.E.C.", -1999],
    ["a E C", -1999],
    ["e.C.", 2000],
    ["e C", 2000],
  ])("parses the accepted era label %s", (era, year) => {
    expect(
      parse(`${era} 2000`, "GGG y", new Date(2024, 0, 1), {
        locale: pt,
      }).getFullYear(),
    ).toBe(year);
  });
});
