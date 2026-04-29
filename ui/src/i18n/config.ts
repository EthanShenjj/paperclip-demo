import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { enTranslation, zhTranslation } from "./bundles";
import { DEFAULT_LOCALE, type AppLocale } from "./constants";
import { readStoredLocale, writeStoredLocale } from "./locale-storage";

function applyDocumentLang(lng: string) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lng === "zh-CN" ? "zh-CN" : "en";
}

function persistLanguage(lng: string) {
  if (lng === "zh-CN" || lng === "en") {
    writeStoredLocale(lng as AppLocale);
  }
}

export const i18nInitPromise = i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      "zh-CN": { translation: zhTranslation },
    },
    lng: readStoredLocale(),
    fallbackLng: DEFAULT_LOCALE,
    supportedLngs: ["zh-CN", "en"],
    keySeparator: false,
    interpolation: { escapeValue: false },
    react: {
      useSuspense: false,
    },
  })
  .then(() => {
    applyDocumentLang(i18n.language);
  });

i18n.on("languageChanged", (lng) => {
  applyDocumentLang(lng);
  persistLanguage(lng);
});

export { i18n };
