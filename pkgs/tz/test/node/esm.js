import assert from "node:assert/strict";
import { TZDate, TZDateMini, tzOffset } from "../../dist/index.js";

// Change TZ in this standalone Node process. Vitest workers have isolated
// environment variables and cannot change the process time zone.
process.env.TZ = "America/Los_Angeles";
const local = new TZDate(2024, 0, 1);
const explicit = new TZDate(+local, "America/Los_Angeles");
assert.equal(local.getTimezoneOffset(), 480);

process.env.TZ = "Australia/Melbourne";
const midnight = new TZDateMini(2024, 0, 1);
assert.equal(+midnight, +new Date(2024, 0, 1));
assert.equal(midnight.getTimezoneOffset(), -660);
assert.equal(tzOffset(undefined, local), 660);
assert.equal(local.getHours(), 19);
assert.equal(local.toISOString(), "2024-01-01T19:00:00.000+11:00");
assert.equal(Date.parse(local.toISOString()), +local);
assert.equal(explicit.getHours(), 0);
local.setMinutes(30);
assert.equal(local.getHours(), 19);

// Equal offsets in January do not imply the same summer time.
process.env.TZ = "America/Phoenix";
const summer = new TZDate("2024-07-01T12:00:00Z");
assert.equal(summer.getHours(), 5);
process.env.TZ = "America/Denver";
assert.equal(summer.getHours(), 6);

// Local Saturday and UTC Sunday, with seconds in the historical offset.
process.env.TZ = "America/New_York";
const historical = new Date("1880-01-18T00:00:00Z");
assert.equal(tzOffset(undefined, historical), -(296 + 2 / 60));
assert.ok(Number.isNaN(tzOffset(undefined, new Date(NaN))));
