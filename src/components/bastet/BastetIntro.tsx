'use client';

import { Button, CopyPill, Heading, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import styles from './bastet.module.css';

const LINKS = [
  { key: 'docs', href: 'https://bastet-ui.vercel.app' },
  { key: 'npm', href: 'https://www.npmjs.com/package/@darcysm/bastet-ui' },
  { key: 'github', href: 'https://github.com/Darcy96/bastet-ui' },
] as const;

export function BastetIntro() {
  const t = useTranslations('Bastet');

  return (
    <section className={`${styles.section} ${styles.intro}`}>
      <Heading level={1} noMargin className={styles.wordmark}>Bastet UI</Heading>
      <div>
        <Text size="lg" noMargin>{t('pageDescription')}</Text>
        <div className={styles.row}>
          <CopyPill value="npm install @darcysm/bastet-ui" />
          {LINKS.map(({ key, href }) => (
            <Button key={key} asChild size="sm" variant="secondary">
              <a href={href} target="_blank" rel="noreferrer">{t(key)}</a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
