import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { ta } from "../../index.ts";

describe("Tamil era names", () => {
  it.each([-43, 2024])("parses the wide era for year %i", (year) => {
    const date = new Date(year, 0, 1);
    const label = format(date, "GGGG", { locale: ta });
    expect(parse(label, "GGGG", date, { locale: ta }).getFullYear()).toBe(
      year < 1 ? 0 : 1,
    );
    const text = format(date, "y GGGG", { locale: ta });
    expect(parse(text, "y GGGG", date, { locale: ta })).toEqual(date);
  });
});
