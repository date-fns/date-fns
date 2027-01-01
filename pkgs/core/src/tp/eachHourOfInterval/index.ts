export function tpEachHourOfInterval(
  start: Temporal.ZonedDateTime,
  end: Temporal.ZonedDateTime,
  stepOption?: number | undefined,
): Temporal.ZonedDateTime[] {
  let reversed = Temporal.ZonedDateTime.compare(start, end) > 0;
  const endDate = reversed ? start : end;
  let date = (reversed ? end : start).with({
    minute: 0,
    second: 0,
    millisecond: 0,
    microsecond: 0,
    nanosecond: 0,
  });

  let step = stepOption ?? 1;
  if (!step) return [];
  if (step < 0) {
    step = -step;
    reversed = !reversed;
  }

  const dates: Temporal.ZonedDateTime[] = [];

  while (Temporal.ZonedDateTime.compare(date, endDate) <= 0) {
    dates.push(date);
    if (!Number.isFinite(step)) break;
    const next = date
      .toPlainDateTime()
      .add({ hours: step })
      .toZonedDateTime(date.timeZoneId);
    // A repeated wall hour can resolve to an earlier instant.
    date =
      Temporal.ZonedDateTime.compare(next, date) > 0
        ? next
        : date.add({ hours: step });
  }

  return reversed ? dates.reverse() : dates;
}
