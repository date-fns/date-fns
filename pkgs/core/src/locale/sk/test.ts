import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { sk } from "./index.ts";

describe("sk locale", () => {
  it.each([
    ["stvrtok", "EEEE", 4],
    ["štvrtok", "EEEE", 4],
    ["streda", "EEEE", 3],
    ["st", "EEE", 3],
    ["št", "EEE", 4],
  ] as const)("parses %s with %s", (text, pattern, weekday) => {
    const result = parse(text, pattern, new Date(2025, 0, 6), { locale: sk });
    expect(result.getDay()).toBe(weekday);
  });
});
