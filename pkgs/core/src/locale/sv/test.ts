import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { sv } from "./index.ts";

describe("sv locale", () => {
  it.each([
    ["B h:mm", 10, "på morg. 10:15"],
    ["B h:mm", 14, "på efterm. 2:15"],
    ["BBBBB h:mm", 10, "på morg. 10:15"],
    ["BBBBB h:mm", 14, "på efterm. 2:15"],
    ["BBBB h:mm", 10, "på morgonen 10:15"],
    ["BBBB h:mm", 14, "på eftermiddagen 2:15"],
  ])(
    "parses a formatted day period with %s at hour %i",
    (pattern, hour, text) => {
      const date = new Date(2026, 1, 2, hour, 15);
      const options = { locale: sv };

      expect(format(date, pattern, options)).toBe(text);
      expect(parse(text, pattern, date, options)).toEqual(date);
    },
  );
});
