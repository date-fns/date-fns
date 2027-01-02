import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { tr } from "../../index.ts";

describe("Turkish day periods", () => {
  it.each([
    ["Ö. Ö.", "am", 3],
    ["Ö. S.", "pm", 15],
    ["ö s", "pm", 15],
    ["Ö.\u00a0S.", "pm", 15],
    ["ÖS", "pm", 15],
  ] as const)("recognizes %s before a time", (marker, period, hour) => {
    const input = `${marker} 3:15`;
    expect(tr.match.dayPeriod(input)).toEqual({ value: period, rest: " 3:15" });
    expect(
      parse(input, "aaaa h:mm", new Date(2024, 0, 1), { locale: tr }),
    ).toEqual(new Date(2024, 0, 1, hour, 15));
  });
});
