import type { Metadata } from 'next';
import type { ThemeName } from '@darcysm/bastet-ui';
import '@darcysm/bastet-ui/styles.css';
import '../globals.css';
import { ThemeShell } from '@/components/ThemeShell';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  const title = t('homeTitle');
  const description = t('homeDescription');
  return { title, description, openGraph: { title, description, type: 'website', locale } };
}

import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { cookies } from 'next/headers';

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  const messages = await getMessages();
  const t = await getTranslations('Nav');
  const cookieStore = await cookies();
  const savedTheme = cookieStore.get('bst-theme')?.value;
  const savedPerformance = cookieStore.get('bst-performance')?.value;

  return (
    <html lang={locale}>
      <body>
        <a href="#main-content" className="skip-link">{t('skip')}</a>
        <NextIntlClientProvider messages={messages}>
          <ThemeShell 
            initialTheme={savedTheme as ThemeName}
            initialPerformanceMode={savedPerformance as 'auto' | 'always' | 'never'}
          >
            {children}
          </ThemeShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
