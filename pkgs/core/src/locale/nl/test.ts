import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { nlBE } from "../nl-BE/index.ts";
import { nl } from "./index.ts";

describe.each([nl, nlBE])("$code locale", (locale) => {
  const referenceDate = new Date(2000, 0, 1);

  it.each(["mrt", "mrt."])("parses the month abbreviation %s", (month) => {
    expect(
      parse(`1 ${month} 2026`, "d MMM yyyy", referenceDate, { locale }),
    ).toEqual(new Date(2026, 2 /* Mar */, 1));
  });

  it("rejects an arbitrary character in place of the period", () => {
    const result = parse("1 janX 2026", "d MMM yyyy", referenceDate, {
      locale,
    });
    expect(result.getTime()).toBeNaN();
  });
});
