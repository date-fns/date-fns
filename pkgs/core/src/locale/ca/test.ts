import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ca } from "./index.ts";

describe("ca locale", () => {
  it.each(["b", "bb", "bbb", "bbbb", "bbbbb"])(
    "round-trips midnight and noon with %s",
    (token) => {
      const pattern = "h:mm " + token;
      const options = { locale: ca };
      const midnight = new Date(2024, 0, 1);
      const noon = new Date(2024, 0, 1, 12);

      expect(format(midnight, pattern, options)).toBe("12:00 de la mitjanit");
      expect(format(noon, pattern, options)).toBe("12:00 del migdia");
      expect(
        parse(format(midnight, pattern, options), pattern, noon, options),
      ).toEqual(midnight);
      expect(
        parse(format(noon, pattern, options), pattern, midnight, options),
      ).toEqual(noon);
    },
  );
});
