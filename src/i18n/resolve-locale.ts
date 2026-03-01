import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/src/i18n/config";

interface LocaleParams {
  locale: string;
}

export async function resolveLocale(
  paramsPromise: Promise<LocaleParams>,
): Promise<Locale> {
  const { locale } = await paramsPromise;

  if (!isLocale(locale)) {
    notFound();
  }

  return locale;
}

