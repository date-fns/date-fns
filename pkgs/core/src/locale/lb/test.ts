import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { lb } from "./index.ts";

describe("lb locale parsing", () => {
  const reference = new Date(2024, 0, 1);
  it("parses formatted h aaa for value 0", () => {
    const date = new Date(2024, 0, 1, 0);
    const formatted = format(date, "h aaa", { locale: lb });
    const parsed = parse(formatted, "h aaa", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 6", () => {
    const date = new Date(2024, 0, 1, 6);
    const formatted = format(date, "h aaa", { locale: lb });
    const parsed = parse(formatted, "h aaa", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 11", () => {
    const date = new Date(2024, 0, 1, 11);
    const formatted = format(date, "h aaa", { locale: lb });
    const parsed = parse(formatted, "h aaa", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 12", () => {
    const date = new Date(2024, 0, 1, 12);
    const formatted = format(date, "h aaa", { locale: lb });
    const parsed = parse(formatted, "h aaa", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h aaa", { locale: lb });
    const parsed = parse(formatted, "h aaa", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 23", () => {
    const date = new Date(2024, 0, 1, 23);
    const formatted = format(date, "h aaa", { locale: lb });
    const parsed = parse(formatted, "h aaa", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaaaa for value 6", () => {
    const date = new Date(2024, 0, 1, 6);
    const formatted = format(date, "h aaaaa", { locale: lb });
    const parsed = parse(formatted, "h aaaaa", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaaaa for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h aaaaa", { locale: lb });
    const parsed = parse(formatted, "h aaaaa", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbb for value 0", () => {
    const date = new Date(2024, 0, 1, 0);
    const formatted = format(date, "h bbbb", { locale: lb });
    const parsed = parse(formatted, "h bbbb", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbb for value 12", () => {
    const date = new Date(2024, 0, 1, 12);
    const formatted = format(date, "h bbbb", { locale: lb });
    const parsed = parse(formatted, "h bbbb", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbb for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h bbbb", { locale: lb });
    const parsed = parse(formatted, "h bbbb", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 6", () => {
    const date = new Date(2024, 0, 1, 6);
    const formatted = format(date, "h BBBB", { locale: lb });
    const parsed = parse(formatted, "h BBBB", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h BBBB", { locale: lb });
    const parsed = parse(formatted, "h BBBB", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h BBBB for value 18", () => {
    const date = new Date(2024, 0, 1, 18);
    const formatted = format(date, "h BBBB", { locale: lb });
    const parsed = parse(formatted, "h BBBB", reference, { locale: lb });
    expect(parsed.getHours()).toBe(date.getHours());
  });
});
