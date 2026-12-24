import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { pl } from "../../index.ts";

describe("pl narrow day periods", () => {
  const referenceDate = new Date(2024, 0, 1);

  it.each([
    ["a 2:30", "aaaaa h:mm", 2],
    ["p 2:30", "aaaaa h:mm", 14],
    ["p2:30", "bbbbbh:mm", 14],
    ["2:30 p", "h:mm aaaaa", 14],
  ])("parses %s with %s", (input, pattern, hour) => {
    expect(parse(input, pattern, referenceDate, { locale: pl })).toEqual(
      new Date(2024, 0, 1, hour, 30),
    );
  });

  it("matches longer labels before the PM marker", () => {
    const options = { width: "narrow" } as const;
    expect(pl.match.dayPeriod("półn.", options)?.value).toBe("midnight");
    expect(pl.match.dayPeriod("poł", options)?.value).toBe("noon");
  });
});
