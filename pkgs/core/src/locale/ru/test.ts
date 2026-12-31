import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { ru } from "./index.ts";

describe("ru locale", () => {
  it.each([
    ["2-й кв 2024", "QQQ yyyy"],
    ["2-й кв2024", "qqqyyyy"],
    ["2-й кв. 2024", "QQQ yyyy"],
  ])(
    "preserves the year after an abbreviated quarter in %s",
    (text, pattern) => {
      expect(
        parse(text, pattern, new Date(2000, 0, 1), { locale: ru }),
      ).toEqual(new Date(2024, 3 /* Apr */, 1));
    },
  );
});
