import type { FormatRelativeFn } from "../../../types.ts";

const formatRelativeLocale = {
  lastWeek: "'өткөн' EEEE 'саат' p",
  yesterday: "'кечээ саат' p",
  today: "'бүгүн саат' p",
  tomorrow: "'эртең саат' p",
  nextWeek: "EEEE 'саат' p",
  other: "P",
};

export const formatRelative: FormatRelativeFn = (
  token,
  _date,
  _baseDate,
  _options,
) => formatRelativeLocale[token];
