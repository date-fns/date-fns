import { describe, expect, it } from "vitest";
import { formatDuration } from "../../formatDuration/index.ts";
import { nn } from "./index.ts";

describe("nn locale", () => {
  it.each([
    [-2, "-2 sekund"],
    [0, "null sekund"],
    [1, "eitt sekund"],
    [1.5, "1.5 sekund"],
    [12, "tolv sekund"],
    [13, "13 sekund"],
  ] as const)("formats a duration of %s seconds", (seconds, expected) => {
    expect(formatDuration({ seconds }, { locale: nn, zero: true })).toBe(
      expected,
    );
  });
});
