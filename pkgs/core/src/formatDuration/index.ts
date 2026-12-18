import type { FormatDistanceToken } from "../locale/types.ts";
import type { Duration, DurationUnit, LocalizedOptions } from "../types.ts";
import { defaultLocale } from "../_lib/defaultLocale/index.ts";
import { getDefaultOptions } from "../_lib/defaultOptions/index.ts";

/**
 * The {@link formatDuration} function options.
 */
export interface FormatDurationOptions extends LocalizedOptions<"formatDistance"> {
  /**
   * Milliseconds use `Intl.NumberFormat` with this locale code. An invalid or
   * unsupported code falls back to the runtime’s default locale.
   * Other units use the provided locale’s `formatDistance`.
   */
  locale?: LocalizedOptions<"formatDistance">["locale"] & { code?: string };
  /** The array of units to format */
  format?: DurationUnit[];
  /** Should be zeros be included in the output? */
  zero?: boolean;
  /** The delimiter string to use */
  delimiter?: string;
}

const defaultFormat: DurationUnit[] = [
  "years",
  "months",
  "weeks",
  "days",
  "hours",
  "minutes",
  "seconds",
  "milliseconds",
];

/**
 * @name formatDuration
 * @category Common Helpers
 * @summary Formats a duration in human-readable format
 *
 * @description
 * Return human-readable duration string i.e. "9 months 2 days"
 *
 * @param duration - The duration to format
 * @param options - An object with options.
 *
 * @returns The formatted date string
 *
 * @example
 * // Format full duration
 * formatDuration({
 *   years: 2,
 *   months: 9,
 *   weeks: 1,
 *   days: 7,
 *   hours: 5,
 *   minutes: 9,
 *   seconds: 30
 * })
 * //=> '2 years 9 months 1 week 7 days 5 hours 9 minutes 30 seconds'
 *
 * @example
 * // Format partial duration
 * formatDuration({ months: 9, days: 2 })
 * //=> '9 months 2 days'
 *
 * @example
 * // Customize the format
 * formatDuration(
 *   {
 *     years: 2,
 *     months: 9,
 *     weeks: 1,
 *     days: 7,
 *     hours: 5,
 *     minutes: 9,
 *     seconds: 30
 *   },
 *   { format: ['months', 'weeks'] }
 * ) === '9 months 1 week'
 *
 * @example
 * // Customize the zeros presence
 * formatDuration({ years: 0, months: 9 })
 * //=> '9 months'
 * formatDuration({ years: 0, months: 9 }, { zero: true })
 * //=> '0 years 9 months'
 *
 * @example
 * // Customize the delimiter
 * formatDuration({ years: 2, months: 9, weeks: 3 }, { delimiter: ', ' })
 * //=> '2 years, 9 months, 3 weeks'
 */
export function formatDuration(
  duration: Duration,
  options?: FormatDurationOptions,
): string {
  const defaultOptions = getDefaultOptions();
  const locale = options?.locale ?? defaultOptions.locale ?? defaultLocale;
  const format = options?.format ?? defaultFormat;
  const zero = options?.zero ?? false;
  const delimiter = options?.delimiter ?? " ";

  if (!locale.formatDistance) {
    return "";
  }

  const result = format
    .reduce((acc, unit) => {
      const value = duration[unit];
      if (value === undefined || (!zero && !value)) return acc;
      if (unit === "milliseconds") {
        const formatterOptions: Intl.NumberFormatOptions = {
          style: "unit",
          unit: "millisecond",
          unitDisplay: "long",
          useGrouping: false,
        };
        let formatter: Intl.NumberFormat;
        try {
          formatter = new Intl.NumberFormat(
            locale.code ?? defaultLocale.code,
            formatterOptions,
          );
        } catch (error) {
          if (!(error instanceof RangeError)) throw error;
          formatter = new Intl.NumberFormat(undefined, formatterOptions);
        }
        return acc.concat(formatter.format(value));
      }
      const token = `x${unit.replace(/(^.)/, (m) =>
        m.toUpperCase(),
      )}` as FormatDistanceToken;
      return acc.concat(locale.formatDistance(token, value));
    }, [] as string[])
    .join(delimiter);

  return result;
}
