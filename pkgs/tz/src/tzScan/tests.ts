import { describe, expect, it } from "vitest";
import { tzScan } from "./index.ts";

describe("tzScan", () => {
  it("finds both changes within a month from an off-hour start", () => {
    const changes = tzScan("America/Boa_Vista", {
      start: new Date("2000-10-01T00:37:12.345Z"),
      end: new Date("2000-10-20T00:00Z"),
    });
    expect(changes).toEqual([
      { date: new Date("2000-10-08T04:00Z"), change: 60, offset: -180 },
      { date: new Date("2000-10-15T03:00Z"), change: -60, offset: -240 },
    ]);
  });

  it("does not include a change later in the month", () => {
    const changes = tzScan("America/New_York", {
      start: new Date("2024-03-01T00:00:00Z"),
      end: new Date("2024-03-02T00:00:00Z"),
    });
    expect(changes).toEqual([]);
  });

  it("excludes changes at the start and includes changes at the end", () => {
    const date = new Date("2024-03-10T07:00:00Z");
    const start = new Date("2024-03-10T05:29:59.999Z");
    const zone = "America/New_York";
    const expected = [{ date, change: 60, offset: -240 }];
    expect(tzScan(zone, { start, end: new Date(+date - 1) })).toEqual([]);
    expect(tzScan(zone, { start, end: date })).toEqual(expected);
    expect(tzScan(zone, { start, end: new Date(+date + 1) })).toEqual(expected);
    expect(tzScan(zone, { start: date, end: new Date(+date + 1) })).toEqual([]);
  });

  it("finds the exact time of a half-hour DST change", () => {
    const changes = tzScan("Australia/Lord_Howe", {
      start: new Date("2024-10-05T00:00Z"),
      end: new Date("2024-10-06T00:00Z"),
    });
    expect(changes).toEqual([
      { date: new Date("2024-10-05T15:30Z"), change: 30, offset: 660 },
    ]);
  });

  it("finds a historical change between whole minutes", () => {
    const changes = tzScan("Europe/Paris", {
      start: new Date("1911-03-10T23:50:30Z"),
      end: new Date("1911-03-10T23:51:00Z"),
    });
    expect(changes).toEqual([
      { date: new Date("1911-03-10T23:50:39Z"), change: -9.35, offset: 0 },
    ]);
  });

  it("searches for DST changes in the given period", () => {
    const changes = tzScan("America/New_York", {
      start: new Date("2020-01-01T00:00:00Z"),
      end: new Date("2021-12-31T00:00:00Z"),
    });

    expect(changes).toEqual([
      {
        date: new Date("2020-03-08T07:00:00.000Z"),
        change: 1 * 60,
        offset: -4 * 60,
      },
      {
        date: new Date("2020-11-01T06:00:00.000Z"),
        change: -1 * 60,
        offset: -5 * 60,
      },
      {
        date: new Date("2021-03-14T07:00:00.000Z"),
        change: 1 * 60,
        offset: -4 * 60,
      },
      {
        date: new Date("2021-11-07T06:00:00.000Z"),
        change: -1 * 60,
        offset: -5 * 60,
      },
    ]);
  });

  it("searches for permanent DST changes in the given period", () => {
    const changes = tzScan("Turkey", {
      start: new Date("2015-01-01T00:00:00Z"),
      end: new Date("2018-12-31T00:00:00Z"),
    });

    expect(changes).toEqual([
      {
        date: new Date("2015-03-29T01:00:00.000Z"),
        change: 1 * 60,
        offset: 3 * 60,
      },
      {
        date: new Date("2015-11-08T01:00:00.000Z"),
        change: -1 * 60,
        offset: 2 * 60,
      },
      {
        date: new Date("2016-03-27T01:00:00.000Z"),
        change: 1 * 60,
        offset: 3 * 60,
      },
    ]);
  });

  it("searches for timezone changes", () => {
    const changes = tzScan("Asia/Pyongyang", {
      start: new Date("2010-01-01T00:00:00Z"),
      end: new Date("2019-12-31T00:00:00Z"),
    });

    expect(changes).toEqual([
      {
        date: new Date("2015-08-14T15:00:00.000Z"),
        change: -0.5 * 60,
        offset: 8.5 * 60,
      },
      {
        date: new Date("2018-05-04T15:00:00.000Z"),
        change: 0.5 * 60,
        offset: 9 * 60,
      },
    ]);
  });

  it("searches for huge timezone changes", () => {
    const changes = tzScan("Pacific/Apia", {
      start: new Date("2010-01-01T00:00:00Z"),
      end: new Date("2012-12-31T00:00:00Z"),
    });

    expect(changes).toEqual([
      {
        date: new Date("2010-09-26T11:00:00.000Z"),
        change: 1 * 60,
        offset: -10 * 60,
      },
      {
        date: new Date("2011-04-02T14:00:00.000Z"),
        change: -1 * 60,
        offset: -11 * 60,
      },
      {
        date: new Date("2011-09-24T14:00:00.000Z"),
        change: 1 * 60,
        offset: -10 * 60,
      },
      {
        date: new Date("2011-12-30T10:00:00.000Z"),
        change: 24 * 60,
        offset: 14 * 60,
      },
      {
        date: new Date("2012-03-31T14:00:00.000Z"),
        change: -1 * 60,
        offset: 13 * 60,
      },
      {
        date: new Date("2012-09-29T14:00:00.000Z"),
        change: 1 * 60,
        offset: 14 * 60,
      },
    ]);
  });
});
