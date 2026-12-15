import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { mk } from "../../index.ts";

describe("Macedonian day periods", () => {
  const options = { locale: mk };
  const reference = new Date(2025, 0, 2);
  it.each([
    "a",
    "aa",
    "aaa",
    "aaaa",
    "aaaaa",
    "b",
    "bb",
    "bbb",
    "bbbb",
    "bbbbb",
    "B",
    "BB",
    "BBB",
    "BBBB",
    "BBBBB",
  ])("round-trips all 24 hours with %s", (token) => {
    for (let hour = 0; hour < 24; hour++) {
      const date = new Date(2025, 0, 2, hour, 0);
      const pattern = "h:mm " + token;
      const text = format(date, pattern, options);
      expect(parse(text, pattern, reference, options)).toEqual(date);
    }
  });

  it.each([
    ["2 претп", "h a", 2],
    ["2 ПОПЛ", "h a", 14],
    ["12 пладне", "h b", 12],
    ["7 утро", "h B", 7],
    ["8 вечер", "h B", 20],
    ["2 ноќ", "h B", 2],
  ] as const)("reads the shorter form %s", (input, pattern, hour) => {
    expect(parse(input, pattern, reference, options)).toEqual(
      new Date(2025, 0, 2, hour),
    );
  });
});
