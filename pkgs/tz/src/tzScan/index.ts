import { tzOffset } from "../tzOffset/index.ts";

/**
 * Time interval.
 */
export interface TZChangeInterval {
  /** Start date. */
  start: Date;
  /** End date. */
  end: Date;
}

/**
 * Time zone change record.
 */
export interface TZChange {
  /** Date time the change occurs */
  date: Date;
  /** Offset change in minutes */
  change: number;
  /** New UTC offset in minutes */
  offset: number;
}

/**
 * The function scans daily for time zone changes and locates each detected
 * change to the millisecond.
 * Changes that cancel between daily probes can go undetected.
 *
 * @param timeZone - Time zone name (IANA or UTC offset)
 * @param interval - Time interval, exclusive of start and inclusive of end
 *
 * @returns Array of time zone changes
 */
export function tzScan(
  timeZone: string,
  interval: TZChangeInterval,
): TZChange[] {
  const changes: TZChange[] = [];

  const start = +interval.start;
  const end = +interval.end;
  if (!(start < end)) return changes;

  let previousProbe = new Date(start).setUTCSeconds(0, 0);
  let offset = tzOffset(timeZone, interval.start);

  while (previousProbe < end) {
    const probe = Math.min(previousProbe + 86_400_000, end);
    const probeOffset = tzOffset(timeZone, new Date(probe));
    if (probeOffset !== offset) {
      let low = Math.max(previousProbe, start);
      let high = probe;
      while (high - low > 1) {
        const mid = low + Math.floor((high - low) / 2);
        if (tzOffset(timeZone, new Date(mid)) === offset) low = mid;
        else high = mid;
      }
      changes.push({
        date: new Date(high),
        change: probeOffset - offset,
        offset: probeOffset,
      });
    }
    previousProbe = probe;
    offset = probeOffset;
  }
  return changes;
}
