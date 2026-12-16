import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { beTarask } from "../be-tarask/index.ts";
import { be } from "./index.ts";

describe.each([be, beTarask])("$code abbreviations", (locale) => {
  const referenceDate = new Date(2024, 0 /* Jan */, 1);

  it.each(["пан", "пан."])("preserves the comma after %s", (day) => {
    expect(
      parse(`${day}, 12:30`, "EEE, HH:mm", referenceDate, { locale }),
    ).toEqual(new Date(2024, 0 /* Jan */, 1, 12, 30));
  });

  it.each(["2-і кв", "2-і кв."])("preserves the space after %s", (quarter) => {
    expect(
      parse(`${quarter} 2025`, "QQQ yyyy", referenceDate, { locale }),
    ).toEqual(new Date(2025, 3 /* Apr */, 1));
  });
});
