import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BastetIntro } from '@/components/bastet/BastetIntro';
import { ThemeStudio } from '@/components/bastet/ThemeStudio';
import { Playground } from '@/components/bastet/Playground';
import { Decisions } from '@/components/bastet/Decisions';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  const title = t('bastetTitle');
  const description = t('bastetDescription');
  return { title, description, openGraph: { title, description, type: 'website', locale } };
}

export default function BastetPage() {
  return (
    <>
      <BastetIntro />
      <ThemeStudio />
      <Playground />
      <Decisions />
    </>
  );
}
