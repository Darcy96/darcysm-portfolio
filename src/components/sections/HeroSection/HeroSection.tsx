'use client';

import { Button, Heading, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ThemeWall } from '../ThemeWall';
import styles from './HeroSection.module.css';

export function HeroSection() {
  const t = useTranslations('Hero');

  return (
    <section className={styles.hero}>
      <div className={styles.intro}>
        <Heading level={1} noMargin className={styles.title}>
          {t('title')}
        </Heading>
        <div>
          <Text variant="secondary" size="lg" noMargin>
            {t('description')}
          </Text>
          <div className={styles.actions}>
            <Button asChild variant="primary" size="lg">
              <Link href="/bastet-ui">{t('explore')}</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#work">{t('work')}</a>
            </Button>
          </div>
        </div>
      </div>
      <ThemeWall />
    </section>
  );
}
