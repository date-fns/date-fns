import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { km } from "./index.ts";

describe("km locale", () => {
  it.each(["b", "bbbb", "bbbbb"])(
    "parses a formatted midnight with %s",
    (token) => {
      const midnight = new Date(2026, 0, 1, 0, 35);
      const pattern = token + " h:mm";
      const label = format(midnight, pattern, { locale: km });

      expect(parse(label, pattern, midnight, { locale: km })).toEqual(midnight);
    },
  );

  it("accepts the midnight label without a leading zero-width space", () => {
    const midnight = new Date(2026, 0, 1, 0, 35);
    expect(
      parse("ពេលកណ្ដាលអធ្រាត្រ 12:35", "bbbb h:mm", midnight, {
        locale: km,
      }),
    ).toEqual(midnight);
  });
});
