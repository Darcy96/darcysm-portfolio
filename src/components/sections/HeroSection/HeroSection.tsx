'use client';

import { Button, Heading, Section, Split, Stack, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ThemeWall } from '../ThemeWall';
import styles from './HeroSection.module.css';

export function HeroSection() {
  const t = useTranslations('Hero');

  return (
    <Section className={styles.hero}>
      <Stack gap={32}>
        <Split ratio="wide-start" align="end">
          <Heading level={1} noMargin className={styles.title}>{t('title')}</Heading>
          <Stack gap={20}>
            <Text variant="secondary" size="lg" noMargin>{t('description')}</Text>
            <Stack direction="row" gap={12}>
              <Button asChild variant="primary" size="lg">
                <Link href="/bastet-ui">{t('explore')}</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#work">{t('work')}</a>
              </Button>
            </Stack>
          </Stack>
        </Split>
        <ThemeWall />
      </Stack>
    </Section>
  );
}
