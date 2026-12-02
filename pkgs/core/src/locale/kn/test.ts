import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { kn } from "./index.ts";

describe("kn locale parsing", () => {
  const reference = new Date(2024, 0, 1);
  it("parses formatted h bbb for value 0", () => {
    const date = new Date(2024, 0, 1, 0);
    const formatted = format(date, "h bbb", { locale: kn });
    const parsed = parse(formatted, "h bbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbb for value 12", () => {
    const date = new Date(2024, 0, 1, 12);
    const formatted = format(date, "h bbb", { locale: kn });
    const parsed = parse(formatted, "h bbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbb for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h bbb", { locale: kn });
    const parsed = parse(formatted, "h bbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbb for value 0", () => {
    const date = new Date(2024, 0, 1, 0);
    const formatted = format(date, "h bbbb", { locale: kn });
    const parsed = parse(formatted, "h bbbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbb for value 12", () => {
    const date = new Date(2024, 0, 1, 12);
    const formatted = format(date, "h bbbb", { locale: kn });
    const parsed = parse(formatted, "h bbbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbb for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h bbbb", { locale: kn });
    const parsed = parse(formatted, "h bbbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbbb for value 0", () => {
    const date = new Date(2024, 0, 1, 0);
    const formatted = format(date, "h bbbbb", { locale: kn });
    const parsed = parse(formatted, "h bbbbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbbb for value 12", () => {
    const date = new Date(2024, 0, 1, 12);
    const formatted = format(date, "h bbbbb", { locale: kn });
    const parsed = parse(formatted, "h bbbbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h bbbbb for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h bbbbb", { locale: kn });
    const parsed = parse(formatted, "h bbbbb", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 0", () => {
    const date = new Date(2024, 0, 1, 0);
    const formatted = format(date, "h aaa", { locale: kn });
    const parsed = parse(formatted, "h aaa", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
  it("parses formatted h aaa for value 15", () => {
    const date = new Date(2024, 0, 1, 15);
    const formatted = format(date, "h aaa", { locale: kn });
    const parsed = parse(formatted, "h aaa", reference, { locale: kn });
    expect(parsed.getHours()).toBe(date.getHours());
  });
});
