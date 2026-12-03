import type { FormatDistanceFn, FormatDistanceLocale } from "../../../types.ts";

type FormatDistanceTokenValue =
  | string
  | {
      one: string;
      other: string;
    };

const formatDistanceLocale: FormatDistanceLocale<FormatDistanceTokenValue> = {
  lessThanXSeconds: {
    one: "бир секунддан аз",
    other: "{{count}} секунддан аз",
  },
  xSeconds: {
    one: "1 секунда",
    other: "{{count}} секунд",
  },
  halfAMinute: "жарым мүнөт",
  lessThanXMinutes: {
    one: "бир мүнөттөн аз",
    other: "{{count}} мүнөттөн аз",
  },
  xMinutes: {
    one: "1 мүнөт",
    other: "{{count}} мүнөт",
  },
  aboutXHours: {
    one: "болжол менен 1 саат",
    other: "болжол менен {{count}} саат",
  },
  xHours: {
    one: "1 саат",
    other: "{{count}} саат",
  },
  xDays: {
    one: "1 күн",
    other: "{{count}} күн",
  },
  aboutXWeeks: {
    one: "болжол менен 1 апта",
    other: "болжол менен {{count}} апта",
  },
  xWeeks: {
    one: "1 апта",
    other: "{{count}} апта",
  },
  aboutXMonths: {
    one: "болжол менен 1 ай",
    other: "болжол менен {{count}} ай",
  },
  xMonths: {
    one: "1 ай",
    other: "{{count}} ай",
  },
  aboutXYears: {
    one: "болжол менен 1 жыл",
    other: "болжол менен {{count}} жыл",
  },
  xYears: {
    one: "1 жыл",
    other: "{{count}} жыл",
  },
  overXYears: {
    one: "1 жылдан ашык",
    other: "{{count}} жылдан ашык",
  },
  almostXYears: {
    one: "дээрлик 1 жыл",
    other: "дээрлик {{count}} жыл",
  },
};

export const formatDistance: FormatDistanceFn = (token, count, options) => {
  const tokenValue = formatDistanceLocale[token];
  const result =
    typeof tokenValue === "string"
      ? tokenValue
      : count === 1
        ? tokenValue.one
        : tokenValue.other.replace("{{count}}", String(count));

  if (!options?.addSuffix) return result;

  return options.comparison && options.comparison > 0
    ? result + " кийин"
    : result + " мурун";
};
