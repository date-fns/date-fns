import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { eu } from "./index.ts";

describe("eu locale", () => {
  it("round-trips full dates without repeating the year", () => {
    const date = new Date(2025, 0, 1);
    const formatted = format(date, "PPPP", { locale: eu });

    expect(formatted).toBe("asteazkena, 2025ko urtarrilaren 1a");
    expect(parse(formatted, "PPPP", new Date(0), { locale: eu })).toEqual(date);
  });
});
