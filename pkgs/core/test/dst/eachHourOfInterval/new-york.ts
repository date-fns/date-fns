import assert from "assert";
import { eachHourOfInterval } from "../../../src/eachHourOfInterval/index.ts";

if (process.env.TZ !== "America/New_York")
  throw new Error("The test must be run with TZ=America/New_York");

// Both endpoints are in the second 01:00 hour, after the clocks went back.
const start = new Date("2020-11-01T01:10:12.345-05:00");
const end = new Date("2020-11-01T01:50:00-05:00");
const expected = [new Date("2020-11-01T01:00:00-05:00")];

assert.deepStrictEqual(eachHourOfInterval({ start, end }), expected);
assert.deepStrictEqual(
  eachHourOfInterval({ start: end, end: start }),
  expected,
);
