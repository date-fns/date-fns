import type { Localize, LocalizeFn } from "../../../types.ts";
import { buildLocalizeFn } from "../../../_lib/buildLocalizeFn/index.ts";

const eraValues = {
  narrow: ["б.з.ч.", "б.з."] as const,
  abbreviated: ["б.з.ч.", "б.з."] as const,
  wide: ["биздин заманга чейин", "биздин заман"] as const,
};

const quarterValues = {
  narrow: ["1", "2", "3", "4"] as const,
  abbreviated: ["1-чейр.", "2-чейр.", "3-чейр.", "4-чейр."] as const,
  wide: ["1-чейрек", "2-чейрек", "3-чейрек", "4-чейрек"] as const,
};

const monthValues = {
  narrow: ["Я", "Ф", "М", "А", "М", "И", "И", "А", "С", "О", "Н", "Д"] as const,
  abbreviated: [
    "янв.",
    "фев.",
    "мар.",
    "апр.",
    "май",
    "июн.",
    "июл.",
    "авг.",
    "сен.",
    "окт.",
    "ноя.",
    "дек.",
  ] as const,
  wide: [
    "январь",
    "февраль",
    "март",
    "апрель",
    "май",
    "июнь",
    "июль",
    "август",
    "сентябрь",
    "октябрь",
    "ноябрь",
    "декабрь",
  ] as const,
};

const dayValues = {
  narrow: ["Ж", "Д", "Ш", "Ш", "Б", "Ж", "И"] as const,
  short: ["жек.", "дүй.", "шейш.", "шарш.", "бейш.", "жума", "ишм."] as const,
  abbreviated: [
    "жек.",
    "дүй.",
    "шейш.",
    "шарш.",
    "бейш.",
    "жума",
    "ишм.",
  ] as const,
  wide: [
    "жекшемби",
    "дүйшөмбү",
    "шейшемби",
    "шаршемби",
    "бейшемби",
    "жума",
    "ишемби",
  ] as const,
};

const dayPeriodValues = {
  narrow: {
    am: "т.ч.",
    pm: "т.к.",
    midnight: "түн ортосу",
    noon: "түш",
    morning: "таң",
    afternoon: "түштөн кийин",
    evening: "кеч",
    night: "түн",
  },
  abbreviated: {
    am: "т.ч.",
    pm: "т.к.",
    midnight: "түн ортосу",
    noon: "түш",
    morning: "таң",
    afternoon: "түштөн кийин",
    evening: "кеч",
    night: "түн",
  },
  wide: {
    am: "түшкө чейин",
    pm: "түштөн кийин",
    midnight: "түн ортосу",
    noon: "түш",
    morning: "таң",
    afternoon: "түштөн кийин",
    evening: "кеч",
    night: "түн",
  },
};

const formattingDayPeriodValues = {
  narrow: {
    am: "т.ч.",
    pm: "т.к.",
    midnight: "түн ортосунда",
    noon: "түштө",
    morning: "эртең менен",
    afternoon: "түштөн кийин",
    evening: "кечинде",
    night: "түндө",
  },
  abbreviated: {
    am: "т.ч.",
    pm: "т.к.",
    midnight: "түн ортосунда",
    noon: "түштө",
    morning: "эртең менен",
    afternoon: "түштөн кийин",
    evening: "кечинде",
    night: "түндө",
  },
  wide: {
    am: "түшкө чейин",
    pm: "түштөн кийин",
    midnight: "түн ортосунда",
    noon: "түштө",
    morning: "эртең менен",
    afternoon: "түштөн кийин",
    evening: "кечинде",
    night: "түндө",
  },
};

const ordinalNumber: LocalizeFn<number> = (dirtyNumber, _options) => {
  const number = Number(dirtyNumber);
  const suffixes = [
    "-чу",
    "-чи",
    "-чи",
    "-чү",
    "-чү",
    "-чи",
    "-чы",
    "-чи",
    "-чи",
    "-чу",
  ];
  const suffix = suffixes[Math.abs(number % 10)];

  return number + suffix;
};

export const localize: Localize = {
  ordinalNumber,

  era: buildLocalizeFn({
    values: eraValues,
    defaultWidth: "wide",
  }),

  quarter: buildLocalizeFn({
    values: quarterValues,
    defaultWidth: "wide",
    argumentCallback: (quarter) => quarter - 1,
  }),

  month: buildLocalizeFn({
    values: monthValues,
    defaultWidth: "wide",
  }),

  day: buildLocalizeFn({
    values: dayValues,
    defaultWidth: "wide",
  }),

  dayPeriod: buildLocalizeFn({
    values: dayPeriodValues,
    defaultWidth: "wide",
    formattingValues: formattingDayPeriodValues,
    defaultFormattingWidth: "wide",
  }),
};
