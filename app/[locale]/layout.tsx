import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/src/i18n/get-dictionary";
import { resolveLocale } from "@/src/i18n/resolve-locale";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dictionary = await getDictionary(locale);

  return {
    title: dictionary.siteName,
    description: dictionary.hero.subtitle,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "zh-CN": "/zh-CN",
        "en-US": "/en-US",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const locale = await resolveLocale(params);
  const dictionary = await getDictionary(locale);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <Link className="font-semibold tracking-tight" href={`/${locale}`}>
            {dictionary.siteName}
          </Link>
          <nav className="flex items-center gap-4 text-sm text-zinc-600">
            <Link href={`/${locale}`}>{dictionary.nav.home}</Link>
            <Link href={`/${locale}/projects`}>{dictionary.nav.projects}</Link>
            <Link href={`/${locale}/blog`}>{dictionary.nav.blog}</Link>
            <Link href={`/${locale}/about`}>{dictionary.nav.about}</Link>
            <Link href={`/${locale}/contact`}>{dictionary.nav.contact}</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-6 py-12">{children}</main>
    </div>
  );
}

