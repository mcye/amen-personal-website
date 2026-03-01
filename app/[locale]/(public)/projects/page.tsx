import { getDictionary } from "@/src/i18n/get-dictionary";
import { resolveLocale } from "@/src/i18n/resolve-locale";

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export default async function ProjectsPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const dictionary = await getDictionary(locale);

  return (
    <section className="space-y-3">
      <h1 className="text-3xl font-semibold tracking-tight">
        {dictionary.nav.projects}
      </h1>
      <p className="text-zinc-600">{dictionary.pages.projects}</p>
    </section>
  );
}

