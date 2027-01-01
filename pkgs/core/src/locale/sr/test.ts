import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { sr } from "./index.ts";

describe("sr locale", () => {
  it.each([
    ["Н", 0],
    ["У", 2],
    ["Ч", 4],
    // П and С each stand for two days. The first matching day wins.
    ["П", 1],
    ["С", 3],
  ] as const)("parses the narrow weekday %s", (label, day) => {
    const result = parse(label, "EEEEE", new Date(2024, 0, 1), { locale: sr });
    expect(result.getDay()).toBe(day);
  });
});
