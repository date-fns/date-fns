import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ht } from "./index.ts";

describe("ht locale", () => {
  it.each(["G y", "GGGG y", "GGGGG y"])(
    "parses both eras formatted with %s",
    (pattern) => {
      const reference = new Date(2000, 0, 1);
      for (const year of [-43, 2024]) {
        const date = new Date(year, 0, 1);
        const text = format(date, pattern, { locale: ht });
        expect(parse(text, pattern, reference, { locale: ht })).toEqual(date);
      }
    },
  );
});
