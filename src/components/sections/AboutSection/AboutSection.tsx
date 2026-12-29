'use client';

import { Heading, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';
import styles from '../sections.module.css';

export function AboutSection() {
  const t = useTranslations('About');

  return (
    <section id="about" className={`${styles.section} ${styles.about}`}>
      <Heading level={2} noMargin>{t('title')}</Heading>
      <Text size="lg" noMargin>{t('description')}</Text>
    </section>
  );
}
