import { describe, expect, it } from "vitest";
import { match } from "./_lib/match/index.ts";

describe("ca locale", () => {
  it("matches abbreviated months and eras only with literal periods", () => {
    const valid = [
      "gen.",
      "febr.",
      "març",
      "abr.",
      "maig",
      "juny",
      "jul.",
      "ag.",
      "set.",
      "oct.",
      "nov.",
      "des.",
    ];
    valid.forEach((value, index) => {
      expect(match.month(value, { width: "abbreviated" })).toEqual({
        value: index,
        rest: "",
      });
    });

    expect(match.month("octz", { width: "abbreviated" })).toBeNull();
    expect(match.month("gen ", { width: "abbreviated" })).toBeNull();
    expect(match.month("des#", { width: "abbreviated" })).toBeNull();

    expect(match.era("a. de C.", { width: "abbreviated" })).toEqual({
      value: 0,
      rest: "",
    });
    expect(match.era("aX de CZ", { width: "abbreviated" })).toBeNull();
  });

  it("matches wide Saturday (dissabte) correctly", () => {
    expect(match.day("dissabte", { width: "wide" })).toEqual({
      value: 6,
      rest: "",
    });
  });
});
