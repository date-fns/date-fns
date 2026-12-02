import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ug } from "./index.ts";

describe("ug locale parsing", () => {
  const reference = new Date(2024, 0, 1);
  it("parses formatted EEE for value 0", () => {
    const date = new Date(2024, 0, 1);
    const formatted = format(date, "EEE", { locale: ug });
    const parsed = parse(formatted, "EEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEE for value 1", () => {
    const date = new Date(2024, 0, 2);
    const formatted = format(date, "EEE", { locale: ug });
    const parsed = parse(formatted, "EEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEE for value 2", () => {
    const date = new Date(2024, 0, 3);
    const formatted = format(date, "EEE", { locale: ug });
    const parsed = parse(formatted, "EEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEE for value 3", () => {
    const date = new Date(2024, 0, 4);
    const formatted = format(date, "EEE", { locale: ug });
    const parsed = parse(formatted, "EEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEE for value 4", () => {
    const date = new Date(2024, 0, 5);
    const formatted = format(date, "EEE", { locale: ug });
    const parsed = parse(formatted, "EEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEE for value 5", () => {
    const date = new Date(2024, 0, 6);
    const formatted = format(date, "EEE", { locale: ug });
    const parsed = parse(formatted, "EEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEE for value 6", () => {
    const date = new Date(2024, 0, 7);
    const formatted = format(date, "EEE", { locale: ug });
    const parsed = parse(formatted, "EEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEEEE for value 0", () => {
    const date = new Date(2024, 0, 1);
    const formatted = format(date, "EEEEEE", { locale: ug });
    const parsed = parse(formatted, "EEEEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEEEE for value 1", () => {
    const date = new Date(2024, 0, 2);
    const formatted = format(date, "EEEEEE", { locale: ug });
    const parsed = parse(formatted, "EEEEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEEEE for value 2", () => {
    const date = new Date(2024, 0, 3);
    const formatted = format(date, "EEEEEE", { locale: ug });
    const parsed = parse(formatted, "EEEEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEEEE for value 3", () => {
    const date = new Date(2024, 0, 4);
    const formatted = format(date, "EEEEEE", { locale: ug });
    const parsed = parse(formatted, "EEEEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEEEE for value 4", () => {
    const date = new Date(2024, 0, 5);
    const formatted = format(date, "EEEEEE", { locale: ug });
    const parsed = parse(formatted, "EEEEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEEEE for value 5", () => {
    const date = new Date(2024, 0, 6);
    const formatted = format(date, "EEEEEE", { locale: ug });
    const parsed = parse(formatted, "EEEEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEEEE for value 6", () => {
    const date = new Date(2024, 0, 7);
    const formatted = format(date, "EEEEEE", { locale: ug });
    const parsed = parse(formatted, "EEEEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEE for value 0", () => {
    const date = new Date(2024, 0, 1);
    const formatted = format(date, "EEEE", { locale: ug });
    const parsed = parse(formatted, "EEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEE for value 1", () => {
    const date = new Date(2024, 0, 2);
    const formatted = format(date, "EEEE", { locale: ug });
    const parsed = parse(formatted, "EEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEE for value 2", () => {
    const date = new Date(2024, 0, 3);
    const formatted = format(date, "EEEE", { locale: ug });
    const parsed = parse(formatted, "EEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEE for value 3", () => {
    const date = new Date(2024, 0, 4);
    const formatted = format(date, "EEEE", { locale: ug });
    const parsed = parse(formatted, "EEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEE for value 4", () => {
    const date = new Date(2024, 0, 5);
    const formatted = format(date, "EEEE", { locale: ug });
    const parsed = parse(formatted, "EEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEE for value 5", () => {
    const date = new Date(2024, 0, 6);
    const formatted = format(date, "EEEE", { locale: ug });
    const parsed = parse(formatted, "EEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("parses formatted EEEE for value 6", () => {
    const date = new Date(2024, 0, 7);
    const formatted = format(date, "EEEE", { locale: ug });
    const parsed = parse(formatted, "EEEE", reference, { locale: ug });
    expect(parsed.getDay()).toBe(date.getDay());
  });
  it("continues to accept existing two-letter weekday aliases", () => {
    expect(ug.match.day("دۈ", { width: "abbreviated" })).toEqual({
      value: 1,
      rest: "",
    });
  });
});
