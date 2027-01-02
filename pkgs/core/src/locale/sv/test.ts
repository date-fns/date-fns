import { describe, expect, it } from "vitest";
import { formatDuration } from "../../formatDuration/index.ts";
import { sv } from "./index.ts";

describe("sv locale", () => {
  it.each([
    [-2, "-2 sekunder"],
    [0, "noll sekunder"],
    [1, "en sekund"],
    [1.5, "1.5 sekunder"],
    [12, "tolv sekunder"],
    [13, "13 sekunder"],
  ] as const)("formats a duration of %s seconds", (seconds, expected) => {
    expect(formatDuration({ seconds }, { locale: sv, zero: true })).toBe(
      expected,
    );
  });
});
