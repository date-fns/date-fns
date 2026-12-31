import assert from "assert";
import { eachHourOfInterval } from "../../../src/eachHourOfInterval/index.ts";

if (process.env.TZ !== "Australia/Lord_Howe")
  throw new Error("The test must be run with TZ=Australia/Lord_Howe");

// The clock jumped from 02:00 to 02:30, so 02:00 never occurred.
assert.deepStrictEqual(
  eachHourOfInterval({
    start: new Date("2021-10-03T02:45:00+11:00"),
    end: new Date("2021-10-03T02:55:00+11:00"),
  }),
  [new Date("2021-10-03T02:30:00+11:00")],
);

// The clock went back from 02:00 to 01:30, so 01:00 occurred only once.
assert.deepStrictEqual(
  eachHourOfInterval({
    start: new Date("2021-04-04T01:45:00+10:30"),
    end: new Date("2021-04-04T01:55:00+10:30"),
  }),
  [new Date("2021-04-04T01:00:00+11:00")],
);
