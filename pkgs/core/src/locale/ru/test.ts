import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ru } from "./index.ts";

describe("ru locale", () => {
  it.each(["MMMMM", "LLLLL"])("parses December formatted with %s", (token) => {
    const date = new Date(2024, 11, 1);
    const label = format(date, token, { locale: ru });
    expect(parse(label, token, date, { locale: ru }).getMonth()).toBe(11);
  });
});
