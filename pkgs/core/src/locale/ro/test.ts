import { describe, expect, it } from "vitest";
import { formatDuration } from "../../formatDuration/index.ts";
import { ro } from "./index.ts";

describe("ro locale", () => {
  it.each([
    [0, "0 minute"],
    [1, "1 minut"],
    [19, "19 minute"],
    [20, "20 de minute"],
    [99, "99 de minute"],
    [100, "100 de minute"],
    [101, "101 minute"],
    [119, "119 minute"],
    [120, "120 de minute"],
    [20.5, "20.5 minute"],
  ] as const)("formats %s minutes", (minutes, expected) => {
    expect(formatDuration({ minutes }, { locale: ro, zero: true })).toBe(
      expected,
    );
  });
});
