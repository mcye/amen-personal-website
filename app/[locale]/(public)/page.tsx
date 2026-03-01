import { getDictionary } from "@/src/i18n/get-dictionary";
import { resolveLocale } from "@/src/i18n/resolve-locale";

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const dictionary = await getDictionary(locale);

  return (
    <section className="space-y-6">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
        {dictionary.locale}
      </p>
      <h1 className="text-4xl font-semibold tracking-tight text-zinc-900">
        {dictionary.hero.title}
      </h1>
      <p className="max-w-2xl text-lg leading-8 text-zinc-600">
        {dictionary.hero.subtitle}
      </p>
    </section>
  );
}

