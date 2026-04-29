import layoutEn from "../locales/en/layout.json";
import layoutZh from "../locales/zh-CN/layout.json";
import settingsEn from "../locales/en/settings.json";
import settingsZh from "../locales/zh-CN/settings.json";
import pagesEn from "../locales/en/pages.json";
import pagesZh from "../locales/zh-CN/pages.json";
import commonEn from "../locales/en/common.json";
import commonZh from "../locales/zh-CN/common.json";

export type TranslationRecord = Record<string, string>;

function shallowMerge(...parts: TranslationRecord[]): TranslationRecord {
  return Object.assign({}, ...parts);
}

export const enTranslation = shallowMerge(layoutEn, settingsEn, pagesEn, commonEn);
export const zhTranslation = shallowMerge(layoutZh, settingsZh, pagesZh, commonZh);
