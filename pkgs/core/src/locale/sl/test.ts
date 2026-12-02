import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { sl } from "./index.ts";

describe("sl locale parsing", () => {
  const reference = new Date(2024, 0, 1);
  it("parses formatted h BBBB for value 4", () => {
    const date = new Date(2024, 0, 1, 4);
    const formatted = format(date, "h BBBB", { locale: sl });
    const parsed = parse(formatted, "h BBBB", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 8", () => {
    const date = new Date(2024, 0, 1, 8);
    const formatted = format(date, "h BBBB", { locale: sl });
    const parsed = parse(formatted, "h BBBB", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 12", () => {
    const date = new Date(2024, 0, 1, 12);
    const formatted = format(date, "h BBBB", { locale: sl });
    const parsed = parse(formatted, "h BBBB", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 13", () => {
    const date = new Date(2024, 0, 1, 13);
    const formatted = format(date, "h BBBB", { locale: sl });
    const parsed = parse(formatted, "h BBBB", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 16", () => {
    const date = new Date(2024, 0, 1, 16);
    const formatted = format(date, "h BBBB", { locale: sl });
    const parsed = parse(formatted, "h BBBB", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 18", () => {
    const date = new Date(2024, 0, 1, 18);
    const formatted = format(date, "h BBBB", { locale: sl });
    const parsed = parse(formatted, "h BBBB", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 21", () => {
    const date = new Date(2024, 0, 1, 21);
    const formatted = format(date, "h BBBB", { locale: sl });
    const parsed = parse(formatted, "h BBBB", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 4", () => {
    const date = new Date(2024, 0, 1, 4);
    const formatted = format(date, "h aaa", { locale: sl });
    const parsed = parse(formatted, "h aaa", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h aaa", { locale: sl });
    const parsed = parse(formatted, "h aaa", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbb for value 0", () => {
    const date = new Date(2024, 0, 1, 0);
    const formatted = format(date, "h bbbb", { locale: sl });
    const parsed = parse(formatted, "h bbbb", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbb for value 12", () => {
    const date = new Date(2024, 0, 1, 12);
    const formatted = format(date, "h bbbb", { locale: sl });
    const parsed = parse(formatted, "h bbbb", reference, { locale: sl });
    expect(parsed.getHours()).toBe(date.getHours());
  });
});
