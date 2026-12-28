import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ta } from "./index.ts";

describe("ta locale", () => {
  it.each(["MMMMM d yyyy", "LLLLL d yyyy"])(
    "parses narrow months followed by other tokens in %s",
    (pattern) => {
      // January's ஜ is also the first character of June's ஜூ.
      for (const month of [0, 5]) {
        const date = new Date(2024, month, 15);
        const text = format(date, pattern, { locale: ta });
        expect(parse(text, pattern, new Date(0), { locale: ta })).toEqual(date);
      }
    },
  );
});
