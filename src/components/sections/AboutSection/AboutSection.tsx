'use client';

import { Heading, Section, Split, Text } from '@darcysm/bastet-ui';
import { useTranslations } from 'next-intl';

export function AboutSection() {
  const t = useTranslations('About');

  return (
    <Section id="about">
      <Split ratio="sidebar" align="start">
        <Heading level={2} noMargin>{t('title')}</Heading>
        <Text size="lg" noMargin>{t('description')}</Text>
      </Split>
    </Section>
  );
}
