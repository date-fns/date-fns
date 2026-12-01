import { millisecondsInSecond } from "../constants/index.ts";

/**
 * @name millisecondsToSeconds
 * @category Conversion Helpers
 * @summary Convert milliseconds to seconds.
 *
 * @description
 * Convert a number of milliseconds to a full number of seconds.
 *
 * @param milliseconds - The number of milliseconds to be converted
 *
 * @returns The number of milliseconds converted in seconds
 *
 * @example
 * // Convert 1000 milliseconds to seconds:
 * const result = millisecondsToSeconds(1000)
 * //=> 1
 *
 * @example
 * // It rounds toward zero:
 * const result = millisecondsToSeconds(-1999)
 * //=> -1
 */
export function millisecondsToSeconds(milliseconds: number): number {
  const seconds = milliseconds / millisecondsInSecond;
  return Math.trunc(seconds);
}
