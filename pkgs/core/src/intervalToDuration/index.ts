import { normalizeInterval } from "../_lib/normalizeInterval/index.ts";
import { add } from "../add/index.ts";
import { differenceInDays } from "../differenceInDays/index.ts";
import { differenceInHours } from "../differenceInHours/index.ts";
import { differenceInMinutes } from "../differenceInMinutes/index.ts";
import { differenceInMonths } from "../differenceInMonths/index.ts";
import { differenceInSeconds } from "../differenceInSeconds/index.ts";
import { differenceInYears } from "../differenceInYears/index.ts";
import type { ContextOptions, Duration, Interval } from "../types.ts";

/**
 * The {@link intervalToDuration} function options.
 */
export interface IntervalToDurationOptions extends ContextOptions<Date> {}

/**
 * @name intervalToDuration
 * @category Common Helpers
 * @summary Convert interval to duration
 *
 * @description
 * Convert an interval object to a duration object.
 *
 * @param interval - The interval to convert to duration
 * @param options - The context options
 *
 * @returns The duration object
 *
 * @example
 * // Get the duration between January 15, 1929 and April 4, 1968.
 * intervalToDuration({
 *   start: new Date(1929, 0, 15, 12, 0, 0),
 *   end: new Date(1968, 3, 4, 19, 5, 0)
 * });
 * //=> { years: 39, months: 2, days: 20, hours: 7, minutes: 5, seconds: 0 }
 */
export function intervalToDuration(
  interval: Interval,
  options?: IntervalToDurationOptions | undefined,
): Duration {
  const { start, end } = normalizeInterval(options?.in, interval);
  const duration: Duration = {};

  // Adding years or months can land on the last day of a shorter month
  // and pass the end of the interval in either direction.
  const direction = start < end ? 1 : -1;
  const isPastEnd = (date: Date) => (direction > 0 ? date > end : date < end);

  let years = differenceInYears(end, start);
  let remainingMonths = add(start, { years });
  if (isPastEnd(remainingMonths)) {
    years -= direction;
    remainingMonths = add(start, { years });
  }
  if (years) duration.years = years;

  let months = differenceInMonths(end, remainingMonths);
  let remainingDays = add(remainingMonths, { months });
  if (isPastEnd(remainingDays)) {
    months -= direction;
    remainingDays = add(remainingMonths, { months });
  }
  if (months) duration.months = months;

  const days = differenceInDays(end, remainingDays);
  if (days) duration.days = days;

  const remainingHours = add(remainingDays, { days: duration.days });
  const hours = differenceInHours(end, remainingHours);
  if (hours) duration.hours = hours;

  const remainingMinutes = add(remainingHours, { hours: duration.hours });
  const minutes = differenceInMinutes(end, remainingMinutes);
  if (minutes) duration.minutes = minutes;

  const remainingSeconds = add(remainingMinutes, { minutes: duration.minutes });
  const seconds = differenceInSeconds(end, remainingSeconds);
  if (seconds) duration.seconds = seconds;

  return duration;
}
