import { expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { bg } from "./index.ts";

it.each(["Qo", "qo"])("parses Bulgarian ordinal quarters with %s", (token) => {
  for (const month of [0, 3, 6, 9]) {
    const date = new Date(2024, month, 1);
    const label = format(date, token, { locale: bg });
    const result = parse(label, token, new Date(2024, 0, 1), { locale: bg });
    expect(result).toEqual(date);
  }
});
