import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ckb } from "./index.ts";

describe("ckb locale", () => {
  it.each(["MMM", "MMMM"])("round-trips all months with %s", (token) => {
    for (let month = 0; month < 12; month++) {
      const date = new Date(2024, month, 1);
      const text = format(date, token, { locale: ckb });
      expect(parse(text, token, new Date(2024, 0, 1), { locale: ckb })).toEqual(
        date,
      );
    }
  });
});
