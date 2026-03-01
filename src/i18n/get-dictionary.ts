import type { Locale } from "@/src/i18n/config";
import enUSDictionary from "@/src/i18n/dictionaries/en-US";
import zhCNDictionary from "@/src/i18n/dictionaries/zh-CN";
import type { Dictionary } from "@/src/i18n/types";

const dictionaries = {
  "en-US": enUSDictionary,
  "zh-CN": zhCNDictionary,
} as const;

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale];
}
