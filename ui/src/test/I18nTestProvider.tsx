import type { ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import { i18n, i18nInitPromise } from "@/i18n/config";

export { i18n, i18nInitPromise };

/** Ensures `useTranslation()` works under Vitest (explicit i18n React context). */
export function I18nTestProvider({ children }: { children: ReactNode }) {
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
