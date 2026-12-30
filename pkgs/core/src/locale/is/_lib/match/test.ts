import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { is } from "../../index.ts";

describe("Icelandic noon", () => {
  it.each([
    ["á hádegi", "b", 12],
    ["á hádegi", "bbbb", 12],
    ["á hádegi", "bbbbb", 12],
    ["á miðnætti", "bbbb", 0],
    ["fyrir hádegi", "bbbb", 0],
    ["eftir hádegi", "bbbb", 12],
  ])("parses %s with %s before the time", (label, token, hour) => {
    const result = parse(
      label + " 12:00",
      token + " h:mm",
      new Date(2024, 0, 1),
      {
        locale: is,
      },
    );
    expect(result.getHours()).toBe(hour);
  });
});
