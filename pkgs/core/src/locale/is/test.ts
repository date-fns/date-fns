import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { is } from "./index.ts";

describe("is locale", () => {
  it.each(["G", "GGGG", "GGGGG"])("round-trips both eras with %s", (token) => {
    const pattern = `y ${token}`;
    for (const year of [-43, 2024]) {
      const date = new Date(year, 0, 1);
      const text = format(date, pattern, { locale: is });
      expect(
        parse(text, pattern, new Date(2000, 0, 1), { locale: is }),
      ).toEqual(date);
    }
  });
});
