import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { gu } from "./index.ts";

describe("gu locale", () => {
  it.each(["B", "BB", "BBB", "BBBB", "BBBBB"])(
    "round-trips flexible day periods with %s",
    (token) => {
      const pattern = `${token} h:mm`;
      for (const hour of [1, 7, 14, 19]) {
        const date = new Date(2025, 0, 1, hour, 35);
        const text = format(date, pattern, { locale: gu });
        expect(
          parse(text, pattern, new Date(2025, 0, 1), { locale: gu }),
        ).toEqual(date);
      }
    },
  );
});
