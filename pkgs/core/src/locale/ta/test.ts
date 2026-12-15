import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ta } from "./index.ts";

describe("ta locale", () => {
  it.each([
    ["BBBBB", 2, 0],
    ["BBBBB", 11, 4],
    ["BBBBB", 14, 12],
    ["BBBBB", 19, 17],
    ["bbbbb", 0, 0],
    ["bbbbb", 12, 12],
  ] as const)("parses %s formatted at hour %i", (token, hour, expected) => {
    const date = new Date(2024, 0, 1, hour);
    const label = format(date, token, { locale: ta });
    expect(parse(label, token, date, { locale: ta }).getHours()).toBe(expected);
  });
});
