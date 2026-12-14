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
 * The function scans the time zone for changes in the given interval.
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

  const probeOrigin = new Date(start);
  probeOrigin.setUTCSeconds(0, 0);
  let day = +probeOrigin;
  let offset = tzOffset(timeZone, new Date(start));

  while (day < end) {
    const next = Math.min(day + 86_400_000, end);
    const nextOffset = tzOffset(timeZone, new Date(next));
    if (nextOffset !== offset) {
      let hour = day;
      while (hour < next) {
        hour = Math.min(hour + 3_600_000, next);
        const date = new Date(hour);
        const hourOffset =
          hour === next ? nextOffset : tzOffset(timeZone, date);
        if (hourOffset !== offset) {
          changes.push({
            date,
            change: hourOffset - offset,
            offset: hourOffset,
          });
        }
        offset = hourOffset;
      }
    }
    day = next;
    offset = nextOffset;
  }
  return changes;
}
