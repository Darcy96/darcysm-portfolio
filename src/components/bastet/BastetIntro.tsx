'use client';

import { Button, CopyPill, Heading, Section, Split, Stack, Text } from '@darcysm/bastet-ui';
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
    <Section>
      <Split ratio="wide-start" align="end">
        <Heading level={1} noMargin className={styles.wordmark}>Bastet UI</Heading>
        <Stack gap={20}>
          <Text size="lg" noMargin>{t('pageDescription')}</Text>
          <Stack direction="row" gap={10}>
            <CopyPill value="npm install @darcysm/bastet-ui" />
            {LINKS.map(({ key, href }) => (
              <Button key={key} asChild size="sm" variant="secondary">
                <a href={href} target="_blank" rel="noreferrer">{t(key)}</a>
              </Button>
            ))}
          </Stack>
        </Stack>
      </Split>
    </Section>
  );
}
