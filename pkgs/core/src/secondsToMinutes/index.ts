import { secondsInMinute } from "../constants/index.ts";

/**
 * @name secondsToMinutes
 * @category Conversion Helpers
 * @summary Convert seconds to minutes.
 *
 * @description
 * Convert a number of seconds to a full number of minutes.
 *
 * @param seconds - The number of seconds to be converted
 *
 * @returns The number of seconds converted in minutes
 *
 * @example
 * // Convert 120 seconds into minutes
 * const result = secondsToMinutes(120)
 * //=> 2
 *
 * @example
 * // It rounds toward zero:
 * const result = secondsToMinutes(-119)
 * //=> -1
 */
export function secondsToMinutes(seconds: number): number {
  const minutes = seconds / secondsInMinute;
  return Math.trunc(minutes);
}
