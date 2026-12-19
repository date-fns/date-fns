import { describe, expect, it } from "vitest";
import type { Month } from "../../../../types.ts";
import { localize } from "../localize/index.ts";
import { match } from "./index.ts";

describe("hi month matching", () => {
  it("consumes each narrow month name and leaves the following text", () => {
    for (let month = 0; month < 12; month++) {
      const label = localize.month(month as Month, { width: "narrow" });
      expect(match.month(label + " 2026", { width: "narrow" })).toEqual({
        value: month,
        rest: " 2026",
      });
    }
  });
});
