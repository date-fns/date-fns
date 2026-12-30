import { describe, expect, it } from "vitest";
import { match } from "./_lib/match/index.ts";

describe("nl locale", () => {
  it("matches abbreviated months only with a literal period", () => {
    const valid = [
      "jan.",
      "feb.",
      "mrt.",
      "apr.",
      "mei",
      "jun.",
      "jul.",
      "aug.",
      "sep.",
      "okt.",
      "nov.",
      "dec.",
    ];
    valid.forEach((value, index) => {
      expect(match.month(value, { width: "abbreviated" })).toEqual({
        value: index,
        rest: "",
      });
    });

    expect(match.month("oktz", { width: "abbreviated" })).toBeNull();
    expect(match.month("okt#", { width: "abbreviated" })).toBeNull();
    expect(match.month("janX", { width: "abbreviated" })).toBeNull();
    expect(match.month("dec ", { width: "abbreviated" })).toBeNull();
  });
});
