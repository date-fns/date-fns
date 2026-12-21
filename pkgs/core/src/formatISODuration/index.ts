import type { Duration } from "../types.ts";

/**
 * @name formatISODuration
 * @category Common Helpers
 * @summary Format a duration object according as ISO 8601 duration string
 *
 * @description
 * Format a duration object according to the ISO 8601 duration standard (https://www.digi.com/resources/documentation/digidocs//90001488-13/reference/r_iso_8601_duration_format.htm)
 * Missing or null units default to zero.
 *
 * @param duration - The duration to format
 *
 * @returns The ISO 8601 duration string
 *
 * @throws RangeError if a formatted unit is neither nullish nor a finite number
 *
 * @example
 * // Format the given duration as ISO 8601 string
 * const result = formatISODuration({
 *   years: 39,
 *   months: 2,
 *   days: 20,
 *   hours: 7,
 *   minutes: 5,
 *   seconds: 0
 * })
 * //=> 'P39Y2M20DT0H0M0S'
 */
export function formatISODuration(duration: Duration): string {
  const years = getUnit(duration.years);
  const months = getUnit(duration.months);
  const days = getUnit(duration.days);
  const hours = getUnit(duration.hours);
  const minutes = getUnit(duration.minutes);
  const seconds = getUnit(duration.seconds);

  return `P${years}Y${months}M${days}DT${hours}H${minutes}M${seconds}S`;
}

function getUnit(value: number | undefined): number {
  if (value == null) return 0;
  if (!Number.isFinite(value)) throw new RangeError("Invalid duration");
  return value;
}
