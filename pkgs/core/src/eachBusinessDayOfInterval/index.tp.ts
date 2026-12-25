import { UTCDateMini } from "@date-fns/utc";
import { normalizeInterval } from "../_lib/normalizeInterval/index.ts";
import { fromTp, toTpInstant } from "../_lib/tp/index.ts";
import { tpEachBusinessDayOfInterval } from "../tp/eachBusinessDayOfInterval/index.ts";
import type { Interval } from "../types.ts";
import type {
  EachBusinessDayOfIntervalOptions,
  EachBusinessDayOfIntervalResult,
} from "./index.ts";

export function tpyEachBusinessDayOfInterval<
  IntervalType extends Interval,
  Options extends EachBusinessDayOfIntervalOptions | undefined = undefined,
>(
  interval: IntervalType,
  options?: Options,
): EachBusinessDayOfIntervalResult<IntervalType, Options> {
  const { start, end } = normalizeInterval(options?.in, interval);
  const [startTemporal] = toTpInstant(start);
  const [endTemporal] = toTpInstant(end);
  if (!startTemporal || !endTemporal) return [];
  // UTCDate has UTC calendar fields but no timeZone property for toTpInstant.
  const dates =
    start instanceof UTCDateMini
      ? tpEachBusinessDayOfInterval(
          startTemporal.withTimeZone("UTC"),
          endTemporal.withTimeZone("UTC"),
        )
      : tpEachBusinessDayOfInterval(startTemporal, endTemporal);
  return dates.map((date) =>
    fromTp(date, start, options),
  ) as EachBusinessDayOfIntervalResult<IntervalType, Options>;
}
