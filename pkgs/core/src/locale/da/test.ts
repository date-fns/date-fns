import { describe, expect, it } from "vitest";
import { match } from "./_lib/match/index.ts";

describe("da locale", () => {
  it("matches abbreviated months only with a literal period", () => {
    const valid = [
      "jan.",
      "feb.",
      "mar.",
      "apr.",
      "maj",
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
    expect(match.month("jan ", { width: "abbreviated" })).toBeNull();
    expect(match.month("dec#", { width: "abbreviated" })).toBeNull();
  });

  it("matches abbreviated quarters and wide eras only with literal periods", () => {
    expect(match.quarter("1. kvt.", { width: "abbreviated" })).toEqual({
      value: 1,
      rest: "",
    });
    expect(match.quarter("1X kvt.", { width: "abbreviated" })).toBeNull();

    expect(match.era("e.Kr.", { width: "wide" })).toEqual({
      value: 1,
      rest: "",
    });
    expect(match.era("eXKrZ", { width: "wide" })).toBeNull();
  });
});
