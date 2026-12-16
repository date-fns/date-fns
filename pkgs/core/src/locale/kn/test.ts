import { describe, expect, it } from "vitest";
import { kn } from "./index.ts";

describe("kn locale", () => {
  for (const width of ["narrow", "abbreviated", "wide"] as const) {
    it(`matches both formatted eras at ${width} width`, () => {
      for (const value of [0, 1] as const) {
        const label = kn.localize.era(value, { width });
        expect(kn.match.era(`${label} 44`, { width })).toEqual({
          value,
          rest: " 44",
        });
      }
    });
  }
});
