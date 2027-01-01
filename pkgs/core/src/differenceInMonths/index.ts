import { normalizeDates } from "../_lib/normalizeDates/index.ts";
import { compareAsc } from "../compareAsc/index.ts";
import { differenceInCalendarMonths } from "../differenceInCalendarMonths/index.ts";
import { isLastDayOfMonth } from "../isLastDayOfMonth/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link differenceInMonths} function options.
 */
export interface DifferenceInMonthsOptions extends ContextOptions<Date> {}

/**
 * @name differenceInMonths
 * @category Month Helpers
 * @summary Get the number of full months between the given dates.
 *
 * **You don't need date-fns\***:
 *
 * Temporal has no built-in alternative that matches date-fns full-month and end-of-month semantics, so you still need date-fns for this.
 *
 * \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
 *
 * @param laterDate - The later date
 * @param earlierDate - The earlier date
 * @param options - An object with options
 *
 * @returns The number of full months
 *
 * @example
 * // How many full months are between 31 January 2014 and 1 September 2014?
 * const result = differenceInMonths(new Date(2014, 8, 1), new Date(2014, 0, 31))
 * //=> 7
 */
export function differenceInMonths(
  laterDate: DateArg<Date> & {},
  earlierDate: DateArg<Date> & {},
  options?: DifferenceInMonthsOptions | undefined,
): number {
  const [laterDate_, workingLaterDate, earlierDate_] = normalizeDates(
    options?.in,
    laterDate,
    laterDate,
    earlierDate,
  );

  const sign = compareAsc(workingLaterDate, earlierDate_);
  const difference = Math.abs(
    differenceInCalendarMonths(workingLaterDate, earlierDate_),
  );

  if (difference < 1) return 0;

  if (workingLaterDate.getMonth() === 1 && workingLaterDate.getDate() > 27)
    workingLaterDate.setDate(30);

  workingLaterDate.setMonth(workingLaterDate.getMonth() - sign * difference);

  const instantComparison = compareAsc(workingLaterDate, earlierDate_);
  let isLastMonthNotFull = instantComparison === -sign;

  // The shift above preserves the wall-clock time, but it can land in the
  // repeated hour when DST ends. Resolving that wall-clock time to an
  // instant may pick the second occurrence, which can flip the instant
  // comparison even though the wall-clock time is before the earlier date.
  // The full-month check is a calendar comparison, so fall back to the
  // wall-clock fields when they disagree with the instants.
  const wallClockComparison = compareWallClock(workingLaterDate, earlierDate_);
  if (
    !isNaN(wallClockComparison) &&
    wallClockComparison !== instantComparison
  ) {
    isLastMonthNotFull = wallClockComparison === -sign;
  }

  if (
    isLastDayOfMonth(laterDate_) &&
    difference === 1 &&
    compareAsc(laterDate_, earlierDate_) === 1
  ) {
    isLastMonthNotFull = false;
  }

  const result = sign * (difference - +isLastMonthNotFull);
  return result === 0 ? 0 : result;
}

function compareWallClock(dateLeft: Date, dateRight: Date): number {
  const left = [
    dateLeft.getFullYear(),
    dateLeft.getMonth(),
    dateLeft.getDate(),
    dateLeft.getHours(),
    dateLeft.getMinutes(),
    dateLeft.getSeconds(),
    dateLeft.getMilliseconds(),
  ];
  const right = [
    dateRight.getFullYear(),
    dateRight.getMonth(),
    dateRight.getDate(),
    dateRight.getHours(),
    dateRight.getMinutes(),
    dateRight.getSeconds(),
    dateRight.getMilliseconds(),
  ];

  for (let i = 0; i < left.length; i++) {
    const diff = left[i] - right[i];
    if (isNaN(diff)) return NaN;
    if (diff < 0) return -1;
    if (diff > 0) return 1;
  }
  return 0;
}
