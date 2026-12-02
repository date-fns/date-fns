import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { th } from "./index.ts";

describe("th locale parsing", () => {
  const reference = new Date(2024, 0, 1);
  it("parses formatted QQQQ for value 0", () => {
    const date = new Date(2024, 0, 1);
    const formatted = format(date, "QQQQ", { locale: th });
    const parsed = parse(formatted, "QQQQ", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted QQQQ for value 1", () => {
    const date = new Date(2024, 3, 1);
    const formatted = format(date, "QQQQ", { locale: th });
    const parsed = parse(formatted, "QQQQ", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted QQQQ for value 2", () => {
    const date = new Date(2024, 6, 1);
    const formatted = format(date, "QQQQ", { locale: th });
    const parsed = parse(formatted, "QQQQ", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted QQQQ for value 3", () => {
    const date = new Date(2024, 9, 1);
    const formatted = format(date, "QQQQ", { locale: th });
    const parsed = parse(formatted, "QQQQ", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted qqqq for value 0", () => {
    const date = new Date(2024, 0, 1);
    const formatted = format(date, "qqqq", { locale: th });
    const parsed = parse(formatted, "qqqq", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted qqqq for value 1", () => {
    const date = new Date(2024, 3, 1);
    const formatted = format(date, "qqqq", { locale: th });
    const parsed = parse(formatted, "qqqq", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted qqqq for value 2", () => {
    const date = new Date(2024, 6, 1);
    const formatted = format(date, "qqqq", { locale: th });
    const parsed = parse(formatted, "qqqq", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted qqqq for value 3", () => {
    const date = new Date(2024, 9, 1);
    const formatted = format(date, "qqqq", { locale: th });
    const parsed = parse(formatted, "qqqq", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted QQQ for value 0", () => {
    const date = new Date(2024, 0, 1);
    const formatted = format(date, "QQQ", { locale: th });
    const parsed = parse(formatted, "QQQ", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted QQQ for value 1", () => {
    const date = new Date(2024, 3, 1);
    const formatted = format(date, "QQQ", { locale: th });
    const parsed = parse(formatted, "QQQ", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted QQQ for value 2", () => {
    const date = new Date(2024, 6, 1);
    const formatted = format(date, "QQQ", { locale: th });
    const parsed = parse(formatted, "QQQ", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("parses formatted QQQ for value 3", () => {
    const date = new Date(2024, 9, 1);
    const formatted = format(date, "QQQ", { locale: th });
    const parsed = parse(formatted, "QQQ", reference, { locale: th });
    expect(parsed.getMonth()).toBe(date.getMonth());
  });
  it("continues to accept numbered quarters", () => {
    expect(th.match.quarter("ไตรมาสที่ 3", { width: "wide" })).toEqual({
      value: 3,
      rest: "",
    });
  });
});
