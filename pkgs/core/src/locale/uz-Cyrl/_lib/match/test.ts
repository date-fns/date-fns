import { describe, expect, it } from "vitest";
import { match } from "./index.ts";

describe("uz-Cyrl match.dayPeriod", () => {
  it("recognizes noon before the time", () => {
    expect(match.dayPeriod("пешин 12:17")).toEqual({
      value: "noon",
      rest: " 12:17",
    });
  });

  it("recognizes the full afternoon label", () => {
    expect(match.dayPeriod("пешиндан кейин 2:17")).toEqual({
      value: "afternoon",
      rest: " 2:17",
    });
  });
});
